# ADA Visual Lab — Full Project Documentation

**ADA Visual Lab** is an interactive educational web application built for engineering students to learn, trace, and dry-run **Analysis and Design of Algorithms (ADA)** Lab programs step-by-step in C.

---

## 1. Tech Stack & Commands

- **Framework:** React 19 + TypeScript
- **Build Tool / Dev Server:** Vite 6 (runs on port `3000`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **State Persistence:** Browser `localStorage` (`ada_completions`, `ada_quiz_scores`, `ada_notes`, `ada_study_time`)

### Scripts (`package.json`)
- `npm run dev` — Starts Vite dev server on `http://localhost:3000`
- `npm run lint` — Runs TypeScript type-checking (`tsc --noEmit`)
- `npm run build` — Builds production bundle into `dist/`
- `npm run preview` — Previews the production build locally

---

## 2. Complete Project File Structure & What Every File Does

### Root Files
| File | Purpose |
| :--- | :--- |
| `index.html` | HTML entry point containing `<div id="root"></div>` and loading `/src/main.tsx`. |
| `package.json` | Defines dependencies (`react`, `lucide-react`, `tailwindcss`, `vite`, etc.) and npm scripts (`dev`, `build`, `lint`, `preview`). |
| `tsconfig.json` | TypeScript compiler configuration for the React + Vite project. |
| `vite.config.ts` | Vite configuration registering `@vitejs/plugin-react` and `@tailwindcss/vite`, path alias `@`, and server HMR settings. |
| `metadata.json` | App metadata (`ADA Visual Lab` name, description, and capabilities). |
| `.env.example` | Template documenting environment variables required if backend/AI features are added. |
| `.gitignore` | Specifies untracked files/directories (`node_modules`, `dist`, etc.). |
| `bun.lock` | Dependency lockfile. |

### `src/` Core Files
| File | Purpose |
| :--- | :--- |
| `src/main.tsx` | React entry point that mounts `<App />` into `#root` and imports `src/index.css`. |
| `src/index.css` | Global CSS entry importing Tailwind CSS (`@import "tailwindcss";`). |
| `src/types.ts` | Central TypeScript interfaces for the curriculum and app state: `Program`, `LineExplanation`, `QuizQuestion`, `Flashcard`, `VivaQuestion`, `FlowchartNode`, `FlowchartEdge`, `SavedNote`, `UserProgress`, and `TestCase`. |
| `src/programsData.ts` | The complete algorithm dataset (13 programs: Kruskal, Prim, Floyd, Warshall, Dijkstra, Topological Sort, 0/1 Knapsack, Greedy Knapsack, Sum of Subsets, Selection Sort, Quick Sort, Merge Sort, N-Queens). Stores C code, line-by-line explanations, complexities, default inputs, quizzes, flashcards, viva questions, and flowcharts. |
| `src/simulationEngine.ts` | Deterministic dry-run simulator. Defines `SimulationFrame` and `generateSimulationFrames(programId, input)`, plus per-algorithm generators that run the algorithm step-by-step in TypeScript and emit frame snapshots (`lineNum`, `variables`, `array`/`matrix`/`dpTable`/`queens`, `recursionStack`, `explanation`, `flowchartNodeId`). |
| `src/App.tsx` | Main application shell and router. Manages active tab (`dashboard`, `lab`, `sandbox`, `comparison`, `notes`, `progress`), `localStorage` persistence, study-time timer, shared dry-run playback timer (`isPlaying`, `speed`, `currentFrameIdx`), desktop Dry Run Controls, and mobile sticky controls. |

### `src/components/` UI & Visualizer Components
| File | Purpose |
| :--- | :--- |
| `src/components/Sidebar.tsx` | Collapsible left navigation bar switching between Dashboard, Visual Lab, Dry Run Sandbox, Compare Algos, Flashcards, Viva Coach, My Progress, and Interactive Notes. |
| `src/components/Dashboard.tsx` | Landing overview showing completion %, average quiz score, total study time, a Quick Start launcher, and cards for all 13 algorithm modules. |
| `src/components/CodeVisualizer.tsx` | C source code viewer with custom syntax highlighting (`highlightCCode`), clickable code lines, copy/download `.c` actions, playback/speed/scrubber controls, **Exam Mode** (predict the next executing line for points), and a 5-part live line inspector + variables register (with a mobile slide-up drawer). |
| `src/components/MemoryVisualizer.tsx` | Visualizes the active `SimulationFrame` based on algorithm type: sorting bar/block arrays with pointers (`i`, `j`, `min_idx`, `pivot`), SVG graph network + `dist[]`/`parent[]`/`colsum[]` inspectors, 0/1 Knapsack DP table, Greedy Knapsack ratio list & capacity tank, Sum of Subsets target & `x[]` vector, and dynamic `4×4`–`8×8` N-Queens chessboard. |
| `src/components/FlowchartVisualizer.tsx` | Interactive flowchart rendering `flowchartNodes` and `flowchartEdges`, highlighting the active node for `currentLineNum` and allowing click-to-jump to lines. |
| `src/components/SandboxView.tsx` | Auto-running interactive sandbox. Places the **Program** selector, custom input fields (integer array, target sum, knapsack capacity, chessboard size), and **RE-RUN** button in the top bar, renders `<MemoryVisualizer />` directly below, and puts the live explanation, playback transport, speed presets/slider, and timeline scrubber underneath. |
| `src/components/ComparisonView.tsx` | Side-by-side tradeoffs comparator (Merge vs. Quick Sort, Prim's vs. Kruskal's, Greedy vs. DP Knapsack, Dijkstra vs. Floyd-Warshall). |
| `src/components/QuizView.tsx` | Interactive per-program quiz runner with instant feedback, explanations, and score reporting (scores ≥ 80% mark the program completed). |
| `src/components/FlashcardsView.tsx` | Flippable study flashcards per program categorized by Definition, Complexity, Applications, Advantages, and Disadvantages. |
| `src/components/VivaView.tsx` | Searchable viva exam Q&A per program with difficulty badges (`Easy`, `Medium`, `Hard`), preparation tips, and general ADA fallback questions. |
| `src/components/NotesView.tsx` | Create, edit, view, download, and delete personal algorithm notes stored in `localStorage`. |
| `src/components/ProgressTracker.tsx` | Displays per-program completion status, quiz scores, and unlockable achievement badges (`First Cycle`, `MST Specialist`, `DP Architect`, `A+ Student`, `Grandmaster`). |

---

## 3. How to Add New C Codes (New Algorithm Programs)

To add a brand-new algorithm (for example, `binarysearch` or `bellmanford`), update the following **4 files**:

### Step 1: Add the Program Definition in `src/programsData.ts`
Add a new `Program` object inside the `programs` array in `src/programsData.ts`:

```ts
{
  id: "binarysearch", // Unique ID used across the app
  name: "Binary Search",
  tag: "Program 13",
  problemStatement: "Design and implement a C program to search for a key in a sorted array using Binary Search.",
  objective: "Repeatedly divide the search interval in half until the target key is found or the interval is empty.",
  applications: ["Dictionary lookups", "Database index searching"],
  advantages: ["Fast O(log N) lookup on sorted arrays"],
  disadvantages: ["Requires the input array to be sorted first"],
  analogy: "Opening a dictionary to the middle page and discarding the half that cannot contain the word.",
  timeComplexity: {
    best: "O(1)",
    average: "O(log N)",
    worst: "O(log N)",
    space: "O(1)"
  },
  defaultInput: {
    array: [10, 20, 30, 40, 50, 60],
    target: 40
  },
  originalCCode: `int low = 0, high = n - 1;
while (low <= high) {
    int mid = (low + high) / 2;
    if (arr[mid] == key) return mid;
    else if (arr[mid] < key) low = mid + 1;
    else high = mid - 1;
}`,
  lines: [
    {
      lineNum: 1,
      code: "int low = 0, high = n - 1;",
      english: "Set initial search boundaries to the start and end of the array.",
      technical: "Initializes two index pointers covering [0, n-1].",
      purpose: "Defines the initial search space.",
      removedEffect: "Bounds are uninitialized, causing undefined behavior.",
      variablesAffected: ["low", "high"],
      memoryEffect: "Allocates two 4-byte integers on the stack.",
      complexityImpact: "O(1)",
      relatedConcept: "Two-Pointer Boundaries",
      mistake: "Setting high = n causes out-of-bounds access on the first check."
    }
    // Add explanations for lines 2..7
  ],
  quizzes: [
    {
      id: 1,
      question: "What is the worst-case time complexity of Binary Search?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
      answer: "O(log N)",
      explanation: "Each comparison halves the remaining search space.",
      type: "predict-complexity"
    }
  ],
  flashcards: [
    {
      id: 1,
      front: "Precondition for Binary Search",
      back: "The input collection must already be sorted.",
      category: "Definition"
    }
  ],
  viva: [
    {
      id: 1,
      question: "Why use mid = low + (high - low) / 2 instead of (low + high) / 2?",
      answer: "To prevent integer overflow when low + high exceeds INT_MAX.",
      difficulty: "Medium",
      tips: "Mention 32-bit signed integer limits."
    }
  ],
  flowchartNodes: [
    { id: "init", label: "low = 0, high = n-1", type: "process", lines: [1] },
    { id: "loop", label: "low <= high?", type: "decision", lines: [2] },
    { id: "mid", label: "Check arr[mid]", type: "process", lines: [3, 4] }
  ],
  flowchartEdges: [
    { from: "init", to: "loop" },
    { from: "loop", to: "mid", label: "True" }
  ]
}
```

> **Tip:** Make sure `lineNum` values in `lines` and `flowchartNodes` match the 1-indexed line numbers of `originalCCode` and the `lineNum` emitted by `simulationEngine.ts`.

---

### Step 2: Add Frame Simulation Logic in `src/simulationEngine.ts`
Create a generator function returning `SimulationFrame[]` and register it in `generateSimulationFrames`:

```ts
export function generateBinarySearchSimulation(inputArray: number[], key: number): SimulationFrame[] {
  const frames: SimulationFrame[] = [];
  const arr = [...inputArray].sort((a, b) => a - b);
  let low = 0;
  let high = arr.length - 1;
  const recursionStack = ["main()", "binarySearch()"];

  frames.push({
    lineNum: 1,
    variables: { low, high, mid: "-", key },
    array: [...arr],
    recursionStack,
    explanation: `Initialize low = ${low} and high = ${high} to search for ${key}.`,
    flowchartNodeId: "init"
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    frames.push({
      lineNum: 3,
      variables: { low, high, mid, i: low, j: high, min_idx: mid, key },
      array: [...arr],
      recursionStack,
      explanation: `Check middle index mid = ${mid} (value ${arr[mid]}).`,
      flowchartNodeId: "mid"
    });

    if (arr[mid] === key) {
      frames.push({
        lineNum: 4,
        variables: { low, high, mid, key },
        array: [...arr],
        recursionStack,
        explanation: `Found key ${key} at index ${mid}!`,
        flowchartNodeId: "mid"
      });
      break;
    } else if (arr[mid] < key) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return frames;
}
```

Then register it inside `generateSimulationFrames` at the bottom of `src/simulationEngine.ts`:

```ts
case "binarysearch":
  return generateBinarySearchSimulation(
    input.array || [10, 20, 30, 40, 50, 60],
    input.target ?? 40
  );
```

---

### Step 3: Enable Visual Rendering in `src/components/MemoryVisualizer.tsx`
- **If your algorithm uses an existing visualizer** (array, graph matrix, DP table, chessboard, etc.), add your `program.id` to the selector block near the bottom of `MemoryVisualizer.tsx`:

```tsx
{program.id === "selectionsort" ||
 program.id === "quicksort" ||
 program.id === "mergesort" ||
 program.id === "binarysearch"
  ? renderArrayVisualizer()
  : null}
```

- **If your algorithm needs a custom visualizer** (e.g., a tree or custom table), add optional fields to `SimulationFrame` in `src/simulationEngine.ts`, write a `renderMyAlgoVisualizer()` function in `MemoryVisualizer.tsx`, and render it when `program.id === "myalgo"`.

---

### Step 4: Add Sandbox Custom Input Support in `src/components/SandboxView.tsx` (Optional)
If your algorithm accepts custom user inputs in the Sandbox top bar:
1. Update `buildInputForProgram` in `SandboxView.tsx` to parse inputs for your `program.id`.
2. Add your `program.id` condition in the top bar's input JSX block so users can edit the array/target/parameter live.

---

### Step 5: Verify Everything Works
Run type-checking and a production build before testing in the browser:

```bash
npm run lint
npm run build
```


