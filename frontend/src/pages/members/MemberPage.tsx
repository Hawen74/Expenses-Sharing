
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/members/memberpage.css';
import type { Member } from '../../types/types';
import { deleteMember, getAllMembers,  } from '../../services/member.service';

const MemberPage = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<Member[]>([
    { id: 1, name: 'Huy', gender: 'male' },
    { id: 2, name: 'Han', gender: 'female' },
    { id: 3, name: 'Hy', gender: 'female' },
  ]);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const member = await getAllMembers()
        setData(member);
        
      } catch (error) {
        console.error('Failed to fetch groups:', error);
      }
    }

    fetchMembers();
  }, [])

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this member?'
    );

    if (!confirmDelete) return;

    deleteMember(id);
    setData((prevData) =>
      prevData.filter((member) => Number(member.id) !== id)
    );
  };

  const handleAddMember = () => {
    navigate('/members/create');
  };

  const handleEditMember = (id: number) => {
    navigate(`/members/update/${id}`);
  };

  return (
    <main className="member_page">

      {/* Page Header */}
      <header className="member_header">
        <div className="member_header_text">
          <h1>All Members</h1>
          <p>Manage the members in your expense-sharing app.</p>
        </div>

        <button
          type="button"
          className="member_back_button"
          onClick={() => navigate('/')}
        >
          ← Back Home
        </button>
      </header>

      {/* Summary */}
      <section className="member_summary">
        <div className="member_summary_icon">
          👥
        </div>

        <div className="member_summary_info">
          <h2>{data.length}</h2>
          <p>Total Members</p>
        </div>
      </section>

      {/* Member List */}
      <section className="member_list_section">

        <div className="member_list_header">
          <div>
            <h2>Members</h2>
            <p>All members in your application</p>
          </div>

          <div className="member_list_header_actions">
            <span className="member_count">
              {data.length} members
            </span>

            <button
              type="button"
              className="member_add_button"
              onClick={handleAddMember}
            >
              + Add Member
            </button>
          </div>
        </div>

        {/* Member Cards */}
        {data.length === 0 ? (
          <div className="member_empty_state">
            <div className="member_empty_icon">👥</div>
            <h3>No members yet</h3>
            <p>Add your first member to get started.</p>

            <button
              type="button"
              className="member_add_button"
              onClick={handleAddMember}
            >
              + Add Member
            </button>
          </div>
        ) : (
          <div className="member_grid">
            {data.map((member, index) => (
              <article
                className="member_card"
                key={String(member.id)}
              >

                {/* Avatar */}
                <div
                  className={`member_avatar member_avatar_${index % 4}`}
                >
                  {member.name.charAt(0).toUpperCase()}
                </div>

                {/* Member Information */}
                <div className="member_info">
                  <h3>{member.name}</h3>

                  <p className="member_id">
                    Member #{String(member.id)}
                  </p>

                  <span
                    className={`gender_badge ${member.gender === 'male'
                      ? 'gender_male'
                      : 'gender_female'
                      }`}
                  >
                    {member.gender}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="member_actions">

                  <button
                    type="button"
                    className="member_edit_button"
                    onClick={() => handleEditMember(Number(member.id))}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    className="member_delete_button"
                    onClick={() => handleDelete(Number(member.id))}
                  >
                    🗑 Delete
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

export default MemberPage;
