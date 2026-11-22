import api from "../api/axios";
import type { Expense, ExpenseInput } from "../types/types";

// GET
export async function getAllExpenses() {
    const response = await api.get<Expense[]>('/expenses');
    return response.data;
}

// GET BY ID
export async function getExpenseById(id: number) {
    const response = await api.get<Expense>(`/expenses/${id}`);
    return response.data;
}

// POST
export async function createExpense(data: ExpenseInput) {
    const response = await api.post<Expense>('/expenses/create', data);
    return response.data;
}

// PUT
export async function updateExpense(id: Number, data: Omit<ExpenseInput, 'group_id'>) { // removing a property from an existing type.
    const response = await api.put<Expense>(`/expenses/update/${id}`, data);
    return response.data;
}

// DELETE
export async function deleteExpense(id: Number) {
    const response = await api.delete(`/expenses/${id}`);
    return response.data;
}