import express, { Request, Response } from 'express';
import exemploRoutes from './src/routes/exemploRoutes';
import alunoRoutes from './src/routes/aluno.buscar.routes';

const app = express();

app.use(express.json());
app.use('/', exemploRoutes);
app.use('/', alunoRoutes); 

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Pulse Mais rodando',
        timestamp: new Date()
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
