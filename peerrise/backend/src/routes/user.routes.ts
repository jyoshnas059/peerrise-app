import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware';
import { getUserProfile, updateUserProfile } from '../controllers/user.controller';

const router = Router();

// Get the current user's profile
router.get('/me', authenticateToken, getUserProfile);

// Update the current user's profile (Onboarding/Settings)
router.put('/me', authenticateToken, updateUserProfile);

export default router;
