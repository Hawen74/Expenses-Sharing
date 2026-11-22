import pool from '../db/database_es.js'
import type { Expense, ExpenseInput } from '../types/types.js';
import type { Request, Response } from 'express';
import { parseId } from '../utils/parseId.js';
import { group } from 'node:console';

// GET /expenses
export async function getAllExpenses(req: Request, res: Response) {
    try {
        const result = await pool.query<Expense>(`SELECT * FROM expenses ORDER BY id`);
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Cannot get expenses:', error);
        res.status(500).json({ error: 'Failed to get expenses.' });
    }
}

// GET /expenses/:id
export async function getExpenseById(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        return res.status(400).json({ error: 'Invalid expense ID.' });
    }

    try {
        const result = await pool.query<Expense>(`SELECT * FROM expenses WHERE id = $1`, [id])
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Expense not found.' });
        }

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot get an expense by ID:', error);
        res.status(500).json({ error: 'Failed to get an expense by ID.' });
    }
}

// POST /expense
export async function createExpense(req: Request, res: Response) {
    const { title, detail, total } = req.body;

    if (typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ error: 'title is required.' });
        return;
    }

    if (typeof total !== 'number' || !Number.isFinite(total)) {
        res.status(400).json({ error: 'amount must be a number.' });
        return;
    }

    try {
        const result = await pool.query<ExpenseInput>(
            `
            INSERT INTO expenses (title, detail, total)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
            [title.trim(), detail, total]
        );
        res.status(201).json(result.rows[0]);
    } catch (error: any) {
        console.error('Cannot create expense:', error);
        res.status(500).json({ error: 'Failed to create expense.' });
    }
}

// PUT /expense/:id
export async function updateExpense(req: Request, res: Response) {
    const id = typeof req.params.id === 'string' ? parseId(req.params.id) : null;
    const { title, detail, total } = req.body;

    if (id === null) {
        res.status(400).json({ error: 'Invalid expense ID.' });
        return;
    }

    if (typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({ error: 'title is required.' });
        return;
    }

    if (typeof detail !== 'string' || detail.trim() === '') {
        res.status(400).json({ error: 'Detail is required.' });
        return;
    }

    if (typeof total !== 'number' || !Number.isFinite(total)) {
        res.status(400).json({ error: 'amount must be a number.' });
        return;
    }

    try {
        const result = await pool.query<Expense>(
            `
            UPDATE expenses
            SET title = $1,
                detail = $2,
                total = $3,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $4
            RETURNING *
            `,
            [title.trim(), detail, total, id]
        );

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Expense not found.' });
            return;
        }
        res.status(200).json(result.rows[0]);
    } catch (error: any) {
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

        if (result.rowCount === null || result.rowCount === 0) {
            return res.status(404).json({ error: 'Expense not found.' });

        }
        res.status(200).json({ message: 'Deleted successfully.' });
    } catch (error) {
        console.error('Cannot delete expense:', error);
        res.status(500).json({ error: 'Failed to delete expense.' });
    }
}
