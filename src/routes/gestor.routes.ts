import { NextFunction, Request, Response, Router } from 'express';
import { GestorController } from '../controllers/gestor.controller';
import { GestorRepository } from '../repositories/gestor.repository';
import { GestorService } from '../services/gestor.service';

const repository = new GestorRepository();
const service = new GestorService(repository);
const controller = new GestorController(service);

const router = Router();

const parseMultipartFile = (req: Request, res: Response, next: NextFunction) => {
  const contentType = String(req.headers['content-type'] ?? '');

  if (!contentType.includes('multipart/form-data')) {
    return next();
  }

  const boundary = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i)?.[1]
    ?? contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i)?.[2];

  if (!boundary) {
    return next();
  }

  const chunks: Buffer[] = [];

  req.on('data', chunk => chunks.push(Buffer.from(chunk)));
  req.on('error', next);
  req.on('end', () => {
    const rawBody = Buffer.concat(chunks).toString('latin1');
    const parts = rawBody.split(`--${boundary}`);
    const filePart = parts.find(part => part.includes('name="file"'));

    if (!filePart) {
      return next();
    }

    const [rawHeaders, ...bodyParts] = filePart.split('\r\n\r\n');
    const rawContent = bodyParts.join('\r\n\r\n').replace(/\r\n$/, '');
    const filename = rawHeaders.match(/filename="([^"]*)"/)?.[1] ?? '';
    const mimetype = rawHeaders.match(/Content-Type:\s*([^\r\n]+)/i)?.[1]?.trim() ?? '';

    (req as any).file = {
      originalname: filename,
      mimetype,
      buffer: Buffer.from(rawContent, 'latin1'),
    };

    return next();
  });
};

// POST /gestor/comunicados - RF016
router.post('/gestor/comunicados', (req, res, next) => {
  console.log('[ROUTE] POST /gestor/comunicados - Requisicao recebida');
  controller.enviarComunicado(req, res).catch(next);
});

// POST /gestor/importacao - RF017
router.post('/gestor/importacao', parseMultipartFile, (req, res, next) => {
  console.log('[ROUTE] POST /gestor/importacao - Requisicao recebida');
  controller.importarCsv(req, res).catch(next);
});

// GET /gestor/:rm - RF002
router.get('/gestor/:rm', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm - Requisicao recebida', { rm: req.params.rm });
  controller.buscarPorRm(req, res).catch(next);
});

// GET /gestor/:rm/alunos - RF002
router.get('/gestor/:rm/alunos', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm/alunos - Requisicao recebida', { rm: req.params.rm });
  controller.listarAlunos(req, res).catch(next);
});

// GET /gestor/:rm/alunos/:ra - RF002
router.get('/gestor/:rm/alunos/:ra', (req, res, next) => {
  console.log('[ROUTE] GET /gestor/:rm/alunos/:ra - Requisicao recebida', {
    rm: req.params.rm,
    ra: req.params.ra,
  });
  controller.buscarAlunoPorRa(req, res).catch(next);
});

export default router;
