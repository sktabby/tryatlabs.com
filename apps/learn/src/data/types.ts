// ---------------------------------------------------------------------------
// Content model — the single source of truth for the whole app.
//
// Hierarchy: Universe (field) -> Galaxy (major topic) -> System (module) ->
// Planet (a lesson / quiz / project / boss). To add content you ONLY edit
// `content.ts`; nothing in the UI is hard-coded to a specific planet.
// ---------------------------------------------------------------------------

export type PlanetType = 'lesson' | 'quiz' | 'project' | 'practice' | 'boss';

/** A block of lesson body — paragraphs, subheadings, code, or callouts. */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h'; text: string }
  | { kind: 'code'; lang: string; code: string }
  | { kind: 'callout'; text: string }
  | { kind: 'list'; items: string[] };

/** A small SVG diagram rendered by src/components/Visual.tsx (switch on `kind`). */
export interface Visual {
  kind:
    | 'train-test-split'
    | 'features-labels'
    | 'cost-parabola'
    | 'gradient-descent'
    | 'regression-line';
  caption: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

// ---------------------------------------------------------------------------
// Interactive, client-side-checkable practical tasks. Learning is task-first:
// every planet's core is one (or, for bosses, several) of these. Each renders
// via src/components/TaskRunner.tsx (switch on `kind`), gives instant feedback,
// allows retry, offers a hint and a revealable model solution, and only counts
// as done on a correct / self-confirmed answer.
// ---------------------------------------------------------------------------

export interface TaskBase {
  id: string;
  /** Optional short heading for the task card. */
  title?: string;
  /** What the learner must do. */
  prompt: string;
  /** One-line nudge, revealed on demand. */
  hint: string;
  /**
   * Model answer. For most kinds this is an explanation string; for `build-it`
   * it is the model solution code shown on "reveal".
   */
  solution: string;
}

export type Task =
  // Show code; learner types what it prints. Checked against accepted answers.
  | (TaskBase & {
      kind: 'predict-output';
      code: string;
      lang?: string;
      answers: string[];
      placeholder?: string;
    })
  // Complete a line of code — via typed input or a set of options.
  | (TaskBase & {
      kind: 'fill-blank';
      code: string; // use ▢ to mark the blank
      answers: string[];
      options?: string[];
      placeholder?: string;
    })
  // Broken code + candidate fixes; learner picks the correct one.
  | (TaskBase & {
      kind: 'fix-bug';
      code: string;
      options: string[];
      answerIndex: number;
    })
  // Put steps/lines into the correct sequence (`steps` is the CORRECT order).
  | (TaskBase & {
      kind: 'reorder';
      steps: string[];
    })
  // Free-text answer matched (case/space tolerant) against accepted answers.
  | (TaskBase & {
      kind: 'short-answer';
      answers: string[];
      placeholder?: string;
      code?: string; // optional supporting snippet / tiny dataset
    })
  // Build-it challenge (projects/bosses): a requirements checklist the learner
  // self-confirms, plus a revealable model solution (`solution` holds the code).
  | (TaskBase & {
      kind: 'build-it';
      requirements: string[];
      starter?: string;
    });

export interface Planet {
  id: string; // globally unique — used in the /planet/:id route
  name: string;
  type: PlanetType;
  xp: number;
  estMinutes: number;
  /** 1–2 sentence hook. */
  intro: string;
  /** Brief concept note (a few lines, code where useful). Not the main event. */
  body: Block[];
  visual?: Visual;
  /** The core of the planet: one task (bosses combine several). */
  tasks: Task[];
  /** Secondary quick check, shown AFTER the task. */
  quiz?: QuizQuestion[];
}

export interface System {
  id: string;
  name: string;
  blurb: string;
  planets: Planet[];
}

export interface Galaxy {
  id: string;
  name: string;
  description: string;
  /** True renders the galaxy as a locked "coming soon" node (never unlockable). */
  comingSoon?: boolean;
  systems: System[];
}

export interface Universe {
  id: string;
  name: string;
  tagline: string;
  /** CSS hue used for gradients/glow. e.g. 'violet'. */
  accent: string;
  /** Accent color stops for the sphere gradient [light, mid, dark]. */
  colors: [string, string, string];
  /** Relative visual size on the multiverse map (0.5 - 1.5). */
  scale: number;
  /** Only active universes are clickable; others render dimmed as coming soon. */
  active: boolean;
  galaxies: Galaxy[];
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  /** Emoji glyph shown on the badge shelf. */
  glyph: string;
  /** Awarded when every planet id in this list is completed. */
  requires: string[];
}
