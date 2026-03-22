import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Clean up existing data securely
  await prisma.progress.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.course.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.matchRequest.deleteMany();
  await prisma.mentorProfile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Create Mentors/Instructors
  const mentorsData = [
    {
      firstName: 'Alice', lastName: 'Johnson', email: 'alice@peerrise.com',
      headline: 'Senior Full Stack Engineer @ Google', role: 'MENTOR', skills: ['React', 'Node.js', 'System Design'],
      rating: 4.9, years: 8, about: 'I love teaching scalable web development.',
    },
    {
      firstName: 'Bob', lastName: 'Smith', email: 'bob@peerrise.com',
      headline: 'Data Scientist @ OpenAI', role: 'MENTOR', skills: ['Python', 'Machine Learning', 'AI'],
      rating: 4.8, years: 6, about: 'Helping you navigate the AI revolution.',
    },
    {
      firstName: 'Carol', lastName: 'Davis', email: 'carol@peerrise.com',
      headline: 'UI/UX Lead @ Apple', role: 'MENTOR', skills: ['Figma', 'User Research', 'CSS'],
      rating: 4.95, years: 10, about: 'Design is not just what it looks like, it’s how it works.',
    }
  ];

  const mentors = [];
  for (const minfo of mentorsData) {
    const user = await prisma.user.create({
      data: {
        email: minfo.email,
        password: passwordHash,
        firstName: minfo.firstName,
        lastName: minfo.lastName,
        role: minfo.role,
        headline: minfo.headline,
      }
    });

    const profile = await prisma.mentorProfile.create({
      data: {
        userId: user.id,
        rating: minfo.rating,
        yearsOfExperience: minfo.years,
        about: minfo.about,
        mentorSkills: {
          create: minfo.skills.map(s => ({ name: s }))
        }
      }
    });
    mentors.push(user);
  }

  // 2. Create Courses
  const coursesData = [
    {
      title: 'Advanced React Patterns', description: 'Master contextual state management, higher order components, and hooks.', instructor: mentors[0],
      lessons: [{ title: 'Context API deep dive', order: 1, duration: 25 }, { title: 'Custom Hooks', order: 2, duration: 30 }]
    },
    {
      title: 'Modern Node.js Architecture', description: 'Build scalable microservices with Express and Prisma.', instructor: mentors[0],
      lessons: [{ title: 'REST vs GraphQL', order: 1, duration: 20 }, { title: 'Deploying with Docker', order: 2, duration: 45 }]
    },
    {
      title: 'Intro to Machine Learning', description: 'Learn the foundational math and Python libraries for ML.', instructor: mentors[1],
      lessons: [{ title: 'Linear Regression', order: 1, duration: 40 }, { title: 'Neural Networks Basics', order: 2, duration: 55 }]
    },
    {
      title: 'Mastering Figma UI/UX', description: 'Design systems, auto-layout, and advanced prototyping.', instructor: mentors[2],
      lessons: [{ title: 'Auto-layout Secrets', order: 1, duration: 25 }, { title: 'Interactive Components', order: 2, duration: 30 }]
    },
    {
      title: 'System Design Interviews', description: 'How to ace your next FAANG architecture interview.', instructor: mentors[0],
      lessons: [{ title: 'CAP Theorem', order: 1, duration: 15 }, { title: 'Designing Twitter', order: 2, duration: 50 }]
    }
  ];

  for (const cinfo of coursesData) {
    await prisma.course.create({
      data: {
        title: cinfo.title,
        description: cinfo.description,
        instructorId: cinfo.instructor.id,
        lessons: {
          create: cinfo.lessons
        }
      }
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
