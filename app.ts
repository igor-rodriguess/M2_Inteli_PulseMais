import express, { Request, Response } from 'express';
import cors from 'cors';
import exemploRoutes from './src/routes/exemploRoutes';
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

const app = express();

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
app.use('/', exemploRoutes);
app.use('/', alunoRoutes);
app.use('/', turmasRoutes);
app.use('/', jornadaRoutes);
app.use('/', frequenciaRoutes);
app.use('/', alunoRoutes); 
app.use('/', psicologoRoutes);
app.use('/', coordenadoraRoutes);
app.use('/', gestorRoutes); // GET /gestor/:rm - RF002
app.use('/', dashboardRoutes); // GET /dashboard - RF010
app.use('/gestao', empregoRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Pulse Mais rodando',
        timestamp: new Date()
    });
});

app.get('/health/db', async (req: Request, res: Response) => {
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
    } catch (error: any) {
        res.status(503).json({
            status: 'error',
            error: 'Banco de dados indisponivel ou schema invalido.',
            debug: {
                message: error?.message,
                code: error?.code,
                table: error?.table,
                column: error?.column,
                detail: error?.detail,
            },
        });
    }
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    });
}

export default app;
