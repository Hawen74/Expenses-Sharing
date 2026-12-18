
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getExpenseById } from '../../services/expense.service'
import type { Expense } from '../../types/types'
import '../../css/expenses/expensebyid.css'

const ExpenseById = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [expense, setExpense] = useState<Expense>()

    useEffect(() => {
        if (!id) return

        async function fetchExpense() {
            try {
                const result = await getExpenseById(Number(id))
                setExpense(result)
            } catch (error) {
                console.error('Failed to fetch expense:', error)
            }
        }

        fetchExpense()
    }, [id])

    const formattedTotal = Number(expense?.total ?? 0).toLocaleString(
        'en-US',
        {
            style: 'currency',
            currency: 'USD'
        }
    )

    const formattedDate = expense
        ? new Date(expense.created_at).toLocaleString()
        : 'Loading...'

    const handleGroupClick = () => {
        if (expense?.group_id) {
            navigate(`/groups/${expense.group_id}`)
        }
    }

    return (
        <main className="expense-detail-page">
            <div id="expense-detail" className="expense-detail-container">

                {/* Header */}
                <header className="expense-detail-header">
                    <div className="expense-detail-heading">
                        <span className="expense-detail-label">
                            EXPENSE SHARING
                        </span>

                        <h1>Expense Details</h1>

                        <p>
                            Review your expense information and group details.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="expense-detail-back-button"
                        onClick={() => navigate('/expenses')}
                    >
                        ← Back to Expenses
                    </button>
                </header>

                {/* Total Amount */}
                <section className="expense-total-section">
                    <div className="expense-total-icon" aria-hidden="true">
                        💰
                    </div>

                    <div className="expense-total-info">
                        <span className="expense-total-label">
                            TOTAL AMOUNT
                        </span>

                        <h2>{formattedTotal}</h2>
                    </div>
                </section>

                {/* Expense Information */}
                <section className="expense-information-section">
                    <h2 className="expense-section-heading">
                        Expense Information
                    </h2>

                    <div className="expense-information-grid">
                        <div className="expense-information-item">
                            <span className="expense-information-label">
                                Title
                            </span>

                            <strong>
                                {expense?.title ?? 'Loading...'}
                            </strong>
                        </div>

                        <div className="expense-information-item">
                            <span className="expense-information-label">
                                Description
                            </span>

                            <strong>
                                {expense?.detail || 'No description'}
                            </strong>
                        </div>

                        <div className="expense-information-item expense-information-full">
                            <span className="expense-information-label">
                                Created At
                            </span>

                            <strong>{formattedDate}</strong>
                        </div>
                    </div>
                </section>

                {/* Group Information */}
                <section className="expense-group-section">
                    <h2 className="expense-section-heading">
                        Group Information
                    </h2>

                    <button
                        type="button"
                        className="expense-group-card"
                        onClick={handleGroupClick}
                        disabled={!expense?.group_id}
                    >
                        <span className="expense-group-icon" aria-hidden="true">
                            👥
                        </span>

                        <span className="expense-group-info">
                            <span className="expense-group-label">
                                Belongs to Group
                            </span>

                            <strong>
                                {expense?.group_name ?? 'No group assigned yet'}
                            </strong>
                        </span>

                        {expense?.group_id && (
                            <span className="expense-group-arrow" aria-hidden="true">
                                →
                            </span>
                        )}
                    </button>
                </section>

            </div>
        </main>
    )
}

export default ExpenseById
