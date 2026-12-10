import { useNavigate } from 'react-router-dom';
import '../../css/expenses/expensepage.css';
import type { Expense } from '../../types/types';
import { getAllExpenses, deleteExpense } from '../../services/expense.service';
import { useEffect, useState } from 'react';
const ExpensePage = () => {
    const navigate = useNavigate();
    const [expenses, setExpenses] = useState<Expense[]>([]);

    /* 
    const expenseData: Expense[] = [
        {
            id: 1,
            title: 'Dinner Restaurant',
            detail: 'drinks, foods',
            total: 200,
            created_at: new Date('2026-10-29'),
            updated_at: new Date('2026-10-29'),
            group_id: 1,
        },
        {
            id: 2,
            title: 'Cinema',
            detail: 'drinks, tickets',
            total: 100,
            created_at: new Date('2026-10-29'),
            updated_at: new Date('2026-10-29'),
            group_id: 1,
        }
    ];
    */

    async function fetchExpenses() {
        try {
            const response: unknown = await getAllExpenses();
            const expenses = Array.isArray(response)
                ? response
                : (response as { data?: unknown })?.data;

            setExpenses(Array.isArray(expenses) ? expenses as Expense[] : []);
        } catch (error) {
            console.error('Failed to fetch expenses:', error);
        }
    }

    useEffect(() => {
        fetchExpenses();
    }, [])

    async function handleDelete(id: number) {
        if (!id) {
            console.error('Expense ID is required.');
            return;
        }

        const confirmed = window.confirm(
            'You want to delete this expense?'
        );

        if (!confirmed) return;

        try {
            await deleteExpense(Number(id));

            console.log('Expense deleted successfully.');
            navigate('/expenses')
            setExpenses((preExpenses) => (
                preExpenses.filter(e => e.id != id)
            ))

        } catch (error) {
            console.error('Failed to delete an expense:', error);
        }
    }

    return (
        <main className="expense_page">
            {/* Page Header */}
            <header className="expense_header">
                <h1>Expense Page</h1>

                <p>
                    Manage all expenses shared with your members.
                </p>

                <button type="button" onClick={() => navigate('/expenses/create')}>
                    Create
                </button>

                <button
                    type="button"
                    className="back_button"
                    onClick={() => navigate('/')}
                >
                    ← Back to Home
                </button>
            </header>

            {/* Expense List */}
            <section className="expense_section">
                <h2>All Expenses</h2>

                {expenses.length === 0 ? (
                    <div className="member_empty_state">
                        <h3>No Expenses yet</h3>
                        <p>Add your first expense to get started.</p>

                        <button
                            type="button"
                            className="member_add_button"
                            onClick={() => navigate('/expenses/create')}
                        >
                            + Create Expense
                        </button>
                    </div>
                ) :
                    <div className="expense_list">
                        {expenses.map((e) => (
                            <article
                                className="expense_item"
                                key={e.id}
                                onClick={() => navigate(`/expenses/${e.id}`)}
                            >
                                {/* Expense Actions */}
                                <div className="expense_actions">
                                    <button type="button" onClick={() => navigate(`/expenses/update/${e.id}`)}>
                                        Update
                                    </button>

                                    <button type="button" onClick={() => handleDelete(e.id)}>
                                        Delete
                                    </button>
                                </div>

                                {/* Expense Information */}
                                <div className="expense_info">
                                    <h3>{e.title}</h3>

                                    <p>Detail: {e.detail}</p>

                                    <p>Total: ${Number(e.total).toFixed(2)}</p>

                                    <p>Created at: {new Date(e.created_at).toLocaleDateString()}</p>

                                    {new Date(e.updated_at).getTime() !== new Date(e.created_at).getTime() && (
                                        <p>Updated at: {new Date(e.updated_at).toLocaleDateString()}</p>
                                    )}
                                </div>
                            </article>
                        ))}

                    </div>
                }
            </section>

        </main>
    );
};

export default ExpensePage;
