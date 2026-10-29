import express from 'express';
import pool from './db/database_es.js';
import expenseRoutes from './routes/expense.routes.js' // default import so you can change name.
import groupRoutes from './routes/group.routes.js'
import individualRoutes from './routes/individual.routes.js'
import healthRoute from './routes/health.route.js'
import { notFound } from './middleware/notFound.js';

const app = express();
app.use(express.json()); // parse into JSON

// Test PostgreSQL connection
app.get('/', (req, res) => { res.send('Home Page') })
app.use('/', healthRoute);
app.use('/expense', expenseRoutes);
app.use('/group', groupRoutes);
app.use('/individual', individualRoutes)
app.use(notFound);

export default app;