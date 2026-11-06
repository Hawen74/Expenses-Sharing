import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../css/expensecreateupdate.css';
const ExpenseCreateUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [mode, setMode] = useState(id !== undefined ? 'Update' : 'Create');

    return (    
        <main className="expense_form_page">

            <header className="expense_form_header">
                <h1>Create and Update Expenses</h1>
                <p>Manage your group's expenses.</p>
                <button onClick={() => {navigate('/expenses')}}>Back to Expense Page</button>
            </header>

            <section className="expense_form_container">

                <div className="expense_form_actions">
                    <button type="button" onClick={() => setMode('Create')}>
                        Create
                    </button>

                    <button type="button" onClick={() => setMode('Update')}>
                        Update
                    </button>
                </div>

                <form>
                    {(mode === 'Update' || id !== undefined) &&
                        <div className="form_group">
                            <label htmlFor="id">
                                ID
                            </label>

                            <input
                                type="number"
                                id="id"
                                name="id"
                                placeholder="Enter expense ID."
                            />
                        </div>
                    }

                    <div className="form_group">
                        <label htmlFor="title">
                            Title
                        </label>

                        <input
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Enter a title."
                        />
                    </div>

                    <div className="form_group">
                        <label htmlFor="details">
                            Details
                        </label>

                        <textarea
                            id="details"
                            name="details"
                            placeholder="Describe details."
                        />
                    </div>

                    <div className="form_group">
                        <label htmlFor="amount">
                            Amount ($)
                        </label>

                        <input
                            type="number"
                            id="amount"
                            name="amount"
                            placeholder="Enter amount."
                            min="0"
                            step="0.01"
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
