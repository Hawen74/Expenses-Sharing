
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../css/groupcreateupdate.css';
import type { GroupInput } from '../types/types';
import { createGroup, getGroupById, updateGroup } from '../services/group.service';

const GroupCreateUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const isUpdate = Boolean(id);

    const [data, setData] = useState<GroupInput>({
        name: '',
        purpose: ''
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = e.target;

        setData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleCreateGroup() {
        try {
            const group = await createGroup(data);

            console.log('Created:', group);
            navigate('/groups');

        } catch (error) {
            console.error('Failed to create a group:', error);
        }
    }

    async function handleUpdateGroup() {
        if (!id) {
            console.error('Expense ID is required.');
            return;
        }

        try {
            const group = await updateGroup(Number(id), data);
            navigate('/groups');

        } catch (error) {
            console.error('Failed to update a group:', error);
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!isUpdate) {
            await handleCreateGroup();
        } else {
            await handleUpdateGroup();
        }
    }

    useEffect(() => {
        if (!id) {
            console.log('No group ID found');
            return;
        }

        async function fetchExpense() {
            try {
                const group = await getGroupById(Number(id));

                setData({
                    name: group.name,
                    purpose: group.purpose ?? ''
                });

            } catch (error) {
                console.error('Fetch error:', error);
            }
        }

        fetchExpense();
    }, [id])

    return (
        <main className="group_form_page">

            {/* Page Header */}
            <header className="group_form_header">
                <div>
                    <h1>{isUpdate ? 'Update Group' : 'Create Group'}</h1>

                    <p>
                        {isUpdate
                            ? 'Update your group information.'
                            : 'Create a new group to share expenses.'
                        }
                    </p>
                </div>

                <button
                    type="button"
                    className="back_button"
                    onClick={() => navigate('/groups')}
                >
                    ← Back to Group Page
                </button>
            </header>

            {/* Form Container */}
            <section className="group_form_container">

                <form onSubmit={handleSubmit}>

                    {/* Group Name */}
                    <div className="group_form_group">
                        <label htmlFor="name">
                            Group Name
                        </label>

                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your group's name"
                            value={data.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="group_form_group">
                        <label htmlFor="name">
                            Group Purpose
                        </label>

                        <input
                            type="text"
                            id="purpose"
                            name="purpose"
                            placeholder="Enter your group's purpose"
                            value={data.purpose}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="group_form_actions">
                        <button
                            type="submit"
                            className="submit_button"
                        >
                            {isUpdate ? 'Update Group' : 'Create Group'}
                        </button>
                    </div>

                </form>

            </section>
        </main>
    );
};

export default GroupCreateUpdate;
