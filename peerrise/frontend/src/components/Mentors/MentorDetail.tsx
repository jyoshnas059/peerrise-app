import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Mentors.css';

interface MentorDetailData {
  id: string;
  rating: number;
  availability: string;
  yearsOfExperience: number;
  about: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    headline: string;
    bio: string;
  };
  mentorSkills: { id: string; name: string }[];
}

const MentorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [mentor, setMentor] = useState<MentorDetailData | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMentor = async () => {
      try {
        // Find specific mentor from the list
        const res = await api.get('/mentors');
        const found = res.data.find((m: any) => m.id === id);
        if (found) {
          setMentor(found);
        }
      } catch (err) {
        console.error('Failed to load mentor details', err);
      }
    };
    fetchMentor();
  }, [id]);

  const handleRequest = async () => {
    if (!user) return;
    const message = prompt('Add a short message to the mentor:');
    if (message === null) return;
    
    try {
      await api.post(`/mentors/request/${mentor?.user.id}`, { learnerId: user.id, message });
      alert('Match request sent successfully!');
    } catch (err: any) {
      if (err.response?.status === 400) {
        alert('You already have an active request with this mentor.');
      } else {
        alert('Failed to send request.');
      }
    }
  };

  if (!mentor) return <div className="mentors-container">Loading mentor...</div>;

  return (
    <div className="mentors-container">
      <button 
        onClick={() => navigate('/find-mentor')} 
        style={{ background: 'transparent', border: 'none', color: '#60a5fa', cursor: 'pointer', marginBottom: '1rem' }}
      >
        ← Back to Mentors
      </button>

      <div className="mentor-card" style={{ maxWidth: '800px', margin: '0 auto', alignItems: 'center', textAlign: 'center' }}>
        <div className="mentor-avatar" style={{ width: '100px', height: '100px', fontSize: '2.5rem', marginBottom: '1rem' }}>
          {mentor.user.firstName.charAt(0)}{mentor.user.lastName.charAt(0)}
        </div>
        
        <h2>{mentor.user.firstName} {mentor.user.lastName}</h2>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>{mentor.user.headline || 'PeerRise Mentor'}</p>

        <div className="tags" style={{ justifyContent: 'center', margin: '1rem 0' }}>
          {mentor.mentorSkills.map(skill => (
            <span key={skill.id} className="tag">{skill.name}</span>
          ))}
        </div>

        <div className="mentor-stats" style={{ width: '100%', maxWidth: '400px', margin: '2rem 0' }}>
          <div className="stat-item">
            <span className="stat-value">{mentor.rating.toFixed(1)} ★</span>
            <span className="stat-label">Rating</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{mentor.yearsOfExperience}</span>
            <span className="stat-label">Years Exp</span>
          </div>
        </div>

        <div style={{ textAlign: 'left', width: '100%', marginBottom: '2rem' }}>
          <h3>About</h3>
          <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{mentor.about || mentor.user.bio || 'No bio provided.'}</p>
          
          <h3 style={{ marginTop: '1.5rem' }}>Availability</h3>
          <p style={{ color: '#cbd5e1' }}>{mentor.availability || 'Flexible'}</p>
        </div>

        <button className="action-btn" style={{ maxWidth: '300px' }} onClick={handleRequest}>
          Request Match
        </button>
      </div>
    </div>
  );
};

export default MentorDetail;
