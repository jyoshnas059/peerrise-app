import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  DoughnutController,
  ArcElement
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import './Dashboard.css';

// Register ChartJS plugins
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement,
  Title, Tooltip, Legend, DoughnutController, ArcElement
);

// Chart thematic options
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#cbd5e1' } } },
  scales: {
    y: { display: false },
    x: { display: false }
  }
};

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>PeerRise</h2>
          <span className="role-badge">{user.role}</span>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">Overview</a>
          
          {user.role === 'LEARNER' && (
            <>
              <a href="#" className="nav-item">My Courses</a>
              <a href="#" className="nav-item">Find a Mentor</a>
              <a href="#" className="nav-item">Assessments</a>
            </>
          )}

          {user.role === 'MENTOR' && (
            <>
              <a href="#" className="nav-item">My Classes</a>
              <a href="#" className="nav-item">Student Progress</a>
              <a href="#" className="nav-item">Schedule</a>
            </>
          )}

          {user.role === 'ADMIN' && (
            <>
              <a href="#" className="nav-item">User Management</a>
              <a href="#" className="nav-item">Platform Analytics</a>
              <a href="#" className="nav-item">Content Approval</a>
            </>
          )}

          <a href="#" className="nav-item">Messages</a>
          <a href="#" className="nav-item">Settings</a>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-button" onClick={logout}>Sign Out</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Welcome back, {user.firstName}!</h1>
          <div className="user-profile">
            <div className="avatar">
              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
            </div>
          </div>
        </header>

        <section className="dashboard-widgets">
          {user.role === 'LEARNER' ? (
             <LearnerWidgets />
          ) : user.role === 'MENTOR' ? (
             <MentorWidgets />
          ) : (
             <AdminWidgets />
          )}
        </section>
      </main>
    </div>
  );
};

const LearnerWidgets = () => {
  const progressData = {
    labels: ['Completed', 'Remaining'],
    datasets: [{
      data: [68, 32],
      backgroundColor: ['#6366f1', '#334155'],
      borderWidth: 0,
    }]
  };

  const activityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Hours Spent',
      data: [1, 2, 1.5, 3, 2, 0, 4],
      borderColor: '#a855f7',
      tension: 0.4,
    }]
  };

  return (
    <div className="widgets-grid">
      <div className="widget-card">
        <h3>Learning Progress</h3>
        <div style={{ height: '140px', marginTop: '1rem' }}>
          <Doughnut data={progressData} options={{...chartOptions, cutout: '75%'}} />
        </div>
        <div className="stat" style={{textAlign: 'center', marginTop: '-100px', fontSize: '2rem'}}>68%</div>
      </div>
      <div className="widget-card">
        <h3>Weekly Activity</h3>
        <div style={{ height: '180px' }}>
          <Line data={activityData} options={chartOptions} />
        </div>
      </div>
      <div className="widget-card">
        <h3>Upcoming Sessions</h3>
        <div className="stat">2</div>
        <p>Mentorship sessions this week</p>
      </div>
    </div>
  );
};

const MentorWidgets = () => {
  const studentData = {
    labels: ['React Basics', 'Node.js API', 'System Design'],
    datasets: [{
      label: 'Enrolled Students',
      data: [14, 8, 5],
      backgroundColor: '#818cf8',
      borderRadius: 4,
    }]
  };

  return (
    <div className="widgets-grid">
      <div className="widget-card" style={{ gridColumn: 'span 2' }}>
        <h3>Class Enrollments</h3>
        <div style={{ height: '180px' }}>
          <Bar data={studentData} options={{
             ...chartOptions, 
             scales: { x: { display: true, ticks: {color: '#94a3b8'} } }
          }} />
        </div>
      </div>
      <div className="widget-card">
        <h3>Pending Reviews</h3>
        <div className="stat">5</div>
        <p>Assignments need grading</p>
      </div>
      <div className="widget-card">
        <h3>Next Class</h3>
        <div className="stat" style={{fontSize: '2rem'}}>Tomorrow</div>
        <p>React Advanced Patterns - 10:00 AM</p>
      </div>
    </div>
  );
};

const AdminWidgets = () => (
  <div className="widgets-grid">
    <div className="widget-card">
      <h3>Total Users</h3>
      <div className="stat">1,204</div>
      <p>+12% from last month</p>
    </div>
    <div className="widget-card">
      <h3>Active Sessions</h3>
      <div className="stat">42</div>
      <p>Currently ongoing</p>
    </div>
    <div className="widget-card">
      <h3>Platform Health</h3>
      <div className="stat">99.9%</div>
      <p>Uptime this week</p>
    </div>
  </div>
);

export default Dashboard;
