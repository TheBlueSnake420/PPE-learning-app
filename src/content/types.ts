/**
 * Content model for the app.
 *
 * Hierarchy: Year -> Level (year + tier) -> Course -> Unit -> Lesson -> Exercise.
 * A course can have a Basics track, an Advanced track, or both. Study material
 * (summaries, key terms) belongs to the course and is shared by both tracks.
 *
 * IDs are used as keys for saved progress, so never reuse or change an ID once
 * the app is in use - add a new one instead. Exercise IDs must be unique within
 * a course; lesson IDs must be unique within a course.
 */

export type Tier = 'basics' | 'advanced';

export interface Course {
  id: string;
  title: string;
  /** Short name for tight spaces, e.g. "Global Econ History". */
  shortTitle: string;
  year: 1 | 2 | 3;
  description: string;
  /** Accent colour used for this course's cards and lesson path. */
  color: string;
  /** Set while the course only contains placeholder content. */
  sample?: boolean;
  tracks: Partial<Record<Tier, Unit[]>>;
  material: StudyTopic[];
}

export interface Unit {
  id: string;
  title: string;
  description?: string;
  /** Based on other students' notes rather than this year's slides (shown as a badge). */
  fromNotes?: boolean;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  /** Study topic that covers this lesson, shown as "Read the summary". */
  topicId?: string;
  /** Based on other students' notes rather than this year's slides (shown as a badge). */
  fromNotes?: boolean;
  exercises: Exercise[];
}

interface ExerciseBase {
  id: string;
  /**
   * Setup shown above the question: the scenario and numbers it builds on.
   * Required when a question follows on from an earlier one ("In that case..."),
   * so it still makes sense on its own in a mistake review.
   */
  context?: string;
  /** Graph shown above the question (after the context). */
  graph?: Graph;
  /** Shown after answering, whether right or wrong. */
  explanation?: string;
}

/**
 * Graphs are described as data and drawn by GraphView (react-native-svg), so
 * they are drawn in the app's own style rather than copied from slides.
 * Coordinates are in data units. A graph that only sketches a shape (not
 * exact course numbers) must say so in its caption.
 */
export type Graph = PlotGraph | BarGraph;

export type GraphColor = 'blue' | 'red' | 'green' | 'orange' | 'purple' | 'gold' | 'gray';

export type GraphPoint = [number, number];

export interface GraphAxis {
  label: string;
  /** Defaults to 0. */
  min?: number;
  max: number;
  /** Values marked on the axis; leave out for a shape-only sketch. */
  ticks?: number[];
  /** Text around tick values, e.g. prefix "$" or suffix "%". */
  prefix?: string;
  suffix?: string;
  /** Tick values are years: print them without a thousands separator. */
  years?: boolean;
}

interface GraphBase {
  title?: string;
  /** Shown below the graph: what it shows, and whether it is a sketch. In a question only after answering. */
  caption?: string;
}

export interface PlotGraph extends GraphBase {
  type: 'plot';
  x: GraphAxis;
  y: GraphAxis;
  /** Height as a share of the width (default 0.75). */
  aspect?: number;
  elements: GraphElement[];
}

/** Bar chart: one group of bars per category, one bar per series. */
export interface BarGraph extends GraphBase {
  type: 'bars';
  categories: string[];
  series: { label: string; values: number[]; color?: GraphColor }[];
  y: GraphAxis;
}

/** Where a label sits relative to its anchor point. */
export type LabelSide = 'above' | 'below' | 'left' | 'right' | 'above-left' | 'above-right' | 'below-left' | 'below-right';

export type GraphElement =
  /** Straight segments through the points. `labelAt`: where the label sits, from 0 (start) to 1 (end, default). */
  | { kind: 'line'; points: GraphPoint[]; color?: GraphColor; dashed?: boolean; label?: string; labelSide?: LabelSide; labelAt?: number }
  /** y = f(x), sampled between from and to. */
  | {
      kind: 'curve';
      f: (x: number) => number;
      from: number;
      to: number;
      color?: GraphColor;
      dashed?: boolean;
      label?: string;
      labelSide?: LabelSide;
      labelAt?: number;
    }
  /** Shaded polygon, e.g. a surplus or a deadweight loss; the label sits at labelAt or the centre. */
  | { kind: 'area'; points: GraphPoint[]; color?: GraphColor; label?: string; labelAt?: GraphPoint }
  /** Dot, optionally with dashed guides to both axes. */
  | { kind: 'point'; at: GraphPoint; label?: string; labelSide?: LabelSide; color?: GraphColor; guides?: boolean }
  | { kind: 'text'; at: GraphPoint; text: string; color?: GraphColor }
  | { kind: 'arrow'; from: GraphPoint; to: GraphPoint; color?: GraphColor; label?: string; labelSide?: LabelSide };

/** Pick one option. `answer` is the index of the correct option. */
export interface ChoiceExercise extends ExerciseBase {
  type: 'choice';
  prompt: string;
  options: string[];
  answer: number;
}

export interface TrueFalseExercise extends ExerciseBase {
  type: 'truefalse';
  statement: string;
  answer: boolean;
}

/** Sentence with one blank written as "___", filled from a word bank. */
export interface FillExercise extends ExerciseBase {
  type: 'fill';
  text: string;
  options: string[];
  answer: string;
}

/** Match left items to right items. Pairs are listed correctly; the app shuffles. */
export interface MatchExercise extends ExerciseBase {
  type: 'match';
  prompt?: string;
  pairs: [string, string][];
}

/** Put items in order. Items are listed in the correct order; the app shuffles. */
export interface OrderExercise extends ExerciseBase {
  type: 'order';
  prompt: string;
  items: string[];
}

/** Select all that apply. `answers` are the indices of every correct option. */
export interface MultiExercise extends ExerciseBase {
  type: 'multi';
  prompt: string;
  options: string[];
  answers: number[];
}

/**
 * Open "explain" question. The learner writes or thinks through an answer,
 * reveals the model answer, then ticks the key points they covered. Counts as
 * correct when at least 60% of the key points were covered.
 */
export interface OpenExercise extends ExerciseBase {
  type: 'open';
  prompt: string;
  keyPoints: string[];
  modelAnswer?: string;
}

export type Exercise =
  | ChoiceExercise
  | TrueFalseExercise
  | FillExercise
  | MatchExercise
  | OrderExercise
  | MultiExercise
  | OpenExercise;

export interface StudyTopic {
  id: string;
  title: string;
  /** Lecture week, if the topic maps to one. */
  week?: number;
  /** One or two sentences shown in the overview list. */
  summary: string;
  /** Graphs are shown after the paragraphs of their section. */
  sections?: { heading: string; paragraphs: string[]; graphs?: Graph[] }[];
  keyPoints?: string[];
  keyTerms?: KeyTerm[];
  /** Literature for this topic, as short citations. */
  readings?: string[];
  /** Based on other students' notes rather than this year's slides (shown as a notice). */
  fromNotes?: boolean;
}

export interface KeyTerm {
  term: string;
  definition: string;
}

/**
 * Content for one lecture week: a study topic plus (optionally) one Basics and
 * one Advanced unit. Courses are assembled from a list of weeks.
 */
export interface WeekContent {
  topic: StudyTopic;
  basics?: Unit;
  advanced?: Unit;
  /** The whole week is based on other students' notes (e.g. a lecture not given yet). */
  fromNotes?: boolean;
}

export interface Level {
  id: string;
  year: number;
  tier: Tier;
  title: string;
  description: string;
  courses: Course[];
}
