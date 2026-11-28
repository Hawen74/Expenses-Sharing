
import { useNavigate } from 'react-router-dom';
import '../css/homepage.css';

const Homepage = () => {
    const navigate = useNavigate();

    const menuItems = [
        {
            id: 1,
            title: 'Expenses',
            description: 'Manage and track all shared expenses.',
            icon: '💰',
            path: '/expenses',
            button: 'View Expenses'
        },
        {
            id: 2,
            title: 'Groups',
            description: 'Create and manage your sharing groups.',
            icon: '👥',
            path: '/groups',
            button: 'View Groups'
        },
        {
            id: 3,
            title: 'Members',
            description: 'Manage members in your application.',
            icon: '👤',
            path: '/members',
            button: 'View Members'
        }
    ];

    return (
        <main className="homepage">
            <header className="homepage_header">
                <h1>Expense Sharing App</h1>
                <p>Manage your groups, members, and shared expenses in one place.</p>
            </header>

            <section className="homepage_section">
                <h2>Dashboard</h2>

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
