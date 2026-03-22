import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/auth.controller';

const router = Router();

// Endpoint for new user registration
router.post('/register', registerUser);

// Endpoint for user login
router.post('/login', loginUser);

export default router;
