
import type { GroupWithExpenses } from '../../types/types';
import '../../css/groups/groupbyid.css';
import { useEffect, useState } from 'react';
import { getGroupById } from '../../services/group.service';
import { useNavigate, useParams } from 'react-router-dom';

const GroupById = () => {
    const { id } = useParams();
    const [group, setGroup] = useState<GroupWithExpenses>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchInfo() {
            if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
                setError('Invalid group ID.');
                setLoading(false);
                return;
            }

            try {
                const result = await getGroupById(Number(id));
                setGroup(result);
            } catch (error) {
                console.error('Failed to fetch group:', error);
                setError('Unable to load group information.');
            } finally {
                setLoading(false);
            }
        }

        fetchInfo();
    }, [id]);

    useEffect(() => {
        if (!loading) {
            document.getElementById('group-detail')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }, [loading]);

    const totalCost = group?.expenses.reduce(
        (sum, expense) => sum + Number(expense.total),
        0
    ) ?? 0;

    return (
        <main className="group-detail-page">

            <div className="group-detail-container" id="group-detail">

                {/* HEADER */}
                <header className="group-detail-header">
                    <div>
                        <span className="group-detail-label">
                            EXPENSE SHARING
                        </span>

                        <h1>Group Details</h1>

                        <p>
                            View your group information and manage
                            all associated expenses.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="group-detail-back-button"
                        onClick={() => navigate('/groups')}
                    >
                        ← Back to Groups
                    </button>
                </header>

                {/* LOADING / ERROR */}
                {loading ? (
                    <div className="group-detail-message">
                        Loading group information...
                    </div>
                ) : error ? (
                    <div className="group-detail-message group-detail-error">
                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={() => navigate('/groups')}
                        >
                            Back to Groups
                        </button>
                    </div>
                ) : group ? (
                    <>
                        {/* GROUP INFORMATION */}
                        <section className="group-information-section">
                            <div className="group-section-heading">
                                <h2>Group Information</h2>
                                <span>GROUP #{group.id}</span>
                            </div>

                            <div className="group-information-grid">
                                <div className="group-information-item">
                                    <span>Group Name</span>
                                    <h3>{group.name}</h3>
                                </div>

                                <div className="group-information-item">
                                    <span>Purpose</span>
                                    <h3>
                                        {group.purpose ||
                                            'No purpose specified'}
                                    </h3>
                                </div>

                                <div className="group-information-item">
                                    <span>Created At</span>
                                    <h3>
                                        {new Date(
                                            group.created_at
                                        ).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </h3>
                                </div>
                            </div>
                        </section>

                        {/* EXPENSE SUMMARY */}
                        <section className="group-expense-summary">
                            <div className="group-summary-item">
                                <span>Total Expenses</span>
                                <h2>{group.expenses.length}</h2>
                            </div>

                            <div className="group-summary-item">
                                <span>Total Group Cost</span>
                                <h2>${totalCost.toFixed(2)}</h2>
                            </div>
                        </section>

                        {/* EXPENSE LIST */}
                        <section className="group-expenses-section">
                            <div className="group-expenses-header">
                                <div>
                                    <h2>Group Expenses</h2>
                                    <p>
                                        All expenses belonging to this group.
                                    </p>
                                </div>

                                <span className="group-expenses-count">
                                    {group.expenses.length} Expenses
                                </span>
                            </div>

                            {group.expenses.length === 0 ? (
                                <div className="no-group-expenses">
                                    <h3>No Expenses Yet</h3>
                                    <p>
                                        This group doesn't have any
                                        expenses yet.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => navigate('/expenses/create')}
                                    >
                                        + Create Expense
                                    </button>
                                </div>
                            ) : (
                                <div className="group-expenses-list">
                                    {group.expenses.map(expense => (
                                        <article
                                            className="group-expense-card"
                                            key={expense.id}
                                            onClick={() =>
                                                navigate(
                                                    `/expenses/${expense.id}`
                                                )
                                            }
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={event => {
                                                if (
                                                    event.key === 'Enter' ||
                                                    event.key === ' '
                                                ) {
                                                    event.preventDefault();
                                                    navigate(
                                                        `/expenses/${expense.id}`
                                                    );
                                                }
                                            }}
                                        >
                                            <div className="group-expense-info">
                                                <h3>{expense.title}</h3>

                                                <p>
                                                    {expense.detail ||
                                                        'No description provided'}
                                                </p>

                                                <span>
                                                    Created on{' '}
                                                    {new Date(
                                                        expense.created_at
                                                    ).toLocaleDateString()}
                                                </span>
                                            </div>

                                            <div className="group-expense-right">
                                                <strong>
                                                    ${Number(
                                                        expense.total
                                                    ).toFixed(2)}
                                                </strong>

                                                <span>View Details →</span>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </section>
                    </>
                ) : null}

            </div>
        </main>
    );
};

export default GroupById;
