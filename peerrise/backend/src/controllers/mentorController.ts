import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET /api/mentors
export const getMentors = async (req: Request, res: Response): Promise<void> => {
  try {
    const mentors = await prisma.mentorProfile.findMany({
      include: {
        user: { select: { firstName: true, lastName: true, avatarUrl: true, headline: true, bio: true } },
        mentorSkills: true,
      },
    });
    res.json(mentors);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching mentors', error });
  }
};

// POST /api/mentors/request/:mentorId
export const sendMatchRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { mentorId } = req.params;
    const { learnerId, message } = req.body;

    const existing = await prisma.matchRequest.findFirst({
      where: { learnerId, mentorId, status: { in: ['PENDING', 'ACCEPTED'] } },
    });

    if (existing) {
      res.status(400).json({ message: 'Active request already exists' });
      return;
    }

    const request = await prisma.matchRequest.create({
      data: {
        learnerId,
        mentorId,
        message,
      },
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: 'Error sending match request', error });
  }
};

// GET /api/mentors/my-requests
export const getMyRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const { learnerId } = req.query;
    
    const requests = await prisma.matchRequest.findMany({
      where: { learnerId: String(learnerId) },
      include: {
        mentor: { select: { firstName: true, lastName: true, headline: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching requests', error });
  }
};

// PATCH /api/mentors/request/:id
export const updateMatchRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body; // ACCEPTED or REJECTED

    const request = await prisma.matchRequest.update({
      where: { id },
      data: { status },
    });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Error updating request', error });
  }
};

// GET /api/mentors/my-mentees
export const getMyMentees = async (req: Request, res: Response): Promise<void> => {
  try {
    const { mentorId } = req.query;

    const mentees = await prisma.matchRequest.findMany({
      where: { 
        mentorId: String(mentorId),
        status: 'ACCEPTED'
      },
      include: {
        learner: { select: { firstName: true, lastName: true, email: true, headline: true } },
      },
    });
    res.json(mentees);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching mentees', error });
  }
};
