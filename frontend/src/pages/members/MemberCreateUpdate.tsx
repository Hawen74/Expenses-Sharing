import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../../css/groups/groupcreateupdate.css';
import { createMember, getMemberById, updateMember } from '../../services/member.service';
import type { MemberInput } from '../../types/types';

const MemberCreateUpdate = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isUpdate = Boolean(id);

  const [data, setData] = useState<MemberInput>({
    name: '',
    gender: ''
  });
  
  useEffect(() => {
    if (!id) return;

    const memberId = Number(id);
    async function fetchMember() {
      try {
        const member = await getMemberById(memberId);
        setData({
          name: member.name,
          gender: member.gender
        });

      } catch (error) {
        console.error('Fetch error:', error);
      }
    }

    fetchMember();
  }, [id]);

  async function handleCreate() {
    try {
      await createMember(data);

      navigate('/members');

    } catch (error) {
      console.error('Failed to create a member:', error);
    }
  }

  async function handleUpdate() {
    if (!id) {
      console.error('Member ID is required.');
      return;
    }

    try {
      await updateMember(Number(id), data);
      navigate('/members');

    } catch (error) {
      console.error('Failed to update a member:', error);
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isUpdate) {
      handleUpdate()
    } else {
      handleCreate()
    }
  };

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;

    setData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  return (
    <main className="member_form_page">

      {/* Header */}
      <header className="member_form_header">
        <button
          type="button"
          className="member_form_back_button"
          onClick={() => navigate('/members')}
        >
          ← Back to Members
        </button>
      </header>

      {/* Form Container */}
      <section className="member_form_container">

        <div className="member_form_title">
          <div className="member_form_icon">
            👤
          </div>

          <h1>{isUpdate ? 'Update Member' : 'Create Member'}</h1>

          <p>
            {isUpdate
              ? 'Update the member information below.'
              : 'Add a new member to your expense-sharing group.'}
          </p>
        </div>

        {/* Form */}
        <form
          className="member_form"
          onSubmit={handleSubmit}
        >

          {/* Name */}
          <div className="member_form_group">
            <label htmlFor="member_name">
              Member Name
            </label>

            <input
              id="member_name"
              name='name'
              type="text"
              placeholder="Enter member name"
              value={data.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender */}
          <div className="member_form_group">
            <label>
              Gender
            </label>

            <div className="gender_options">

              <label
                className={`gender_option ${data.gender === 'male' ? 'gender_option_selected' : ''
                  }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={data.gender === 'male'}
                  onChange={handleChange}
                  required
                />

                <span className="gender_option_icon">
                  👨
                </span>

                <span className="gender_option_text">
                  Male
                </span>
              </label>

              <label
                className={`gender_option ${data.gender === 'female' ? 'gender_option_selected' : ''
                  }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={data.gender === 'female'}
                  onChange={handleChange}
                />

                <span className="gender_option_icon">
                  👩
                </span>

                <span className="gender_option_text">
                  Female
                </span>
              </label>

            </div>
          </div>

          {/* Buttons */}
          <div className="member_form_actions">

            <button
              type="button"
              className="member_cancel_button"
              onClick={() => navigate('/members')}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="member_submit_button"
            >
              {isUpdate ? 'Update Member' : 'Create Member'}
            </button>

          </div>

        </form>

      </section>
    </main>
  );
};

export default MemberCreateUpdate;
