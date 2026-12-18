
import { useNavigate } from 'react-router-dom';
import '../../css/groups/grouppage.css';
import { deleteGroup, getAllGroups } from '../../services/group.service';
import { useEffect, useState } from 'react';
import type { Group } from '../../types/types';

const GroupPage = () => {
    const navigate = useNavigate();
    const [groups, setGroups] = useState<Group[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchGroups() {
            try {
                const result = await getAllGroups();
                setGroups(result);
            } catch (error) {
                console.error('Failed to fetch groups:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchGroups();
    }, []);

    async function handleDelete(id: number) {
        if (!id || id <= 0) {
            console.error('Group ID is required.');
            return;
        }

        const confirmed = window.confirm(
            'Are you sure you want to delete this group?'
        );

        if (!confirmed) return;

        try {
            await deleteGroup(id);

            setGroups(prevGroups =>
                prevGroups.filter(group => group.id !== id)
            );

            console.log('Group deleted successfully.');
        } catch (error) {
            console.error('Failed to delete group:', error);
        }
    }

    return (
        <main className="group_page">

            {/* PAGE HEADER */}
            <header className="group_header">
                <div className="group_header_info">
                    <span className="group_page_label">
                        EXPENSE SHARING
                    </span>

                    <h1>My Groups</h1>

                    <p>
                        Organize your expenses and manage your
                        groups in one place.
                    </p>
                </div>

                <div className="group_header_actions">
                    <button
                        type="button"
                        className="create_button"
                        onClick={() => navigate('/groups/create')}
                    >
                        + Create Group
                    </button>

                    <button
                        type="button"
                        className="back_button"
                        onClick={() => navigate('/')}
                    >
                        ← Back to Home
                    </button>
                </div>
            </header>

            {/* GROUP SUMMARY */}
            <section className="group_summary">
                <div className="group_summary_card">
                    <div className="group_summary_icon">
                        G
                    </div>

                    <div>
                        <span>Total Groups</span>
                        <h2>{groups.length}</h2>
                    </div>
                </div>
            </section>

            {/* GROUP LIST */}
            <section className="group_section">
                <div className="group_section_header">
                    <div>
                        <h2>All Groups</h2>
                        <p>View and manage your expense-sharing groups.</p>
                    </div>

                    <span className="group_count">
                        {groups.length} Groups
                    </span>
                </div>

                {loading ? (
                    <div className="group_empty_state">
                        <p>Loading groups...</p>
                    </div>
                ) : groups.length === 0 ? (
                    <div className="group_empty_state">
                        <div className="group_empty_icon">G</div>

                        <h3>No Groups Yet</h3>

                        <p>
                            You haven't created any groups.
                            Create your first group to get started.
                        </p>

                        <button
                            type="button"
                            className="create_button"
                            onClick={() => navigate('/groups/create')}
                        >
                            + Create Your First Group
                        </button>
                    </div>
                ) : (
                    <div className="group_list">
                        {groups.map(group => (
                            <article
                                className="group_item"
                                key={group.id}
                            >
                                <div className="group_item_top">
                                    <div className="group_item_icon">
                                        G
                                    </div>
                                </div>

                                <div className="group_info">
                                    <h3>{group.name}</h3>

                                    <p className="group_purpose">
                                        {group.purpose ||
                                            'No purpose specified'}
                                    </p>

                                    <span className="group_created">
                                        Created on{' '}
                                        {new Date(
                                            group.created_at
                                        ).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </span>
                                </div>

                                <div className="group_actions">
                                    <button
                                        type="button"
                                        className="view_button"
                                        onClick={() =>
                                            navigate(`/groups/${group.id}`)
                                        }
                                    >
                                        View Details →
                                    </button>

                                    <button
                                        type="button"
                                        className="update_button"
                                        onClick={() =>
                                            navigate(
                                                `/groups/update/${group.id}`
                                            )
                                        }
                                    >
                                        Update
                                    </button>

                                    <button
                                        type="button"
                                        className="delete_button"
                                        onClick={() =>
                                            handleDelete(group.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

        </main>
    );
};

export default GroupPage;
