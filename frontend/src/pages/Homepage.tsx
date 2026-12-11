import { useNavigate } from 'react-router-dom';
import '../css/homepage.css';
import { getAllExpenses } from '../services/expense.service';
import { getAllGroups } from '../services/group.service';
import type { Expense, Group } from '../types/types';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import '../css/theme.css';

const Homepage = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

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

    const [threeExpenses, setThreeExpenses] = useState<Expense[]>([]);
    const [threeGroups, setThreeGroups] = useState<Group[]>([]);

    useEffect(() => {
        async function fetchInfo() {
            try {
                const [expenses, groups] = await Promise.all([
                    getAllExpenses(),
                    getAllGroups()
                ]);

                setThreeExpenses(expenses.slice(0, 3));
                setThreeGroups(groups.slice(0, 3));
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            }
        }

        fetchInfo()
    }, [])


    return (
        <main className="homepage">
            <header className="homepage_header">
                <div className="homepage_header_info">
                    <h1>Expense Sharing App</h1>
                    <p>Manage your groups, members, and shared expenses in one place.</p>
                </div>
                <button
                    type="button"
                    className="theme_toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                >
                    {theme === 'light' ? '🌙' : '☀️'}
                </button>
            </header>

            <section className="homepage_section">
                <h2>Dashboard</h2>
                <button onClick={() => navigate(`/groups/$id`)}> Test Page </button>

                <div className="dashboard_overview">
                    {/* Expenses */}
                    <section className="dashboard_overview_panel">
                        <header className="dashboard_overview_header">
                            <div className="dashboard_overview_icon expense_icon">
                                💰
                            </div>
                            <button
                                type="button"
                                className="dashboard_navigation_button"
                                onClick={() => navigate('/expenses')}
                            >
                                <div>
                                    <h2>Recent Expenses</h2>
                                    <p>Your latest shared expenses</p>
                                </div>
                                <span>View All →</span>
                            </button>
                        </header>

                        <div className="dashboard_overview_list">
                            {threeExpenses.map((expense) => (
                                <article
                                    className="dashboard_expense_item"
                                    key={expense.id}
                                    onClick={() => navigate(`/expenses/${expense.id}`)}
                                >
                                    <div className="dashboard_item_main">
                                        <div className="dashboard_item_icon">
                                            💳
                                        </div>

                                        <div className="dashboard_item_info">
                                            <h3>{expense.title}</h3>
                                            <p>{expense.detail}</p>
                                            <span>
                                                {new Date(expense.created_at).toLocaleDateString('en-GB', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric',
                                                }).replace(/ /g, '-')}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="dashboard_expense_amount">
                                        ${Number(expense.total).toFixed(2)}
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
                            <button
                                type="button"
                                className="dashboard_navigation_button"
                                onClick={() => navigate('/groups')}
                            >
                                <div>
                                    <h2>Your Groups</h2>
                                    <p>Your expense-sharing communities</p>
                                </div>
                                <span>View All →</span>
                            </button>
                        </header>

                        <div className="dashboard_overview_list">
                            {threeGroups.map((group) => (
                                <article
                                    className="dashboard_group_item"
                                    key={group.id}
                                    onClick={() => navigate(`/groups/${group.id}`)}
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
                                            {new Date(group.created_at).toLocaleDateString('en-GB', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                            }).replace(/ /g, '-')}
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
