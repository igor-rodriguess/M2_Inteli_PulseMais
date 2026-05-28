import { Request, Response } from 'express'
import { PsicologoService } from '../services/psicologo.service'

export class PsicologoController {
    constructor(private readonly psicologoService: PsicologoService) { }
    async buscarRmPsi(req: Request, res: Response): Promise<Response> {
        try {
            const rm = Number(req.params.rm)

            if (!Number.isInteger(rm) || rm <= 0) {
                return res.status(400).json({ error: 'RM invalido.' })
            }

            const psicologo = await this.psicologoService.buscarRmPsi(rm)

            if (!psicologo) {
                return res.status(404).json({ error: 'Psicóloga não encontrada.' })
            }

            return res.status(200).json(psicologo)
        }
        catch {
            return res.status(500).json({ error: 'Erro interno ao buscar psicólogo.' })
        }
    }

    async buscarAlunos(req: Request, res: Response): Promise<Response> {
        try {
            const rm = Number(req.params.rm)

            if (!Number.isInteger(rm) || rm <= 0) {
                return res.status(400).json({ error: 'RM invalido.' })
            }

            const alunos = await this.psicologoService.buscarAlunosPorRm(rm)

            if (alunos.length === 0) {
                return res.status(404).json({ error: 'Nenhum aluno encontrado.' })
            }

            return res.status(200).json(alunos)
        }
        catch {
            return res.status(500).json({ error: 'Erro interno ao buscar alunos.' })
        }
    }
}
