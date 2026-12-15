import { useEffect, useState } from 'react'
import { getExpenseById } from '../../services/expense.service'
import { useNavigate, useParams } from 'react-router-dom'
import type { Expense } from '../../types/types'
import '../../css/expenses/expensebyid.css'

const ExpenseById = () => {
    const { id } = useParams()
    const [expense, setExpense] = useState<Expense>()
    const navigate = useNavigate();

    useEffect(() => {
        document.getElementById('expense-detail')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        if (!id) return

        async function fetchExpense() {
            const result = await getExpenseById(Number(id))
            setExpense(result)
        }

        fetchExpense()
    }, [id])

    return (
        <div className="expense-detail-page">
            <div id="expense-detail" className="expense-detail-card">
                <div className="expense-detail-header">
                    <span className="expense-detail-label">EXPENSE DETAILS</span>
                    <h1>Expense Information</h1>
                    <p>View the details of your shared expense.</p>
                    <button
                        className="group-detail-back-button"
                        onClick={() => navigate('/expenses')}
                    >
                        ← Back to Expenses
                    </button>
                </div>

                <div className="expense-detail-content">
                    <div className="expense-detail-item">
                        <span className="expense-detail-name">Title</span>
                        <span className="expense-detail-value">
                            {expense?.title ?? 'Loading...'}
                        </span>
                    </div>

                    <div className="expense-detail-item">
                        <span className="expense-detail-name">Description</span>
                        <span className="expense-detail-value">
                            {expense?.detail || 'No description'}
                        </span>
                    </div>

                    <div className="expense-detail-total">
                        <span>Total Amount</span>
                        <strong>${Number(expense?.total ?? 0).toFixed(2)}</strong>
                    </div>

                    <div className="expense-detail-group">
                        <span className="expense-detail-group-label">
                            Belongs to Group
                        </span>

                        <div className="expense-detail-group-info">
                            <span className="expense-detail-group-icon">👥</span>
                            <strong>{expense?.group_name ?? 'No group assigned yet'}</strong>
                        </div>
                    </div>

                    <div className="expense-detail-item">
                        <span className="expense-detail-name">Created At</span>
                        <span className="expense-detail-value">
                            {expense
                                ? new Date(expense.created_at).toLocaleString()
                                : 'Loading...'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExpenseById