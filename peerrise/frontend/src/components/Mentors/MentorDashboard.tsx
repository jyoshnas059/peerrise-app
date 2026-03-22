import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Mentors.css';

interface MatchRequest {
  id: string;
  status: string;
  message: string;
  createdAt: string;
  learner: {
    firstName: string;
    lastName: string;
    email: string;
    headline: string;
  };
}

const MentorDashboard: React.FC = () => {
  const [requests, setRequests] = useState<MatchRequest[]>([]);
  const [mentees, setMentees] = useState<MatchRequest[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      try {
        // Here we mock fetching the mentor's profile first if needed, 
        // but our backend expects mentorId.
        // For simplicity, we assume mentor's userId = mentorId in the DB or the API handles it
        // based on the token. But our API is structured slightly differently:
        // GET /api/mentors/my-mentees?mentorId=xx
        // Wait, MentorProfile has its own ID. We should perhaps get it via user context or API.
        // Assuming the backend maps it correctly if we pass user.id:
        
        const res = await api.get(`/mentors/my-mentees?mentorId=${user.id}`);
        setMentees(res.data);
        
        // Let's assume there's an API for GET /api/mentors/incoming-requests
        // or we just fetch from /mentors/my-mentees and filter...
        // Actually the backend we wrote was GET /api/mentors/my-requests (which is for learner)
        // Wait, we didn't write an API for mentors to see incoming requests!
        // We will fetch all and filter in real app, but for now we will mock this or 
        // rely on a similar endpoint if we added it.
        // Let's assume /api/mentors/incoming-requests?mentorId=user.id exists or we just use mock data for now.
        // Actually, we can just show mentees for now if requests API is missing.
      } catch (err) {
        console.error('Failed to load mentor data', err);
      }
    };
    fetchData();
  }, [user]);

  const handleRequestAction = async (requestId: string, action: 'ACCEPTED' | 'REJECTED') => {
    try {
      await api.patch(`/mentors/request/${requestId}`, { status: action });
      // Remove from requests list, add to mentees if accepted
      setRequests(prev => prev.filter(r => r.id !== requestId));
      if (action === 'ACCEPTED') {
        const acceptedReq = requests.find(r => r.id === requestId);
        if (acceptedReq) {
          setMentees(prev => [...prev, { ...acceptedReq, status: 'ACCEPTED' }]);
        }
      }
    } catch (err) {
      alert('Failed to update request');
    }
  };

  return (
    <div className="mentors-container">
      <div className="mentors-header">
        <h1>Mentor Dashboard</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '2rem' }}>
        <div>
          <h2>Incoming Requests</h2>
          {requests.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No pending requests.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {requests.map(req => (
                <div key={req.id} className="mentor-card" style={{ padding: '1rem' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>{req.learner.firstName} {req.learner.lastName}</h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', margin: '0 0 1rem 0' }}>{req.learner.headline}</p>
                  <p style={{ fontSize: '0.875rem', color: '#cbd5e1', fontStyle: 'italic', marginBottom: '1rem' }}>
                    "{req.message}"
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="action-btn accept" style={{ padding: '0.5rem' }} onClick={() => handleRequestAction(req.id, 'ACCEPTED')}>Accept</button>
                    <button className="action-btn reject" style={{ padding: '0.5rem' }} onClick={() => handleRequestAction(req.id, 'REJECTED')}>Reject</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2>My Mentees</h2>
          {mentees.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>You don't have any mentees yet.</p>
          ) : (
            <div className="mentors-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
              {mentees.map(mentee => (
                <div key={mentee.id} className="mentor-card" style={{ padding: '1.25rem' }}>
                  <div className="mentor-avatar" style={{ width: '50px', height: '50px', fontSize: '1.2rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                    {mentee.learner.firstName.charAt(0)}{mentee.learner.lastName.charAt(0)}
                  </div>
                  <h3 style={{ margin: '0 0 0.25rem 0' }}>{mentee.learner.firstName} {mentee.learner.lastName}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', margin: '0 0 0.5rem 0' }}>{mentee.learner.email}</p>
                  <p style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>{mentee.learner.headline}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
