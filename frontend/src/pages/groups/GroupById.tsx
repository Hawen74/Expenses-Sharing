import type { Group } from '../../types/types';
import '../../css/groups/groupbyid.css';
import { useEffect, useState } from 'react';
import { getGroupById } from '../../services/group.service';
import { useNavigate, useParams } from 'react-router-dom';

const GroupById = () => {
    const { id } = useParams();
    const [group, setGroup] = useState<Group>();
    const navigate = useNavigate()

    useEffect(() => {
        document.getElementById('group-detail')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        async function fetchInfo() {
            if (!id) return;

            const result = await getGroupById(Number(id));
            setGroup(result);
        }

        fetchInfo();
    }, [id]);

    return (
        <div className="group-detail-page">
            <div className="group-detail-card" id="group-detail">
                <div className="group-detail-header">
                    <span className="group-detail-label">GROUP DETAILS</span>
                    <h1>Group Information</h1>
                    <p>View information about your expense-sharing group.</p>
                    <button
                        className="group-detail-back-button"
                        onClick={() => navigate('/groups')}
                    >
                        ← Back to Groups
                    </button>
                </div>

                {group ? (
                    <div className="group-detail-content">
                        <div className="group-detail-item">
                            <span className="group-detail-name">Group Name</span>
                            <span className="group-detail-value">
                                {group.name}
                            </span>
                        </div>

                        <div className="group-detail-item">
                            <span className="group-detail-name">Purpose</span>
                            <span className="group-detail-value">
                                {group.purpose || 'No purpose specified'}
                            </span>
                        </div>

                        <div className="group-detail-item">
                            <span className="group-detail-name">Created At</span>
                            <span className="group-detail-value">
                                {new Date(group.created_at).toLocaleString()}
                            </span>
                        </div>
                    </div>
                ) : (
                    <p>Loading group information...</p>
                )}

                <div>
                    <p>All expenses belong to the group</p>
                    
                </div>
            </div>
        </div>
    );
};

export default GroupById;