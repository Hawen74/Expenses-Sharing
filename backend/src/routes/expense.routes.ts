import { Router } from "express";
import { getAllExpenses, createExpense, updateExpense, deleteExpense } from "../controllers/expense.controller.js";

const router = Router();

router.get('/', getAllExpenses);
router.post('/create', createExpense);
router.put('/update/:id', updateExpense);
router.delete('/:id', deleteExpense);

export default router;