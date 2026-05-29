import express, { Request, Response } from 'express';
import exemploRoutes from './src/routes/exemploRoutes';
import alunoRoutes from './src/routes/aluno.routes';
import psicologoRoutes from './src/routes/psicologo.routes';
import coordenadoraRoutes from './src/routes/coordenadora.routes';


import gestorRoutes from './src/routes/gestor.routes';

const app = express();

app.use(express.json());
app.use('/', exemploRoutes);
app.use('/', alunoRoutes); 
app.use('/', psicologoRoutes);
app.use('/', coordenadoraRoutes);
app.use('/', gestorRoutes); // GET /gestor/:rm - RF002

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
