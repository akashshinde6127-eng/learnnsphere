export interface Topic {
  id: string;
  title: string;
  videoUrl: string;
  description: string;
  keyPoints: string[];
  formulas?: string[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  gradient: string;
  topics: Topic[];
}

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    icon: '∑',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-purple-600',
    topics: [
      {
        id: 'algebra',
        title: 'Algebra Fundamentals',
        videoUrl: 'https://www.youtube.com/embed/NybHckSEQBI',
        description: 'Master the basics of algebra including variables, expressions, and equations.',
        keyPoints: [
          'Understanding variables and constants',
          'Solving linear equations',
          'Working with polynomials',
          'Factoring expressions'
        ],
        formulas: ['ax² + bx + c = 0', 'Slope: m = (y₂ - y₁)/(x₂ - x₁)']
      },
      {
        id: 'calculus',
        title: 'Introduction to Calculus',
        videoUrl: 'https://www.youtube.com/embed/WUvTyaaNkzM',
        description: 'Learn the fundamentals of differential and integral calculus.',
        keyPoints: [
          'Understanding limits',
          'Derivatives and rates of change',
          'Integration basics',
          'Applications of calculus'
        ],
        formulas: ['f\'(x) = lim(h→0) [f(x+h) - f(x)]/h', '∫f(x)dx']
      },
      {
        id: 'geometry',
        title: 'Geometry Essentials',
        videoUrl: 'https://www.youtube.com/embed/5Mw3qY9wFVc',
        description: 'Explore shapes, angles, and spatial relationships.',
        keyPoints: [
          'Angles and triangles',
          'Circle theorems',
          'Area and perimeter',
          'Pythagorean theorem'
        ],
        formulas: ['a² + b² = c²', 'Area of circle: πr²']
      }
    ]
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: '⚛',
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-600',
    topics: [
      {
        id: 'newtons-laws',
        title: "Newton's Laws of Motion",
        videoUrl: 'https://www.youtube.com/embed/kKKM8Y-u7ds',
        description: 'Understand the three fundamental laws that govern motion.',
        keyPoints: [
          'First Law: Law of Inertia',
          'Second Law: F = ma',
          'Third Law: Action and Reaction',
          'Real-world applications'
        ],
        formulas: ['F = ma', 'p = mv', 'W = F × d']
      },
      {
        id: 'energy',
        title: 'Energy and Work',
        videoUrl: 'https://www.youtube.com/embed/w4QFJb9a8vo',
        description: 'Learn about different forms of energy and the principle of conservation.',
        keyPoints: [
          'Kinetic and potential energy',
          'Conservation of energy',
          'Work and power',
          'Energy transformations'
        ],
        formulas: ['KE = ½mv²', 'PE = mgh', 'Power = W/t']
      },
      {
        id: 'electricity',
        title: 'Electricity and Circuits',
        videoUrl: 'https://www.youtube.com/embed/mc979OhitAg',
        description: 'Discover the fundamentals of electricity and electric circuits.',
        keyPoints: [
          'Current, voltage, and resistance',
          'Ohm\'s Law',
          'Series and parallel circuits',
          'Electrical power'
        ],
        formulas: ['V = IR', 'P = VI', 'R_total = R₁ + R₂ (series)']
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: '⚗',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    topics: [
      {
        id: 'atomic-structure',
        title: 'Atomic Structure',
        videoUrl: 'https://www.youtube.com/embed/jSLW5TF0aEY',
        description: 'Explore the structure of atoms and the periodic table.',
        keyPoints: [
          'Protons, neutrons, and electrons',
          'Atomic number and mass',
          'Electron configuration',
          'Periodic trends'
        ]
      },
      {
        id: 'chemical-bonds',
        title: 'Chemical Bonding',
        videoUrl: 'https://www.youtube.com/embed/QqjcCvzWwgw',
        description: 'Understand how atoms bond to form molecules.',
        keyPoints: [
          'Ionic bonding',
          'Covalent bonding',
          'Metallic bonding',
          'Molecular geometry'
        ]
      },
      {
        id: 'reactions',
        title: 'Chemical Reactions',
        videoUrl: 'https://www.youtube.com/embed/AeEePdILXTE',
        description: 'Learn about different types of chemical reactions and their applications.',
        keyPoints: [
          'Types of reactions',
          'Balancing equations',
          'Reaction rates',
          'Catalysts and activation energy'
        ]
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: '🧬',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    topics: [
      {
        id: 'cells',
        title: 'Cell Structure and Function',
        videoUrl: 'https://www.youtube.com/embed/URUJD5NEXC8',
        description: 'Discover the building blocks of life and how cells work.',
        keyPoints: [
          'Cell organelles and functions',
          'Prokaryotic vs eukaryotic cells',
          'Cell membrane and transport',
          'Cell division'
        ]
      },
      {
        id: 'genetics',
        title: 'Genetics and DNA',
        videoUrl: 'https://www.youtube.com/embed/zwibgNGe4aY',
        description: 'Understand heredity and the role of DNA in living organisms.',
        keyPoints: [
          'DNA structure',
          'Genes and chromosomes',
          'Mendelian genetics',
          'Genetic mutations'
        ]
      },
      {
        id: 'evolution',
        title: 'Evolution and Natural Selection',
        videoUrl: 'https://www.youtube.com/embed/hOfRN0KihOU',
        description: 'Learn how species change over time through natural selection.',
        keyPoints: [
          'Darwin\'s theory',
          'Natural selection mechanisms',
          'Evidence for evolution',
          'Speciation'
        ]
      }
    ]
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    icon: '💻',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    topics: [
      {
        id: 'algorithms',
        title: 'Algorithms and Data Structures',
        videoUrl: 'https://www.youtube.com/embed/8hly31xKli0',
        description: 'Master fundamental algorithms and data structures.',
        keyPoints: [
          'Arrays and linked lists',
          'Sorting and searching',
          'Trees and graphs',
          'Algorithm complexity'
        ]
      },
      {
        id: 'programming',
        title: 'Programming Fundamentals',
        videoUrl: 'https://www.youtube.com/embed/zOjov-2OZ0E',
        description: 'Learn the core concepts of programming.',
        keyPoints: [
          'Variables and data types',
          'Control structures',
          'Functions and methods',
          'Object-oriented programming'
        ]
      },
      {
        id: 'web-dev',
        title: 'Web Development Basics',
        videoUrl: 'https://www.youtube.com/embed/erEgovG9WBs',
        description: 'Introduction to building websites and web applications.',
        keyPoints: [
          'HTML, CSS, and JavaScript',
          'Frontend vs backend',
          'Responsive design',
          'Web frameworks'
        ]
      }
    ]
  },
  {
    id: 'history',
    name: 'History',
    icon: '📜',
    color: '#ef4444',
    gradient: 'from-red-500 to-rose-600',
    topics: [
      {
        id: 'ancient-civilizations',
        title: 'Ancient Civilizations',
        videoUrl: 'https://www.youtube.com/embed/Z3xz3DNjXXM',
        description: 'Explore the great civilizations of the ancient world.',
        keyPoints: [
          'Mesopotamia and Egypt',
          'Ancient Greece and Rome',
          'Indus Valley civilization',
          'Ancient China'
        ]
      },
      {
        id: 'world-wars',
        title: 'The World Wars',
        videoUrl: 'https://www.youtube.com/embed/ly4S0oi3_wg',
        description: 'Understand the causes and consequences of the World Wars.',
        keyPoints: [
          'Causes of WWI',
          'Treaty of Versailles',
          'Rise of totalitarianism',
          'WWII and its aftermath'
        ]
      },
      {
        id: 'industrial-revolution',
        title: 'Industrial Revolution',
        videoUrl: 'https://www.youtube.com/embed/zhL5DCizj5c',
        description: 'Learn how industrialization transformed society.',
        keyPoints: [
          'Technological innovations',
          'Social and economic changes',
          'Urbanization',
          'Global impact'
        ]
      }
    ]
  },
  {
    id: 'english',
    name: 'English',
    icon: '📚',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-blue-600',
    topics: [
      {
        id: 'grammar',
        title: 'Grammar Essentials',
        videoUrl: 'https://www.youtube.com/embed/Mw7edp_VExY',
        description: 'Master the rules of English grammar.',
        keyPoints: [
          'Parts of speech',
          'Sentence structure',
          'Punctuation rules',
          'Common grammar mistakes'
        ]
      },
      {
        id: 'literature',
        title: 'Introduction to Literature',
        videoUrl: 'https://www.youtube.com/embed/MSYw502dJNY',
        description: 'Explore literary devices and analysis techniques.',
        keyPoints: [
          'Literary elements',
          'Theme and symbolism',
          'Character analysis',
          'Different literary genres'
        ]
      },
      {
        id: 'writing',
        title: 'Creative Writing',
        videoUrl: 'https://www.youtube.com/embed/R28KL5wdc_A',
        description: 'Develop your creative writing skills.',
        keyPoints: [
          'Story structure',
          'Character development',
          'Descriptive writing',
          'Editing and revision'
        ]
      }
    ]
  }
];
