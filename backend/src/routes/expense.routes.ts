import { Router } from "express";
import { getAllExpenses, createExpense, updateExpense, deleteExpense, getExpenseById } from "../controllers/expense.controller.js";

const router = Router();

router.get('/', getAllExpenses);
router.get('/:id', getExpenseById)
router.post('/create', createExpense);
router.put('/update/:id', updateExpense);
router.delete('/:id', deleteExpense);

export default router;