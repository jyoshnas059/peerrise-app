import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import courseRoutes from './routes/courseRoutes';
import mentorRoutes from './routes/mentorRoutes';
import chatRoutes from './routes/chatRoutes';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 8000;

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('PeerRise API is running');
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/mentors', mentorRoutes);
app.use('/api/chat', chatRoutes);

app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
