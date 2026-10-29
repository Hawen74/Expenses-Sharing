import pool from '../db/database_es.js'
import type { Expense } from '../types/types.js';
import type { Request, Response } from 'express';
import { parseId } from '../utils/parseId.js';

// GET /expense
export async function getAllExpenses(req: Request, res: Response) {
    try {
        const result = await pool.query<Expense>(`SELECT * FROM expenses ORDER BY id`);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Cannot get expenses:', error);
        res.status(500).json({ error: 'Failed to get expenses.' });
    }
}

// POST /expense
export async function createExpense(req: Request, res: Response) {
    const { group_id, title, detail, amount, created_by } = req.body;

    if (typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ error: 'title is required.' });
        return;
    }
    if (typeof amount !== 'number' || !Number.isFinite(amount)) {
        res.status(400).json({ error: 'amount must be a number.' });
        return;
    }

    try {
        const result = await pool.query<Expense>(
            `
            INSERT INTO expenses (group_id, title, detail, amount, created_by)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
            `,
            [group_id, title.trim(), detail, amount, created_by]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        // 23503 = group_id or created_by does not exist
        if (error.code === '23503') {
            res.status(400).json({ error: 'Invalid group_id or created_by.' });
            return;
        }
        console.error('Cannot create expense:', error);
        res.status(500).json({ error: 'Failed to create expense.' });
    }
}

// PUT /expense/:id
export async function updateExpense(req: Request, res: Response) {
    const id = typeof req.params.id === 'string' ? parseId(req.params.id) : null;
    const { group_id, title, detail, amount, created_by } = req.body;

    if (id === null) {
        res.status(400).json({ error: 'Invalid expense ID.' });
        return;
    }
    if (typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ error: 'title is required.' });
        return;
    }
    if (typeof amount !== 'number' || !Number.isFinite(amount)) {
        res.status(400).json({ error: 'amount must be a number.' });
        return;
    }

    try {
        const result = await pool.query<Expense>(
            `
            UPDATE expenses
            SET group_id = $1,
                title = $2,
                detail = $3,
                amount = $4,
                created_by = $5,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $6
            RETURNING *
            `,
            [group_id, title.trim(), detail, amount, created_by, id]
        );

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Expense not found.' });
            return;
        }
        res.status(200).json(result.rows[0]);
    } catch (error: any) {
        if (error.code === '23503') {
            res.status(400).json({ error: 'Invalid group_id or created_by.' });
            return;
        }
        console.error('Cannot update expense:', error);
        res.status(500).json({ error: 'Failed to update expense.' });
    }
}

// DELETE /expense/:id
export async function deleteExpense(req: Request, res: Response) {
    const id = typeof req.params.id === 'string' ? parseId(req.params.id) : null;

    if (id === null) {
        res.status(400).json({ error: 'Invalid expense ID.' });
        return;
    }

    try {
        const result = await pool.query(`DELETE FROM expenses WHERE id = $1`, [id]);

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Expense not found.' });
            return;
        }
        res.status(200).json({ message: 'Deleted successfully.' });
    } catch (error) {
        console.error('Cannot delete expense:', error);
        res.status(500).json({ error: 'Failed to delete expense.' });
    }
}
