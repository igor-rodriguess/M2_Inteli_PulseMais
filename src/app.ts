import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import alunoRoutes from './routes/aluno.routes';
import psicologoRoutes from './routes/psicologo.routes';
import empregoRoutes from './routes/emprego.routes';
import pool from './config/databaseTeste';
import coordenadoraRoutes from './routes/coordenadora.routes';
import gestorRoutes from './routes/gestor.routes';
import turmasRoutes from './routes/turmasRoutes';
import jornadaRoutes from './routes/jornadaRoutes';
import frequenciaRoutes from './routes/frequenciaRoutes';
import dashboardRoutes from './routes/dashboard.routes';
import anotacaoRoutes from './routes/anotacao.routes';
import authRoutes from './auth/auth.routes';
import {
    autorizarRota,
    exigirAutenticacao,
    identificarSessao,
    protegerPaginaHtml,
} from './auth/auth.middleware';

interface ErroBanco {
    message?: string;
    code?: string;
    table?: string;
    column?: string;
    detail?: string;
    status?: number;
}

const app = express();
const porta = Number(process.env.PORT || process.env.SERVER_PORT) || 3000;

const valorConfigBancoValido = (valor?: string): boolean =>
    Boolean(valor && !valor.includes('SUA_SENHA_DO_SUPABASE'));

const bancoConfigurado = (): boolean =>
    valorConfigBancoValido(process.env.DATABASE_URL) ||
    Boolean(
        process.env.DB_HOST &&
        process.env.DB_PORT &&
        process.env.DB_NAME &&
        process.env.DB_USER &&
        valorConfigBancoValido(process.env.DB_PASSWORD),
    );

const origensPermitidas = new Set([
    process.env.CORS_ORIGIN,
    'http://localhost:5500',
    'http://127.0.0.1:5500',
].filter((origem): origem is string => Boolean(origem)));

app.use(cors({
    origin(origin, callback) {
        if (!origin || origensPermitidas.has(origin)) {
            callback(null, true);
            return;
        }

        callback(new Error('Origem nao permitida pelo CORS.'));
    },
}));
app.use(express.json({ limit: '5mb' }));
app.use(identificarSessao);
app.use('/auth', authRoutes);
app.use('/assets', express.static('assets'));
app.get('/login.html', (_req: Request, res: Response) => {
    res.sendFile('index.html', { root: 'public/login' });
});
app.get('/login-standby.html', (_req: Request, res: Response) => {
    res.redirect('/login/standby.html');
});
app.get('/', (_req: Request, res: Response) => {
    res.redirect('/login.html');
});
app.use(protegerPaginaHtml);
app.use(express.static('public'));

app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Pulse Mais rodando',
        timestamp: new Date()
    });
});

app.get('/health/db', async (req: Request, res: Response) => {
    if (!bancoConfigurado()) {
        res.status(503).json({
            status: 'error',
            error: 'Banco de dados nao configurado.',
            debug: {
                message:
                    'Crie um arquivo .env com DATABASE_URL ou substitua SUA_SENHA_DO_SUPABASE pela senha real do banco.',
            },
        });
        return;
    }

    try {
        const conexao = await pool.query(
            'SELECT current_database() AS database, current_user AS usuario',
        );
        const colunas = await pool.query(
            `SELECT table_name, column_name, data_type
             FROM information_schema.columns
             WHERE table_schema = 'public'
               AND table_name IN ('aluno', 'empregabilidade')
             ORDER BY table_name, ordinal_position`,
        );
        const aluno = await pool.query(
            'SELECT ra, nome, status FROM aluno WHERE ra = $1',
            [101],
        );

        const temDataEncerramento = colunas.rows.some(
            coluna =>
                coluna.table_name === 'empregabilidade' &&
                coluna.column_name === 'data_encerramento',
        );
        const colunaStatus = colunas.rows.find(
            coluna => coluna.table_name === 'aluno' && coluna.column_name === 'status',
        );

        res.status(200).json({
            status: 'ok',
            conexao: conexao.rows[0],
            verificacoes: {
                tabelaAlunoExiste: colunas.rows.some(coluna => coluna.table_name === 'aluno'),
                tabelaEmpregabilidadeExiste: colunas.rows.some(
                    coluna => coluna.table_name === 'empregabilidade',
                ),
                empregabilidadeTemDataEncerramento: temDataEncerramento,
                alunoStatusTipo: colunaStatus?.data_type ?? null,
                aluno101Existe: aluno.rows.length > 0,
            },
            aluno101: aluno.rows[0] ?? null,
        });
    } catch (error: unknown) {
        const erro = error as ErroBanco;

        res.status(503).json({
            status: 'error',
            error: 'Banco de dados indisponivel ou schema invalido.',
            debug: {
                message: erro.message,
                code: erro.code,
                table: erro.table,
                column: erro.column,
                detail: erro.detail,
            },
        });
    }
});

app.use(exigirAutenticacao);
app.use(autorizarRota);

app.use('/', alunoRoutes);
app.use('/', turmasRoutes);
app.use('/', jornadaRoutes);
app.use('/', frequenciaRoutes);
app.use('/', psicologoRoutes);
app.use('/', coordenadoraRoutes);
app.use('/', gestorRoutes); // GET /gestor/:rm - RF002
app.use('/', dashboardRoutes); // GET /dashboard - RF010
app.use('/', anotacaoRoutes);
app.use('/gestao', empregoRoutes);

app.use((error: ErroBanco, req: Request, res: Response, _next: NextFunction) => {
    const status = Number.isInteger(error.status) ? Number(error.status) : 500;
    const aceitaJson =
        req.path.startsWith('/auth') ||
        req.path.startsWith('/health') ||
        req.accepts(['json', 'html']) === 'json';

    if (status >= 500) {
        console.error('[ERRO]', req.method, req.path, {
            message: error.message,
            code: error.code,
            table: error.table,
            column: error.column,
            detail: error.detail,
        });
    }

    if (aceitaJson) {
        res.status(status).json({
            error: status >= 500 ? 'Erro interno do servidor.' : error.message ?? 'Erro na requisicao.',
            debug:
                process.env.NODE_ENV !== 'production'
                    ? {
                          message: error.message,
                          code: error.code,
                          table: error.table,
                          column: error.column,
                          detail: error.detail,
                      }
                    : undefined,
        });
        return;
    }

    res.status(status).send(status >= 500 ? 'Erro interno do servidor.' : error.message ?? 'Erro na requisicao.');
});

if (require.main === module) {
    app.listen(porta, () => {
        console.log(`Servidor rodando na porta ${porta}`);
    });
}

export default app;
