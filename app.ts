import express, { Request, Response } from 'express';

import exemploRoutes from './src/routes/exemploRoutes';
import alunoRoutes from './src/routes/aluno.routes';

import turmasRoutes from './src/routes/turmasRoutes';
import jornadaRoutes from './src/routes/jornadaRoutes';
import frequenciaRoutes from './src/routes/frequenciaRoutes';

const app = express();

app.use(express.json());

app.use('/', exemploRoutes);
app.use('/', alunoRoutes);

app.use('/', turmasRoutes);

app.use('/', jornadaRoutes);

app.use('/', frequenciaRoutes);

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Pulse Mais rodando',
        timestamp: new Date()
    });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    });
}

export default app;