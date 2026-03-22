import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Courses.css';

interface Progress {
  lessonId: string;
  completed: boolean;
}

interface Enrollment {
  id: string;
  course: {
    id: string;
    title: string;
    description: string;
    lessons: { id: string }[];
    instructor: { firstName: string; lastName: string };
  };
  progress: Progress[];
}

const MyCourses: React.FC = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const fetchMyCourses = async () => {
      try {
        const res = await api.get(`/courses/my-courses?learnerId=${user.id}`);
        setEnrollments(res.data);
      } catch (err) {
        console.error('Failed to fetch my courses', err);
      }
    };
    fetchMyCourses();
  }, [user]);

  const calculateProgress = (enrollment: Enrollment) => {
    const totalLessons = enrollment.course.lessons.length;
    if (totalLessons === 0) return 0;
    const completedLessons = enrollment.progress.filter(p => p.completed).length;
    return Math.round((completedLessons / totalLessons) * 100);
  };

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h1>My Courses</h1>
      </div>

      <div className="courses-grid">
        {enrollments.map(enrollment => {
          const progressPerc = calculateProgress(enrollment);
          return (
            <div key={enrollment.id} className="course-card">
              <h3 className="course-title">{enrollment.course.title}</h3>
              <p className="course-instructor">By {enrollment.course.instructor.firstName} {enrollment.course.instructor.lastName}</p>
              
              <div style={{ marginTop: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                  <span>Progress</span>
                  <span>{progressPerc}%</span>
                </div>
                <div className="progress-bar-container">
                  <div className="progress-bar-fill" style={{ width: `${progressPerc}%` }}></div>
                </div>
                <button 
                  className="view-btn" 
                  onClick={() => navigate(`/courses/${enrollment.course.id}`)}
                >
                  Continue Learning
                </button>
              </div>
            </div>
          );
        })}
        {enrollments.length === 0 && (
          <div>
            <p>You haven't enrolled in any courses yet.</p>
            <button className="enroll-btn" style={{ width: 'auto', marginTop: '1rem' }} onClick={() => navigate('/browse-courses')}>
              Discover Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
