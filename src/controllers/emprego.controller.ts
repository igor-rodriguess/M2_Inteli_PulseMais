import { Request, Response } from 'express';
import { EmpregoService } from '../services/emprego.service';

export class EmpregoController {

    static async registrarEmprego(req: Request, res: Response): Promise<void> {
        const { ra } = req.params;
        const { empresa, cargo, dataInicio, faixaSalarial } = req.body;
        
        const camposFaltando = [];
        if (!empresa) camposFaltando.push('empresa');
        if (!cargo) camposFaltando.push('cargo');
        if (!dataInicio) camposFaltando.push('dataInicio');
        if (!faixaSalarial) camposFaltando.push('faixaSalarial');

        if (camposFaltando.length > 0) {
            res.status(400).json({
                error: `Campos obrigatórios ausentes: ${camposFaltando.join(', ')}.`
            });
            return;
        }
        
        try {
            const resultado = await EmpregoService.registrarEmprego(
                Number(ra),
                { empresa, cargo, dataInicio, faixaSalarial }
            );
            res.status(201).json(resultado);
        } catch (error: any) {
            if (error.message === 404) {
                res.status(404).json({ error: error.message });
            } else if (error.status === 409) {
                res.status(409).json({  error: error.message, empregoAtivo: error.empregoAtivo});
            }
            else {
                res.status(500).json({ error: 'Erro interno ao registrar emprego.' });
            }   
        }
    }
}
