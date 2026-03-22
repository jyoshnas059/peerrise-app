// Simple app state management using localStorage
export type UserRole = 'mentor' | 'learner' | 'unknown';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  quizScore?: number;
  enrolledCourses: string[];
  assignedMentor?: string;
  assignedStudents?: string[];
  year?: string;
  branch?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Course {
  id: string;
  name: string;
  subject: string;
  description: string;
  year: string;
  topics: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
}

export interface Feedback {
  id: string;
  from: string;
  to: string;
  courseId: string;
  rating: number;
  comment: string;
  date: string;
}

const STORAGE_KEY = 'peer_learning_hub';

export function getUser(): UserProfile | null {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : null;
}

export function saveUser(user: UserProfile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(STORAGE_KEY);
}

// B.Tech Engineering Courses
export const courses: Course[] = [
  { id: 'cs101', name: 'Data Structures & Algorithms', subject: 'Computer Science', description: 'Learn fundamental data structures like arrays, linked lists, trees, and graphs along with key algorithms.', year: '2nd Year', topics: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Sorting', 'Searching'], difficulty: 'intermediate', icon: '💻' },
  { id: 'cs102', name: 'Database Management Systems', subject: 'Computer Science', description: 'Understand relational databases, SQL, normalization, and transaction management.', year: '2nd Year', topics: ['SQL', 'Normalization', 'ER Diagrams', 'Transactions', 'Indexing'], difficulty: 'intermediate', icon: '🗄️' },
  { id: 'cs103', name: 'Operating Systems', subject: 'Computer Science', description: 'Study process management, memory management, file systems, and CPU scheduling.', year: '3rd Year', topics: ['Process Management', 'Memory Management', 'File Systems', 'CPU Scheduling', 'Deadlocks'], difficulty: 'advanced', icon: '⚙️' },
  { id: 'cs104', name: 'Computer Networks', subject: 'Computer Science', description: 'Learn networking fundamentals, TCP/IP, routing, and network security basics.', year: '3rd Year', topics: ['OSI Model', 'TCP/IP', 'Routing', 'DNS', 'Network Security'], difficulty: 'intermediate', icon: '🌐' },
  { id: 'ec101', name: 'Digital Electronics', subject: 'Electronics', description: 'Study logic gates, combinational circuits, sequential circuits, and digital system design.', year: '2nd Year', topics: ['Logic Gates', 'Flip-Flops', 'Counters', 'Multiplexers', 'Memory'], difficulty: 'intermediate', icon: '🔌' },
  { id: 'ec102', name: 'Signals & Systems', subject: 'Electronics', description: 'Understand continuous and discrete signals, Fourier transforms, and system analysis.', year: '3rd Year', topics: ['Fourier Transform', 'Laplace Transform', 'Z-Transform', 'Convolution', 'Filters'], difficulty: 'advanced', icon: '📡' },
  { id: 'me101', name: 'Engineering Mechanics', subject: 'Mechanical', description: 'Learn statics, dynamics, forces, moments, and equilibrium of rigid bodies.', year: '1st Year', topics: ['Statics', 'Dynamics', 'Forces', 'Moments', 'Friction'], difficulty: 'beginner', icon: '🔧' },
  { id: 'me102', name: 'Thermodynamics', subject: 'Mechanical', description: 'Study laws of thermodynamics, heat engines, entropy, and energy conversion.', year: '2nd Year', topics: ['Laws of Thermodynamics', 'Heat Engines', 'Entropy', 'Carnot Cycle', 'Gas Laws'], difficulty: 'intermediate', icon: '🌡️' },
  { id: 'ee101', name: 'Circuit Theory', subject: 'Electrical', description: 'Understand circuit analysis, Kirchhoff\'s laws, network theorems, and AC circuits.', year: '1st Year', topics: ['KVL/KCL', 'Network Theorems', 'AC Circuits', 'Resonance', 'Power Factor'], difficulty: 'beginner', icon: '⚡' },
  { id: 'ma101', name: 'Engineering Mathematics', subject: 'Mathematics', description: 'Cover calculus, linear algebra, differential equations, and probability.', year: '1st Year', topics: ['Calculus', 'Linear Algebra', 'Differential Equations', 'Probability', 'Statistics'], difficulty: 'beginner', icon: '📐' },
  { id: 'ce101', name: 'Strength of Materials', subject: 'Civil', description: 'Study stress, strain, bending moments, shear forces, and material properties.', year: '2nd Year', topics: ['Stress & Strain', 'Bending Moments', 'Shear Force', 'Deflection', 'Columns'], difficulty: 'intermediate', icon: '🏗️' },
  { id: 'cs105', name: 'Object Oriented Programming', subject: 'Computer Science', description: 'Master OOP concepts using Java/C++ including inheritance, polymorphism, and design patterns.', year: '1st Year', topics: ['Classes & Objects', 'Inheritance', 'Polymorphism', 'Abstraction', 'Encapsulation'], difficulty: 'beginner', icon: '🧩' },
];

// Quiz questions for B.Tech subjects
export const quizQuestions: QuizQuestion[] = [
  { id: 'q1', question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'easy' },
  { id: 'q2', question: 'Which data structure uses FIFO principle?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'easy' },
  { id: 'q3', question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Logic', 'Sequential Query Language'], correctAnswer: 0, subject: 'Computer Science', difficulty: 'easy' },
  { id: 'q4', question: 'Which normal form eliminates partial dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'medium' },
  { id: 'q5', question: 'What is Newton\'s second law of motion?', options: ['F = ma', 'F = mv', 'F = m/a', 'F = m²a'], correctAnswer: 0, subject: 'Mechanical', difficulty: 'easy' },
  { id: 'q6', question: 'Kirchhoff\'s Current Law is based on conservation of?', options: ['Energy', 'Charge', 'Mass', 'Momentum'], correctAnswer: 1, subject: 'Electrical', difficulty: 'easy' },
  { id: 'q7', question: 'What is the derivative of sin(x)?', options: ['-cos(x)', 'cos(x)', 'tan(x)', '-sin(x)'], correctAnswer: 1, subject: 'Mathematics', difficulty: 'easy' },
  { id: 'q8', question: 'Which scheduling algorithm has convoy effect?', options: ['SJF', 'FCFS', 'Round Robin', 'Priority'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'medium' },
  { id: 'q9', question: 'The Boolean expression A + A\'B equals?', options: ['A', 'A + B', 'B', 'A\'B'], correctAnswer: 1, subject: 'Electronics', difficulty: 'medium' },
  { id: 'q10', question: 'In thermodynamics, entropy of an isolated system always?', options: ['Decreases', 'Remains constant', 'Increases or remains same', 'Becomes zero'], correctAnswer: 2, subject: 'Mechanical', difficulty: 'medium' },
  { id: 'q11', question: 'Which layer of OSI model handles routing?', options: ['Data Link', 'Network', 'Transport', 'Session'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'medium' },
  { id: 'q12', question: 'Young\'s modulus is the ratio of?', options: ['Stress to strain', 'Strain to stress', 'Force to area', 'Load to length'], correctAnswer: 0, subject: 'Civil', difficulty: 'easy' },
  { id: 'q13', question: 'What is the space complexity of merge sort?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, subject: 'Computer Science', difficulty: 'hard' },
  { id: 'q14', question: 'Which OOP principle allows a class to inherit from multiple classes?', options: ['Polymorphism', 'Multiple Inheritance', 'Encapsulation', 'Abstraction'], correctAnswer: 1, subject: 'Computer Science', difficulty: 'medium' },
  { id: 'q15', question: 'The Laplace transform of e^(at) is?', options: ['1/(s-a)', '1/(s+a)', 's/(s-a)', 'a/(s+a)'], correctAnswer: 0, subject: 'Electronics', difficulty: 'hard' },
];

// Mock mentors
export const mockMentors = [
  { name: 'Aditi Sharma', expertise: ['Computer Science', 'Mathematics'], rating: 4.8, students: 5, avatar: '👩‍💻' },
  { name: 'Rahul Verma', expertise: ['Mechanical', 'Mathematics'], rating: 4.6, students: 3, avatar: '👨‍🔬' },
  { name: 'Priya Patel', expertise: ['Electronics', 'Computer Science'], rating: 4.9, students: 4, avatar: '👩‍🏫' },
  { name: 'Arjun Reddy', expertise: ['Civil', 'Mechanical'], rating: 4.5, students: 6, avatar: '👨‍🎓' },
  { name: 'Sneha Gupta', expertise: ['Electrical', 'Electronics'], rating: 4.7, students: 4, avatar: '👩‍🔧' },
];
