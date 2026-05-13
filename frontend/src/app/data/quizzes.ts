export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  topicId: string;
  subjectId: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // in minutes
  passingScore: number; // percentage
  questions: QuizQuestion[];
}

export const quizzes: Quiz[] = [
  {
    id: 'newtons-laws-quiz',
    topicId: 'newtons-laws',
    subjectId: 'physics',
    title: "Newton's Laws Test",
    description: 'Test your understanding of the three laws of motion',
    difficulty: 'medium',
    timeLimit: 10,
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: "What is Newton's First Law also known as?",
        options: [
          'Law of Acceleration',
          'Law of Inertia',
          'Law of Action-Reaction',
          'Law of Gravity',
        ],
        correctAnswer: 1,
        explanation:
          "Newton's First Law is also called the Law of Inertia. It states that an object at rest stays at rest and an object in motion stays in motion unless acted upon by an external force.",
        points: 10,
      },
      {
        id: 'q2',
        question: 'According to F = ma, if force doubles and mass stays the same, what happens to acceleration?',
        options: [
          'Acceleration stays the same',
          'Acceleration doubles',
          'Acceleration halves',
          'Acceleration quadruples',
        ],
        correctAnswer: 1,
        explanation:
          'Since a = F/m, if force doubles and mass remains constant, acceleration must also double.',
        points: 10,
      },
      {
        id: 'q3',
        question: "What does Newton's Third Law state?",
        options: [
          'Force equals mass times acceleration',
          'Objects in motion stay in motion',
          'For every action, there is an equal and opposite reaction',
          'Energy cannot be created or destroyed',
        ],
        correctAnswer: 2,
        explanation:
          "Newton's Third Law states that for every action, there is an equal and opposite reaction.",
        points: 10,
      },
      {
        id: 'q4',
        question: 'A 5 kg object experiences a 20 N force. What is its acceleration?',
        options: ['2 m/s²', '4 m/s²', '10 m/s²', '25 m/s²'],
        correctAnswer: 1,
        explanation: 'Using F = ma, we get a = F/m = 20/5 = 4 m/s²',
        points: 15,
      },
      {
        id: 'q5',
        question: 'Which of the following demonstrates inertia?',
        options: [
          'A ball rolling downhill',
          'A passenger lurching forward when a car stops suddenly',
          'A rocket taking off',
          'Water boiling',
        ],
        correctAnswer: 1,
        explanation:
          'A passenger lurching forward demonstrates inertia - the tendency of an object in motion to stay in motion.',
        points: 15,
      },
    ],
  },
  {
    id: 'algebra-quiz',
    topicId: 'algebra',
    subjectId: 'math',
    title: 'Algebra Fundamentals Quiz',
    description: 'Test your algebra skills',
    difficulty: 'easy',
    timeLimit: 15,
    passingScore: 75,
    questions: [
      {
        id: 'q1',
        question: 'Solve for x: 2x + 5 = 15',
        options: ['x = 3', 'x = 5', 'x = 7', 'x = 10'],
        correctAnswer: 1,
        explanation: '2x + 5 = 15 → 2x = 10 → x = 5',
        points: 10,
      },
      {
        id: 'q2',
        question: 'What is the slope of the line y = 3x + 2?',
        options: ['2', '3', '3x', '5'],
        correctAnswer: 1,
        explanation: 'In the form y = mx + b, the slope m is 3',
        points: 10,
      },
      {
        id: 'q3',
        question: 'Factor: x² + 5x + 6',
        options: [
          '(x + 2)(x + 3)',
          '(x + 1)(x + 6)',
          '(x - 2)(x - 3)',
          '(x + 5)(x + 1)',
        ],
        correctAnswer: 0,
        explanation: 'x² + 5x + 6 = (x + 2)(x + 3)',
        points: 15,
      },
    ],
  },
  {
    id: 'atomic-structure-quiz',
    topicId: 'atomic-structure',
    subjectId: 'chemistry',
    title: 'Atomic Structure Quiz',
    description: 'Test your knowledge of atoms and elements',
    difficulty: 'easy',
    timeLimit: 8,
    passingScore: 70,
    questions: [
      {
        id: 'q1',
        question: 'What determines the atomic number of an element?',
        options: [
          'Number of neutrons',
          'Number of protons',
          'Number of electrons',
          'Total mass',
        ],
        correctAnswer: 1,
        explanation: 'The atomic number is determined by the number of protons in the nucleus.',
        points: 10,
      },
      {
        id: 'q2',
        question: 'Which particle has no electrical charge?',
        options: ['Proton', 'Electron', 'Neutron', 'Ion'],
        correctAnswer: 2,
        explanation: 'Neutrons are neutral particles with no charge.',
        points: 10,
      },
      {
        id: 'q3',
        question: 'Where are electrons located in an atom?',
        options: [
          'In the nucleus',
          'In electron shells around the nucleus',
          'Mixed with protons',
          'Outside the atom',
        ],
        correctAnswer: 1,
        explanation: 'Electrons orbit the nucleus in electron shells or clouds.',
        points: 10,
      },
    ],
  },
];
