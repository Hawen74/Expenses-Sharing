import type { Request, Response } from 'express';

export function notFound (_req: Request, res: Response) { // _req: no using this one
    res.status(404).json({
        error: 'URL does not exist.',
    });
}