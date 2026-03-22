import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET /api/courses
export const getAllCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const courses = await prisma.course.findMany({
      include: { instructor: { select: { firstName: true, lastName: true } } },
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error });
  }
};

// POST /api/courses (mentor/admin only)
export const createCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, instructorId, lessons } = req.body;
    // Note: Assuming auth middleware sets req.user, but using instructorId from body for simplicity if not set
    
    const course = await prisma.course.create({
      data: {
        title,
        description,
        instructorId,
        lessons: {
          create: lessons?.map((lesson: any, index: number) => ({
            title: lesson.title,
            content: lesson.content,
            videoUrl: lesson.videoUrl,
            duration: lesson.duration,
            order: lesson.order || index + 1,
          })) || [],
        },
      },
      include: { lessons: true },
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: 'Error creating course', error });
  }
};

// POST /api/courses/:id/enroll
export const enrollCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id: courseId } = req.params;
    const { learnerId } = req.body;

    // Check if already enrolled
    const existing = await prisma.enrollment.findUnique({
      where: { learnerId_courseId: { learnerId, courseId } },
    });
    if (existing) {
      res.status(400).json({ message: 'Already enrolled' });
      return;
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        learnerId,
        courseId,
      },
    });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Error enrolling in course', error });
  }
};

// GET /api/courses/my-courses
export const getMyCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const { learnerId } = req.query;
    
    const enrollments = await prisma.enrollment.findMany({
      where: { learnerId: String(learnerId) },
      include: {
        course: {
          include: {
            lessons: true,
            instructor: { select: { firstName: true, lastName: true } },
          },
        },
        progress: true,
      },
    });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching my courses', error });
  }
};

// PATCH /api/courses/:id/progress
export const updateProgress = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id: enrollmentId } = req.params;
    const { lessonId, completed } = req.body;

    const progress = await prisma.progress.upsert({
      where: { enrollmentId_lessonId: { enrollmentId, lessonId } },
      update: {
        completed,
        completedAt: completed ? new Date() : null,
      },
      create: {
        enrollmentId,
        lessonId,
        completed,
        completedAt: completed ? new Date() : null,
      },
    });
    
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Error updating progress', error });
  }
};

// GET /api/courses/:id - Get Single Course
export const getCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const course = await prisma.course.findUnique({
      where: { id },
      include: { 
        instructor: { select: { firstName: true, lastName: true, headline: true } },
        lessons: { orderBy: { order: 'asc' } }
      },
    });
    
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching course', error });
  }
};
