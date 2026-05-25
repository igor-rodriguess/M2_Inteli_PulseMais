import { NextFunction, Request, Response } from 'express';

function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  console.log(`Requisição recebida: ${req.method} ${req.path}`);
  next();
}

export default authMiddleware;
