import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Mentors.css';

interface Mentor {
  id: string;
  rating: number;
  availability: string;
  yearsOfExperience: number;
  user: {
    firstName: string;
    lastName: string;
    headline: string;
    avatarUrl: string;
  };
  mentorSkills: { id: string; name: string }[];
}

const FindMentor: React.FC = () => {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await api.get('/mentors');
        setMentors(res.data);
      } catch (err) {
        console.error('Failed to load mentors', err);
      }
    };
    fetchMentors();
  }, []);

  const handleRequest = async (mentorId: string) => {
    if (!user) {
      alert('Please log in first.');
      return;
    }
    const message = prompt('Add a short message for the mentor:');
    if (message === null) return;

    try {
      await api.post(`/mentors/request/${mentorId}`, { learnerId: user.id, message });
      alert('Match request sent successfully!');
    } catch (err: any) {
      if (err.response?.status === 400) {
        alert('You already have an active request with this mentor.');
      } else {
        alert('Failed to send request.');
      }
    }
  };

  return (
    <div className="mentors-container">
      <div className="mentors-header">
        <h1>Find a Mentor</h1>
      </div>

      <div className="mentors-grid">
        {mentors.map(mentor => (
          <div key={mentor.id} className="mentor-card">
            <div className="mentor-info">
              <div className="mentor-avatar">
                {mentor.user.firstName.charAt(0)}{mentor.user.lastName.charAt(0)}
              </div>
              <div>
                <h3 className="mentor-name">{mentor.user.firstName} {mentor.user.lastName}</h3>
                <p className="mentor-headline">{mentor.user.headline || 'PeerRise Mentor'}</p>
              </div>
            </div>

            <div className="tags">
              {mentor.mentorSkills.map(skill => (
                <span key={skill.id} className="tag">{skill.name}</span>
              ))}
              {mentor.mentorSkills.length === 0 && <span className="tag" style={{background: 'rgba(255,255,255,0.1)', color: '#94a3b8'}}>General</span>}
            </div>

            <div className="mentor-stats">
              <div className="stat-item">
                <span className="stat-value">{mentor.rating.toFixed(1)} ★</span>
                <span className="stat-label">Rating</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{mentor.yearsOfExperience}</span>
                <span className="stat-label">Years Exp</span>
              </div>
            </div>

            <p style={{ fontSize: '0.875rem', color: '#cbd5e1', marginBottom: '1.5rem' }}>
              <strong>Availability:</strong> {mentor.availability || 'Flexible'}
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
              <button className="action-btn secondary" onClick={() => navigate(`/mentor/${mentor.id}`)}>
                Profile
              </button>
              <button className="action-btn" onClick={() => handleRequest(mentor.user.id)}>
                Request Match
              </button>
            </div>
          </div>
        ))}
        {mentors.length === 0 && <p>No mentors found.</p>}
      </div>
    </div>
  );
};

export default FindMentor;
