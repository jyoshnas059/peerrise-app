import express from 'express';
import { 
  getMentors, 
  sendMatchRequest, 
  getMyRequests, 
  updateMatchRequest, 
  getMyMentees 
} from '../controllers/mentorController';

const router = express.Router();

router.get('/', getMentors);
router.post('/request/:mentorId', sendMatchRequest);
router.get('/my-requests', getMyRequests);
router.patch('/request/:id', updateMatchRequest);
router.get('/my-mentees', getMyMentees);

export default router;
