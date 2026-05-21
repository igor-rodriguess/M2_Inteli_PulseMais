import express, { Request, Response } from 'express';
import exemploRoutes from './src/routes/exemploRoutes';

const app = express();

app.use(express.json());
app.use('/', exemploRoutes);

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
