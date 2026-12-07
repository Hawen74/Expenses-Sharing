
import { useNavigate } from 'react-router-dom';
import '../css/homepage.css';
import { getAllExpenses } from '../services/expense.service';
import { getAllGroups } from '../services/group.service';
import type { Expense, Group } from '../types/types';

const Homepage = () => {
    const navigate = useNavigate();

    const menuItems = [
        {
            id: 3,
            title: 'Members',
            description: 'Manage members in your application.',
            icon: '👤',
            path: '/members',
            button: 'View Members'
        }
    ];

    let threeExpenses: Expense[] = [
        {
            id: 1,
            title: 'Dinner',
            detail: 'Dinner at an Italian restaurant',
            total: 85.50,
            created_at: new Date('2026-12-01T18:30:00'),
            updated_at: new Date('2026-12-01T18:30:00'),
            group_id: 1
        },
        {
            id: 2,
            title: 'Groceries',
            detail: 'Weekly grocery shopping',
            total: 42.75,
            created_at: new Date('2026-12-02T12:00:00'),
            updated_at: new Date('2026-12-02T12:00:00'),
            group_id: 2
        },
        {
            id: 3,
            title: 'Movie Tickets',
            detail: 'Tickets for weekend movie night',
            total: 36.00,
            created_at: new Date('2026-12-03T20:15:00'),
            updated_at: new Date('2026-12-03T20:15:00'),
            group_id: 3
        }
    ];

    let threeGroups: Group[] = [
        {
            id: 1,
            name: 'Weekend Trip',
            created_at: new Date('2026-11-20T10:00:00'),
            purpose: 'Sharing expenses for our weekend getaway.'
        },
        {
            id: 2,
            name: 'Roommates',
            created_at: new Date('2026-11-25T14:30:00'),
            purpose: 'Managing rent, groceries, and household bills.'
        },
        {
            id: 3,
            name: 'Movie Friends',
            created_at: new Date('2026-11-28T16:45:00'),
            purpose: null
        }
    ];

    async function fetchInfo() {
        threeExpenses = await getAllExpenses();
        threeGroups = await getAllGroups();
    }

    return (
        <main className="homepage">
            <header className="homepage_header">
                <h1>Expense Sharing App</h1>
                <p>Manage your groups, members, and shared expenses in one place.</p>
            </header>

            <section className="homepage_section">
                <h2>Dashboard</h2>


                <div className="dashboard_overview">
                    {/* Expenses */}
                    <section className="dashboard_overview_panel">
                        <header className="dashboard_overview_header">
                            <div className="dashboard_overview_icon expense_icon">
                                💰
                            </div>
                            <div>
                                <h2>Recent Expenses</h2>
                                <p>Your latest shared expenses</p>
                            </div>
                        </header>

                        <div className="dashboard_overview_list">
                            {threeExpenses.map((expense) => (
                                <article
                                    className="dashboard_expense_item"
                                    key={expense.id}
                                >
                                    <div className="dashboard_item_main">
                                        <div className="dashboard_item_icon">
                                            💳
                                        </div>

                                        <div className="dashboard_item_info">
                                            <h3>{expense.title}</h3>
                                            <p>{expense.detail}</p>
                                            <span>
                                                {expense.created_at.toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="dashboard_expense_amount">
                                        ${expense.total.toFixed(2)}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* Groups */}
                    <section className="dashboard_overview_panel">
                        <header className="dashboard_overview_header">
                            <div className="dashboard_overview_icon group_icon">
                                👥
                            </div>
                            <div>
                                <h2>Your Groups</h2>
                                <p>Your expense-sharing communities</p>
                            </div>
                        </header>

                        <div className="dashboard_overview_list">
                            {threeGroups.map((group) => (
                                <article
                                    className="dashboard_group_item"
                                    key={group.id}
                                >
                                    <div className="dashboard_group_icon">
                                        👨‍👩‍👧‍👦
                                    </div>

                                    <div className="dashboard_group_info">
                                        <h3>{group.name}</h3>

                                        <p>
                                            {group.purpose || 'No description available'}
                                        </p>

                                        <span>
                                            Created {group.created_at.toLocaleDateString()}
                                        </span>
                                    </div>

                                    <div className="dashboard_group_arrow">
                                        →
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                </div>


                <div className="homepage_menu">
                    {menuItems.map((item) => (
                        <article className="homepage_card" key={item.id}>
                            <div className="homepage_icon">
                                {item.icon}
                            </div>

                            <div className="homepage_card_info">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate(item.path)}
                            >
                                {item.button} →
                            </button>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Homepage;
