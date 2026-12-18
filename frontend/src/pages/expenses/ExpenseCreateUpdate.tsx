import React, { useEffect, useState } from 'react';
import { createExpense, getExpenseById, updateExpense } from '../../services/expense.service';
import { useNavigate, useParams } from 'react-router-dom';
import '../../css/expenses/expensecreateupdate.css';
import type { Group, ExpenseInput } from '../../types/types';
import { getAllGroups } from '../../services/group.service';

const ExpenseCreateUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [mode, setMode] = useState<'Create' | 'Update'>(id !== undefined ? 'Update' : 'Create');

    const initialData: ExpenseInput = {
        title: '',
        detail: '',
        total: 0,
        group_id: 0
    }

    const [data, setData] = useState<ExpenseInput>(initialData);
    const [groups, setGroups] = useState<Group[]>();

    useEffect(() => {
        if (!id) return;

        async function fetchExpense() {
            try {
                const expense = await getExpenseById(Number(id));

                setData({
                    title: expense.title,
                    detail: expense.detail ?? '',
                    total: Number(expense.total),
                    group_id: Number(expense.group_id)
                });

            } catch (error) {
                console.error('Fetch error:', error);
            }
        }

        async function fetchGroups() {
            try {
                const result = await getAllGroups();
                setGroups(result);
            } catch (error) {
                console.error('Failed to fetch groups:', error);
            }
        }

        fetchGroups();
        fetchExpense();
    }, [id]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
        const { name, value } = e.target;

        setData(prev => ({
            ...prev,
            [name]: name === 'group_id'
                ? value === '' ? null : Number(value)
                : name === 'total'
                    ? Number(value)
                    : value
        }));
    }

    async function handleCreateExpense() {
        try {
            await createExpense(data);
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
            await updateExpense(Number(id), data);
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

                    <div className="form_group">
                        <label htmlFor="group_id">
                            Assign Group:
                        </label>

                        <select
                            id="group_id"
                            name='group_id'
                            onChange={handleChange}
                            value={data.group_id ?? ''}
                        >
                            <option value=''>-- Select a group --</option>
                            {groups?.map(group => (
                                <option key={group.id} value={group.id}>
                                    {group.name}
                                </option>
                            ))}
                        </select>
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