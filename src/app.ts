import express, { Request, Response } from 'express';
import cors from 'cors';
import alunoRoutes from './src/routes/aluno.routes';
import psicologoRoutes from './src/routes/psicologo.routes';
import empregoRoutes from './src/routes/emprego.routes';
import pool from './src/config/databaseTeste';
import coordenadoraRoutes from './src/routes/coordenadora.routes';
import gestorRoutes from './src/routes/gestor.routes';
import turmasRoutes from './src/routes/turmasRoutes';
import jornadaRoutes from './src/routes/jornadaRoutes';
import frequenciaRoutes from './src/routes/frequenciaRoutes';
import dashboardRoutes from './src/routes/dashboard.routes';
import anotacaoRoutes from './src/routes/anotacao.routes';
import { tratadorGlobalDeErros, rotaNaoEncontrada } from './src/middlewares/errorHandler';

interface ErroBanco {
    message?: string;
    code?: string;
    table?: string;
    column?: string;
    detail?: string;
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
app.use(express.static('public'));
app.get('/', (_req: Request, res: Response) => {
    res.redirect('/coordenadora/login.html');
});

// ── Rotas da aplicação ────────────────────────────────────────────────────────
app.use('/', alunoRoutes);
app.use('/', turmasRoutes);
app.use('/', jornadaRoutes);
app.use('/', frequenciaRoutes);
app.use('/', psicologoRoutes);
app.use('/', coordenadoraRoutes);
app.use('/', gestorRoutes);       // GET /gestor/:rm - RF002
app.use('/', dashboardRoutes);    // GET /dashboard - RF010
app.use('/', anotacaoRoutes);
app.use('/gestao', empregoRoutes);

app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        data: {
            status: 'ok',
            message: 'Servidor Pulse Mais rodando',
            timestamp: new Date(),
        },
    });
});

app.get('/health/db', async (_req: Request, res: Response, next) => {
    if (!bancoConfigurado()) {
        res.status(503).json({
            success: false,
            error: 'Banco de dados nao configurado.',
            ...( process.env.NODE_ENV !== 'production' && {
                debug: {
                    message: 'Crie um arquivo .env com DATABASE_URL ou substitua SUA_SENHA_DO_SUPABASE pela senha real do banco.',
                },
            }),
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
            success: true,
            data: {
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
            },
        });
    } catch (error: unknown) {
        const erro = error as ErroBanco;
        // Passa para o tratador global — ele cuida do formato e log
        next(erro);
    }
});

app.use(rotaNaoEncontrada);
app.use(tratadorGlobalDeErros);

if (require.main === module) {
    app.listen(porta, () => {
        console.log(`Servidor rodando na porta ${porta}`);
    });
}

export default app;
