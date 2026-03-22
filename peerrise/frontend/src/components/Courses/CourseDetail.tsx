import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Courses.css';

interface Lesson {
  id: string;
  title: string;
  duration: number;
  order: number;
}

interface CourseDetailData {
  id: string;
  title: string;
  description: string;
  instructor: {
    firstName: string;
    lastName: string;
    headline: string;
  };
  lessons: Lesson[];
}

interface ProgressItem {
  lessonId: string;
  completed: boolean;
}

interface EnrollmentData {
  id: string;
  progress: ProgressItem[];
}

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<CourseDetailData | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentData | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const [courseRes, enrollRes] = await Promise.all([
          api.get(`/courses/${id}`),
          api.get(`/courses/my-courses?learnerId=${user?.id}`)
        ]);
        
        setCourse(courseRes.data);
        const currentEnrollment = enrollRes.data.find((e: any) => e.course.id === id);
        if (currentEnrollment) {
          setEnrollment({
            id: currentEnrollment.id,
            progress: currentEnrollment.progress || []
          });
        }
      } catch (err) {
        console.error('Failed to load course details', err);
      }
    };

    if (user && id) {
      fetchCourseData();
    }
  }, [id, user]);

  const toggleLessonStatus = async (lessonId: string, currentStatus: boolean) => {
    if (!enrollment) return;
    
    try {
      await api.patch(`/courses/${enrollment.id}/progress`, {
        lessonId,
        completed: !currentStatus
      });
      
      // Update local state
      setEnrollment(prev => {
        if (!prev) return prev;
        const progressList = [...prev.progress];
        const index = progressList.findIndex(p => p.lessonId === lessonId);
        
        if (index >= 0) {
          progressList[index].completed = !currentStatus;
        } else {
          progressList.push({ lessonId, completed: !currentStatus });
        }
        
        return { ...prev, progress: progressList };
      });
    } catch (err) {
      console.error('Failed to update progress', err);
    }
  };

  if (!course) return <div className="courses-container">Loading course details...</div>;

  return (
    <div className="courses-container">
      <button 
        onClick={() => navigate(enrollment ? '/my-courses' : '/browse-courses')} 
        style={{ background: 'transparent', border: 'none', color: '#a78bfa', cursor: 'pointer', marginBottom: '1rem' }}
      >
        ← Back
      </button>

      <div className="course-detail-container">
        <h1 style={{ margin: '0 0 1rem 0', fontSize: '2.5rem' }}>{course.title}</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Instructor: {course.instructor.firstName} {course.instructor.lastName} 
          {course.instructor.headline && ` - ${course.instructor.headline}`}
        </p>

        <div style={{ marginBottom: '3rem' }}>
          <h3>About this course</h3>
          <p style={{ lineHeight: '1.6', color: '#cbd5e1' }}>{course.description}</p>
        </div>

        <div>
          <h3>Course Content ({course.lessons.length} lessons)</h3>
          {!enrollment && (
            <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', marginBottom: '1rem', color: '#fca5a5' }}>
              Preview mode. You must enroll to track progress.
            </div>
          )}
          
          <ul className="lesson-list">
            {course.lessons.map(lesson => {
              const isCompleted = enrollment?.progress.some(p => p.lessonId === lesson.id && p.completed) || false;
              
              return (
                <li key={lesson.id} className="lesson-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      width: '30px', height: '30px', borderRadius: '50%', 
                      background: isCompleted ? '#10b981' : 'rgba(255, 255, 255, 0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: isCompleted ? 'white' : '#94a3b8',
                      fontWeight: 'bold', fontSize: '14px'
                    }}>
                      {isCompleted ? '✓' : lesson.order}
                    </div>
                    <div>
                      <h4 style={{ margin: '0 0 0.25rem 0' }}>{lesson.title}</h4>
                      {lesson.duration && <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{lesson.duration} mins</span>}
                    </div>
                  </div>
                  
                  {enrollment && (
                    <button 
                      onClick={() => toggleLessonStatus(lesson.id, isCompleted)}
                      style={{
                        background: isCompleted ? 'transparent' : 'rgba(255, 255, 255, 0.1)',
                        border: isCompleted ? '1px solid #10b981' : 'none',
                        color: isCompleted ? '#10b981' : 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {isCompleted ? 'Mark as Unread' : 'Mark as Complete'}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
