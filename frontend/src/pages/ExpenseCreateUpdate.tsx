import React, { useEffect, useState } from 'react';
import { createExpense, getExpenseById, updateExpense } from '../services/expense.service';
import { useNavigate, useParams } from 'react-router-dom';
import '../css/expensecreateupdate.css';
import type { ExpenseInput } from '../types/types';
const ExpenseCreateUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [mode, setMode] = useState<'Create' | 'Update'>(id !== undefined ? 'Update' : 'Create');

    const initialData: ExpenseInput = {
        title: '',
        detail: '',
        total: 0
    }

    const [data, setData] = useState<ExpenseInput>(initialData);

    useEffect(() => {
        console.log('useEffect is running');
        console.log('Current ID:', id);

        if (!id) {
            console.log('No expense ID found');
            return;
        }

        async function fetchExpense() {
            try {
                const expense = await getExpenseById(Number(id));

                console.log('API returned:', expense);

                setData({
                    title: expense.title,
                    detail: expense.detail ?? '',
                    total: Number(expense.total)
                });

                console.log('Expense data received successfully');

            } catch (error) {
                console.error('Fetch error:', error);
            }
        }

        fetchExpense();
    }, [id]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = e.target;

        setData(prev => ({
            ...prev,
            [name]: name === 'total' || name === 'group_id'
                ? Number(value)
                : value
        }));
    }

    async function handleCreateExpense() {
        try {
            const expense = await createExpense(data);

            console.log('Created:', expense);
            navigate('/expenses');

        } catch (error) {
            console.error('Failed to create an expense:', error);
        }
    }

    async function handleUpdateExpense() {
        if (!id) {
            console.error('Expense ID is required.');
            return;
        }

        try {
            const { title, detail, total } = data;
            const expense = await updateExpense(Number(id), { title, detail, total });

            console.log('Updated:', expense);
            navigate('/expenses');

        } catch (error) {
            console.error('Failed to update an expense:', error);
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (mode === "Create") {
            await handleCreateExpense();
        } else {
            await handleUpdateExpense();
        }
    }

    return (
        <main className="expense_form_page">

            <header className="expense_form_header">
                <h1>Create and Update Expenses</h1>
                <p>Manage your group's expenses.</p>
                <button onClick={() => { navigate('/expenses') }}>Back to Expense Page</button>
            </header>

            <section className="expense_form_container">

                <div className="expense_form_actions">
                    {mode === 'Create' &&
                        <button type="button" onClick={() => setMode('Create')}>
                            Create
                        </button>
                    }

                    {mode === 'Update' &&
                        <button type="button" onClick={() => setMode('Update')}>
                            Update
                        </button>
                    }
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form_group">
                        <label htmlFor="title">
                            Title
                        </label>

                        <input
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Enter a title."
                            onChange={handleChange}
                            value={data.title}
                        />
                    </div>

                    <div className="form_group">
                        <label htmlFor="detail">
                            Detail
                        </label>

                        <textarea
                            id="detail"
                            name="detail"
                            placeholder="Describe details."
                            onChange={handleChange}
                            value={data.detail}
                        />
                    </div>

                    <div className="form_group">
                        <label htmlFor="total">
                            Total ($)
                        </label>

                        <input
                            type="number"
                            id="total"
                            name="total"
                            placeholder="Enter total."
                            min="0"
                            step="0.01"
                            onChange={handleChange}
                            value={data.total}
                        />
                    </div>

                    <button type="submit">
                        {mode}
                    </button>
                </form>

            </section>
        </main>
    );
};

export default ExpenseCreateUpdate;