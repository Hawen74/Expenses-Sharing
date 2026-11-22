import express from 'express';
import expenseRoutes from './routes/expense.routes.js' // default import so you can change name.
import groupRoutes from './routes/group.routes.js'
import individualRoutes from './routes/individual.routes.js'
import healthRoute from './routes/health.route.js'
import { notFound } from './middleware/notFound.js'
import cors from 'cors'

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json()); // parse into JSON

// Test PostgreSQL connection
app.get('/', (req, res) => { res.send('Home Page') })
app.use('/', healthRoute);
app.use('/expenses', expenseRoutes);
app.use('/groups', groupRoutes);
app.use('/individuals', individualRoutes)
app.post('/expenses/create', (req, res) => {
    console.log('TEST ROUTE HIT');
    res.status(200).json({
        message: 'Expense route is working!'
    });
});
app.use(notFound);

export default app;