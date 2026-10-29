import { Router } from 'express';
import pool from '../db/database_es.js';

const router = Router();

router.get('/db-test', async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT NOW() AS current_time`
        );

        res.status(200).json({
            message: 'Database connected successfully!',
            time: result.rows[0].current_time,
        })

    } catch (error) {
        console.error('Database connection failed: ', error);

        res.status(500).json({
            error: 'Failed to connect to database.'
        });
    }
})

export default router;