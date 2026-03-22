import express from 'express';
import { 
  getAllCourses, 
  createCourse, 
  enrollCourse, 
  getMyCourses, 
  updateProgress,
  getCourse
} from '../controllers/courseController';

const router = express.Router();

router.get('/', getAllCourses);
router.post('/', createCourse);
router.get('/my-courses', getMyCourses);
router.post('/:id/enroll', enrollCourse);
router.patch('/:id/progress', updateProgress);
router.get('/:id', getCourse);

export default router;
