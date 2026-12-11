
import { useNavigate } from 'react-router-dom';
import '../../css/groups/grouppage.css';
import { deleteGroup, getAllGroups } from '../../services/group.service';
import { useEffect, useState } from 'react';
import type { Group } from '../../types/types';

const GroupPage = () => {
    const navigate = useNavigate();
    const [groups, setGroups] = useState<Group[]>([]);

    useEffect(() => {
        async function fetchGroups() {
            try {
                const result = await getAllGroups();
                setGroups(result);
            } catch (error) {
                console.error('Failed to fetch groups:', error);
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
            await deleteGroup(Number(id));
            setGroups((preGroups) => (
                preGroups.filter((group) => group.id != id)
            ));

            console.log('Group deleted successfully.');

        } catch (error) {
            console.error('Failed to delete group:', error);
        }
    }


    return (
        <main className="group_page">

            {/* Page Header */}
            <header className="group_header">
                <div className="group_header_info">
                    <h1>Group Page</h1>

                    <p>
                        Manage all groups that you have created.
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

            {/* Group List */}
            <section className="group_section">
                <h2>All Groups</h2>

                {groups.length === 0 ? (
                    <div className="member_empty_state">
                        <h3>No Groups yet</h3>
                        <p>Add your first group to get started.</p>

                        <button
                            type="button"
                            className="member_add_button"
                            onClick={() => navigate('/groups/create')}
                        >
                            + Create Group
                        </button>
                    </div>
                ) : (
                    <div className="group_list">
                        {groups.map((group) => (
                            <article
                                className="group_item"
                                key={group.id}
                                onClick={() => navigate(`/groups/${group.id}`)}
                            >
                                {/* Group Information */}
                                <div className="group_info">
                                    <h3>{group.name}</h3>

                                    <p>{group.purpose}</p>

                                    <p>
                                        Created at:{' '}
                                        {new Date(group.created_at).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>

                                {/* Group Actions */}
                                <div className="group_actions">
                                    <button
                                        type="button"
                                        className="update_button"
                                        onClick={() => navigate(`/groups/update/${group.id}`)}
                                    >
                                        Update
                                    </button>

                                    <button
                                        type="button"
                                        className="delete_button"
                                        onClick={() => handleDelete(group.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

            </section>

        </main >
    );
};

export default GroupPage;
