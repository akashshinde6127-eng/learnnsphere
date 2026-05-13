export interface LabStep {
  id: string;
  title: string;
  instruction: string;
  action: string;
}

export interface Lab {
  id: string;
  topicId: string;
  subjectId: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number; // in minutes
  objective: string;
  steps: LabStep[];
}

export const virtualLabs: Lab[] = [
  {
    id: 'newtons-second-law-lab',
    topicId: 'newtons-laws',
    subjectId: 'physics',
    title: "Newton's Second Law Simulator",
    description: 'Explore the relationship between force, mass, and acceleration',
    difficulty: 'medium',
    estimatedTime: 15,
    objective: 'Understand how force affects the motion of objects with different masses',
    steps: [
      {
        id: 'step1',
        title: 'Set the mass',
        instruction: 'Choose a mass for your object (1-10 kg)',
        action: 'adjust-mass',
      },
      {
        id: 'step2',
        title: 'Apply force',
        instruction: 'Apply a force to the object (1-50 N)',
        action: 'apply-force',
      },
      {
        id: 'step3',
        title: 'Observe motion',
        instruction: 'Watch the object accelerate based on F = ma',
        action: 'observe',
      },
      {
        id: 'step4',
        title: 'Calculate',
        instruction: 'Verify the acceleration using a = F/m',
        action: 'calculate',
      },
    ],
  },
  {
    id: 'pendulum-energy-lab',
    topicId: 'energy',
    subjectId: 'physics',
    title: 'Pendulum Energy Conversion',
    description: 'Visualize the conversion between potential and kinetic energy',
    difficulty: 'easy',
    estimatedTime: 10,
    objective: 'Demonstrate conservation of energy in a pendulum system',
    steps: [
      {
        id: 'step1',
        title: 'Set initial height',
        instruction: 'Pull the pendulum to a starting height',
        action: 'set-height',
      },
      {
        id: 'step2',
        title: 'Release',
        instruction: 'Release the pendulum and observe',
        action: 'release',
      },
      {
        id: 'step3',
        title: 'Track energy',
        instruction: 'Watch PE and KE values change',
        action: 'observe-energy',
      },
    ],
  },
  {
    id: 'atomic-model-lab',
    topicId: 'atomic-structure',
    subjectId: 'chemistry',
    title: 'Build an Atom',
    description: 'Construct atoms by adding protons, neutrons, and electrons',
    difficulty: 'easy',
    estimatedTime: 12,
    objective: 'Learn atomic structure and element properties',
    steps: [
      {
        id: 'step1',
        title: 'Add protons',
        instruction: 'Add protons to the nucleus',
        action: 'add-protons',
      },
      {
        id: 'step2',
        title: 'Add neutrons',
        instruction: 'Add neutrons to create isotopes',
        action: 'add-neutrons',
      },
      {
        id: 'step3',
        title: 'Add electrons',
        instruction: 'Place electrons in shells',
        action: 'add-electrons',
      },
      {
        id: 'step4',
        title: 'Identify element',
        instruction: 'Determine which element you created',
        action: 'identify',
      },
    ],
  },
  {
    id: 'cell-structure-lab',
    topicId: 'cells',
    subjectId: 'biology',
    title: 'Explore Cell Organelles',
    description: 'Interactive tour of plant and animal cell structures',
    difficulty: 'easy',
    estimatedTime: 15,
    objective: 'Identify and understand the function of cell organelles',
    steps: [
      {
        id: 'step1',
        title: 'Choose cell type',
        instruction: 'Select plant or animal cell',
        action: 'select-type',
      },
      {
        id: 'step2',
        title: 'Explore organelles',
        instruction: 'Click on each organelle to learn its function',
        action: 'explore',
      },
      {
        id: 'step3',
        title: 'Compare cells',
        instruction: 'Identify differences between plant and animal cells',
        action: 'compare',
      },
    ],
  },
  {
    id: 'sorting-algorithm-lab',
    topicId: 'algorithms',
    subjectId: 'computer-science',
    title: 'Sorting Algorithm Visualizer',
    description: 'Watch different sorting algorithms in action',
    difficulty: 'medium',
    estimatedTime: 20,
    objective: 'Compare the efficiency of different sorting algorithms',
    steps: [
      {
        id: 'step1',
        title: 'Generate array',
        instruction: 'Create a random array of numbers',
        action: 'generate',
      },
      {
        id: 'step2',
        title: 'Choose algorithm',
        instruction: 'Select bubble sort, quick sort, or merge sort',
        action: 'select-algorithm',
      },
      {
        id: 'step3',
        title: 'Run visualization',
        instruction: 'Watch the algorithm sort the array step-by-step',
        action: 'run',
      },
      {
        id: 'step4',
        title: 'Compare performance',
        instruction: 'Note the number of comparisons and swaps',
        action: 'analyze',
      },
    ],
  },
];
