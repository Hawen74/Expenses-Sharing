import type { Request, Response } from "express";
import pool from "../db/database_es.js";
import type { Expense, Group, GroupInput } from "../types/types.js";
import { parseId } from "../utils/parseId.js";

export async function getAllGroups(req: Request, res: Response) {
    try {
        const result = await pool.query<Group>(`
            SELECT * FROM groups
            ORDER BY groups.id
        `)

        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Can not retrive groups table: ', error);

        res.status(500).json({
            error: 'Failed to retrive groups table.'
        });
    }
}

// GET /groups/:id
export async function getGroupById(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        return res.status(400).json({ error: 'Invalid Group ID.' });
    }

    try {
        const result = await pool.query<Group>(`SELECT * FROM groups WHERE id = $1`, [id])

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Group not found.' });
        }

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot get a group by ID:', error);
        res.status(500).json({ error: 'Failed to get a group by ID.' });
    }
}

export async function getAllExpensesByGroup(req: Request, res: Response) {
    const groupId = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (groupId === null) {
        return res.status(400).json({ error: 'Invalid Group ID.' });
    }

    try {
        const result = await pool.query<Expense>(
            `SELECT * FROM expenses WHERE group_id = $1 ORDER BY id`,
            [groupId]
        );

        return res.status(200).json(result.rows);

    } catch (error) {
        console.error('Cannot get expenses belonging to this group:', error);

        return res.status(500).json({
            error: 'Failed to get expenses belonging to this group.'
        });
    }
}

export async function createGroup(req: Request, res: Response) {
    const { name, purpose } = req.body;

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required' })
        return;
    }

    try {
        const result = await pool.query<GroupInput>(`
            INSERT INTO groups (name, purpose)
            VALUES ($1, $2)  
            RETURNING *
        `, [name.trim(), purpose]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Can not create a new group: ', error);
        res.status(500).json({
            error: 'Failed to create a new group.'
        });
    }
}

export async function updateGroup(req: Request, res: Response) {
    const { name, purpose } = req.body;
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        res.status(400).json({
            error: 'Invalid group ID.',
        });
        return;
    }

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required.' });
        return;
    }

    try {
        const result = await pool.query<GroupInput>(
            `
            UPDATE groups
            SET name = $1, purpose = $2
            WHERE id = $3
            RETURNING *
        `, [name.trim(), purpose, id]);

        if (result.rows.length === 0) {
            res.status(404).json({
                error: 'Group not found.',
            });
            return;
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot update group:', error);
        res.status(500).json({
            error: 'Failed to update group.',
        });
    }
}

export async function deleteGroup(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;
    if (id === null) {
        res.status(400).json({
            error: 'Invalid group ID.',
        });
        return;
    }

    try {
        const result = await pool.query(`
            DELETE FROM groups
            WHERE id = $1
        `, [id])

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Group not found.' })
            return;
        }

        res.status(200).json({
            message: 'Deleted successfully.'
        })
    } catch (error: any) {
        if (error.code === '23503') {
            res.status(409).json({ error: 'Group still has expenses.' })
            return;
        }

        console.error('Cannot delete group:', error);
        res.status(500).json({
            error: 'Failed to delete group.',
        });
    }
}