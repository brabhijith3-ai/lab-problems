export interface TestCase {
  inputDesc: string;
  inputValues: any;
  outputDesc: string;
  expectedOutput: any;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  type: "mcq" | "fill-blank" | "predict-output" | "predict-complexity";
}

export interface Flashcard {
  id: number;
  front: string;
  back: string;
  category: "Definition" | "Complexity" | "Applications" | "Advantages" | "Disadvantages";
}

export interface VivaQuestion {
  id: number;
  question: string;
  answer: string;
  difficulty: "Easy" | "Medium" | "Hard";
  tips?: string;
}

export interface LineExplanation {
  lineNum: number;
  code: string;
  english: string;
  technical: string;
  purpose: string;
  removedEffect: string;
  variablesAffected: string[];
  memoryEffect: string;
  complexityImpact: string;
  relatedConcept: string;
  mistake: string;
}

export interface Program {
  id: string;
  name: string;
  tag: string;
  problemStatement: string;
  objective: string;
  applications: string[];
  advantages: string[];
  disadvantages: string[];
  analogy: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  originalCCode: string;
  lines: LineExplanation[];
  defaultInput: any;
  quizzes: QuizQuestion[];
  flashcards: Flashcard[];
  viva: VivaQuestion[];
  flowchartNodes: FlowchartNode[];
  flowchartEdges: FlowchartEdge[];
}

export interface FlowchartNode {
  id: string;
  label: string;
  type: "start" | "input" | "process" | "decision" | "output" | "end";
  lines: number[]; // which line numbers correspond to this node
}

export interface FlowchartEdge {
  from: string;
  to: string;
  label?: string;
}

export interface SavedNote {
  id: string;
  programId: string;
  programName: string;
  title: string;
  content: string;
  codeSnippet?: string;
  timestamp: string;
}

export interface UserProgress {
  completedPrograms: string[]; // ids of completed programs
  quizScores: Record<string, number>; // programId -> high score
  studyTime: number; // total study time in minutes
  notes: SavedNote[];
  visitedTabs: string[];
  unlockedAchievements: string[];
}
