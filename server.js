const express = require('express');
const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Servidor Pulse Mais rodando',
        timestamp: new Date()
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
