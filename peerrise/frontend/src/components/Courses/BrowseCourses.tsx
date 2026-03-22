import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import './Courses.css';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: {
    firstName: string;
    lastName: string;
  };
}

const BrowseCourses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        setCourses(res.data);
      } catch (err) {
        console.error('Failed to fetch courses', err);
      }
    };
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId: string) => {
    if (!user) {
      alert('Please log in first.');
      return;
    }
    try {
      await api.post(`/courses/${courseId}/enroll`, { learnerId: user.id });
      navigate('/my-courses');
    } catch (err: any) {
      if (err.response?.status === 400) {
        alert('You are already enrolled in this course.');
        navigate('/my-courses');
      } else {
        alert('Failed to enroll.');
      }
    }
  };

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h1>Browse Courses</h1>
        <input 
          type="text" 
          className="search-bar" 
          placeholder="Search courses..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="courses-grid">
        {filteredCourses.map(course => (
          <div key={course.id} className="course-card">
            <h3 className="course-title">{course.title}</h3>
            <p className="course-instructor">By {course.instructor.firstName} {course.instructor.lastName}</p>
            <p className="course-desc">
              {course.description.length > 100 
                ? course.description.substring(0, 100) + '...' 
                : course.description}
            </p>
            <button className="enroll-btn" onClick={() => handleEnroll(course.id)}>
              Enroll Now
            </button>
          </div>
        ))}
        {filteredCourses.length === 0 && <p>No courses found.</p>}
      </div>
    </div>
  );
};

export default BrowseCourses;
