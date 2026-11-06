import { useNavigate } from 'react-router-dom';
import '../css/expensepage.css';

const ExpensePage = () => {
    const navigate = useNavigate();

    const expenseData = [
        {
            id: 1,
            group_id: 1,
            title: 'Dinner Restaurant',
            detail: 'drinks, foods',
            amount: 200,
            created_by: 1,
            created_at: '10/29/2026',
            updated_at: '10/29/2026'
        },
        {
            id: 2,
            group_id: 1,
            title: 'Cinema',
            detail: 'drinks, tickets',
            amount: 100,
            created_by: 1,
            created_at: '10/29/2026',
            updated_at: '10/29/2026'
        }
    ];

    return (
        <main className="expense_page">
            {/* Page Header */}
            <header className="expense_header">
                <h1>Expense Page</h1>

                <p>
                    Manage all expenses shared with your members.
                </p>

                <button type="button" onClick={() => navigate('/expenses/cu')}>
                    Create
                </button>
            </header>

            {/* Expense List */}
            <section className="expense_section">
                <h2>All Expenses</h2>

                <div className="expense_list">  
                    {expenseData.map((e) => (
                        <article
                            className="expense_item"
                            key={e.id}
                        >
                            {/* Expense Actions */}
                            <div className="expense_actions">
                                <button type="button" onClick={() => navigate(`/expenses/cu/${e.id}`)}>
                                    Update
                                </button>

                                <button type="button">
                                    Delete
                                </button>
                            </div>

                            {/* Expense Information */}
                            <div className="expense_info">
                                <h3>{e.title}</h3>

                                <p>Number: {e.id}</p>

                                <p>Details: {e.detail}</p>

                                <p>Amount: ${e.amount.toFixed(2)}</p>

                                <p>
                                    Created by: User #{e.created_by}
                                </p>

                                <p>
                                    Created at: {e.created_at}
                                </p>

                                {e.created_at !== e.updated_at && (
                                    <p>
                                        Updated at: {e.updated_at}
                                    </p>
                                )}
                            </div>
                        </article>
                    ))}

                </div>
            </section>

        </main>
    );
};

export default ExpensePage;
