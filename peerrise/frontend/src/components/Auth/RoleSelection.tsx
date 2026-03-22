import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import './RoleSelection.css';

const RoleSelection: React.FC = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [loadingRole, setLoadingRole] = useState<string | null>(null);

  const handleRoleSelection = async (role: 'LEARNER' | 'MENTOR') => {
    setLoadingRole(role);
    try {
      // Intentionally modifying user profile role
      const response = await api.put('/users/me', { role });
      
      // Update local context
      const token = localStorage.getItem('token');
      if (token) {
        login(token, response.data.user);
      }
      
      // Navigate to the appropriate dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to update role', error);
      // Fallback just in case
      navigate('/dashboard');
    } finally {
      setLoadingRole(null);
    }
  };

  return (
    <div className="role-selection-container">
      <div className="role-selection-header">
        <h1>Who are you?</h1>
        <p>Tell us how you want to use PeerRise to customize your experience.</p>
      </div>

      <div className="role-cards-wrapper">
        {/* Learner Card */}
        <div 
          className="role-card" 
          onClick={() => handleRoleSelection('LEARNER')}
        >
          {loadingRole === 'LEARNER' && (
            <div className="loading-overlay">
              <div className="spinner"></div>
              <span>Setting up...</span>
            </div>
          )}
          <div className="role-icon">🎓</div>
          <h2 className="role-title">I'm a Learner</h2>
          <p className="role-desc">
            I want to learn new skills, enroll in amazing courses, and find expert mentors to guide my journey.
          </p>
        </div>

        {/* Mentor Card */}
        <div 
          className="role-card" 
          onClick={() => handleRoleSelection('MENTOR')}
        >
          {loadingRole === 'MENTOR' && (
            <div className="loading-overlay">
              <div className="spinner"></div>
              <span>Setting up...</span>
            </div>
          )}
          <div className="role-icon">🧑‍🏫</div>
          <h2 className="role-title">I'm a Mentor</h2>
          <p className="role-desc">
            I want to teach, create comprehensive courses, and guide fellow peers towards success.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
