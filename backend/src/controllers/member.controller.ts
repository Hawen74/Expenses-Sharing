import type { Request, Response } from "express";
import pool from "../db/database_es.js";
import type { Member, MemberInput } from "../types/types.js";
import { parseId } from "../utils/parseId.js";

export async function getAllMembers(req: Request, res: Response) {
    try {
        const result = await pool.query<Member>(`
            SELECT * FROM members
            ORDER BY members.id
        `)

        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Can not retrive in member table: ', error);

        res.status(500).json({
            error: 'Failed to retrive member table.'
        });
    }
}

export async function getMemberById(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        return res.status(400).json({ error: 'Invalid member ID.' });
    }

    try {
        const result = await pool.query<Member>(`SELECT * FROM members WHERE id = $1`, [id])

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Member not found.' });
        }

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot get a member by ID:', error);
        res.status(500).json({ error: 'Failed to get a member by ID.' });
    }
}

export async function createMember(req: Request, res: Response) {
    const { name, gender } = req.body;

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required.' });
        return;
    }

    if (gender !== 'male' && gender !== 'female') {
        res.status(400).json({ error: 'gender must be male or female.' });
        return;
    }

    try {
        const result = await pool.query<Member>(`
            INSERT INTO members (name, gender)
            VALUES ($1, $2)  
            RETURNING *
        `, [name.trim(), gender]);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Create member error:', error);

        res.status(500).json({
            error: 'Failed to create a new member.',
            details: error instanceof Error ? error.message : String(error)
        });
    }
}

export async function updateMember(req: Request, res: Response) {
    const { name, gender } = req.body;
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        res.status(400).json({
            error: 'Invalid member ID.',
        });
        return;
    }

    if (typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({ error: 'name is required.' });
        return;
    }

    if (gender !== 'male' && gender !== 'female') {
        res.status(400).json({ error: 'gender must be male or female.' });
        return;
    }

    try {
        const result = await pool.query<Member>(
            `
            UPDATE members
            SET name = $1,
                gender = $2
            WHERE id = $3
            RETURNING *
        `, [name.trim(), gender, id]);

        if (result.rows.length === 0) {
            res.status(404).json({
                error: 'member not found.',
            });
            return;
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Cannot update member:', error);
        res.status(500).json({
            error: 'Failed to update member.',
        });
    }
}

export async function deleteMember(req: Request, res: Response) {
    const id = typeof req.params.id === 'string'
        ? parseId(req.params.id)
        : null;

    if (id === null) {
        res.status(400).json({
            error: 'Invalid member ID.',
        });
        return;
    }

    try {
        const result = await pool.query(`
            DELETE FROM members
            WHERE id = $1
        `, [id])

        if (result.rowCount === 0) {
            res.status(404).json({ error: 'Member not found' })
            return;
        }

        res.status(200).json({
            message: 'Deleted successfully.'
        })
    } catch (error: any) {
        if (error.code === '23503') {
            res.status(409).json({ error: 'member still has expenses.' });
            return;
        }

        console.error('Cannot delete member:', error);
        res.status(500).json({
            error: 'Failed to delete member.',
        });
    }
}