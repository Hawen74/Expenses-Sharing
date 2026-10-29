import type { Request, Response } from "express";
import pool from "../db/database_es.js";
import type { Individual } from "../types/types.js";
import { parseId } from "../utils/parseId.js";

export async function getAllIndividuals(req: Request, res: Response) {
    try {
        const result = await pool.query<Individual>(`
            SELECT * FROM individuals
            ORDER BY individuals.id
        `)

        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Can not retrive in individual table: ', error);

        res.status(500).json({
            error: 'Failed to retrive individual table.'
        });
    }
}

export async function createIndividual(req: Request, res: Response) {
    const { name, gender } = req.body;

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required.' });
        return;
    }

    try {
        const result = await pool.query<Individual>(`
            INSERT INTO individuals (name, gender)
            VALUES ($1, $2)  
            RETURNING *
        `, [name.trim(), gender]);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Can not create a new individual: ', error);
        res.status(500).json({
            error: 'Failed to create a new individual.'
        });
    }
}

export async function updateIndividual(req: Request, res: Response) {
    const { name, gender } = req.body;
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        res.status(400).json({
            error: 'Invalid individual ID.',
        });
        return;
    }

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required.' });
        return;
    }

    try {
        const result = await pool.query<Individual>(
            `
            UPDATE individuals
            SET name = $1,
                gender = $2
            WHERE id = $3
            RETURNING *
        `, [name.trim(), gender, id]);

        if (result.rows.length === 0) {
            res.status(404).json({
                error: 'individual not found.',
            });
            return;
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot update individual:', error);
        res.status(500).json({
            error: 'Failed to update individual.',
        });
    }
}

export async function deleteIndividual(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        res.status(400).json({
            error: 'Invalid individual ID.',
        });
        return;
    }

    try {
        const result = await pool.query(`
            DELETE FROM individuals
            WHERE id = $1
        `, [id])

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Individual not found' })
            return;
        }

        res.status(200).json({
            message: 'Deleted successfully.'
        })
    } catch (error: any) {
        if (error.code === '23503') {
            res.status(409).json({ error: 'Individual still has expenses.' });
            return;
        }

        console.error('Cannot delete individual:', error);
        res.status(500).json({
            error: 'Failed to delete individual.',
        });
    }
}