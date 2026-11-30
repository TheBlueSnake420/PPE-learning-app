import type { Course, Exercise, Graph, GraphAxis, GraphPoint } from './types';

/**
 * Checks content rules that the type system can't express: unique IDs, answers
 * that exist among the options, sensible pair/item counts and links between
 * lessons and study topics. Returns a list of human-readable problems.
 */
export function validateCourses(courses: Course[]): string[] {
  const problems: string[] = [];
  const courseIds = new Set<string>();

  for (const course of courses) {
    const where = (s: string) => `[${course.id}] ${s}`;
    if (courseIds.has(course.id)) problems.push(where('duplicate course id'));
    courseIds.add(course.id);

    const topicIds = new Set<string>();
    for (const topic of course.material) {
      if (topicIds.has(topic.id)) problems.push(where(`duplicate topic id "${topic.id}"`));
      topicIds.add(topic.id);
      for (const section of topic.sections ?? []) {
        (section.graphs ?? []).forEach((g, i) => {
          for (const p of checkGraph(g)) problems.push(where(`topic "${topic.id}", section "${section.heading}", graph ${i + 1}: ${p}`));
        });
      }
    }

    const unitIds = new Set<string>();
    const lessonIds = new Set<string>();
    const exerciseIds = new Set<string>();

    for (const units of Object.values(course.tracks)) {
      for (const unit of units ?? []) {
        if (unitIds.has(unit.id)) problems.push(where(`duplicate unit id "${unit.id}"`));
        unitIds.add(unit.id);
        if (unit.lessons.length === 0) problems.push(where(`unit "${unit.id}" has no lessons`));

        for (const lesson of unit.lessons) {
          if (lessonIds.has(lesson.id)) problems.push(where(`duplicate lesson id "${lesson.id}"`));
          lessonIds.add(lesson.id);
          if (lesson.topicId && !topicIds.has(lesson.topicId)) {
            problems.push(where(`lesson "${lesson.id}" links to unknown topic "${lesson.topicId}"`));
          }
          if (lesson.exercises.length === 0) {
            problems.push(where(`lesson "${lesson.id}" has no exercises`));
          }

          for (const ex of lesson.exercises) {
            if (exerciseIds.has(ex.id)) problems.push(where(`duplicate exercise id "${ex.id}"`));
            exerciseIds.add(ex.id);
            for (const p of checkExercise(ex)) problems.push(where(`exercise "${ex.id}": ${p}`));
            if (ex.graph) for (const p of checkGraph(ex.graph)) problems.push(where(`exercise "${ex.id}" graph: ${p}`));
          }
        }
      }
    }
  }
  return problems;
}

/**
 * Soft check: multiple-choice questions whose correct option is much longer
 * than every distractor can be guessed without knowing the answer.
 */
export function lengthCueWarnings(courses: Course[]): string[] {
  const warnings: string[] = [];
  for (const course of courses) {
    for (const units of Object.values(course.tracks)) {
      for (const unit of units ?? []) {
        for (const lesson of unit.lessons) {
          for (const ex of lesson.exercises) {
            if (ex.type !== 'choice') continue;
            const correct = ex.options[ex.answer].length;
            const longestOther = Math.max(...ex.options.filter((_, i) => i !== ex.answer).map((o) => o.length));
            if (correct >= 20 && correct > longestOther * 1.3) {
              warnings.push(`[${course.id}] exercise "${ex.id}": correct option is much longer than the others`);
            }
          }
        }
      }
    }
  }
  return warnings;
}

/** Wording that points back at an earlier question ("In that case", "the same example", ...). */
const FOLLOW_UP = /\b(in (the|that) same (example|case|game)|in that (case|game|example)|with that|the next day|this model|at that quantity)\b|^(what is )?its\b/i;

/**
 * Soft check: a question that builds on the previous one needs a `context`
 * with the setup, or it makes no sense on its own in a mistake review.
 */
export function followUpWarnings(courses: Course[]): string[] {
  const warnings: string[] = [];
  for (const course of courses) {
    for (const units of Object.values(course.tracks)) {
      for (const unit of units ?? []) {
        for (const lesson of unit.lessons) {
          for (const ex of lesson.exercises) {
            const text = ex.type === 'truefalse' ? ex.statement : ex.type === 'fill' ? ex.text : (ex.prompt ?? '');
            if (!ex.context && FOLLOW_UP.test(text)) {
              warnings.push(`[${course.id}] exercise "${ex.id}" seems to build on an earlier question: add a context`);
            }
          }
        }
      }
    }
  }
  return warnings;
}

/**
 * Soft check: a question's graph must not spell out its answer in the title or
 * a label. Captions do not matter: they only appear after answering.
 */
export function graphGiveawayWarnings(courses: Course[]): string[] {
  const warnings: string[] = [];
  for (const course of courses) {
    for (const units of Object.values(course.tracks)) {
      for (const unit of units ?? []) {
        for (const lesson of unit.lessons) {
          for (const ex of lesson.exercises) {
            if (!ex.graph || (ex.type !== 'choice' && ex.type !== 'fill')) continue;
            const answer = (ex.type === 'choice' ? ex.options[ex.answer] : ex.answer).toLowerCase();
            if (answer.length < 3) continue; // "A", "P": reading such a label is the question
            const texts = [ex.graph.title ?? ''];
            if (ex.graph.type === 'plot') {
              for (const el of ex.graph.elements) texts.push(el.kind === 'text' ? el.text : (el.label ?? ''));
            }
            if (texts.some((text) => text.toLowerCase().includes(answer))) {
              warnings.push(`[${course.id}] exercise "${ex.id}": its graph spells out the answer`);
            }
          }
        }
      }
    }
  }
  return warnings;
}

function checkAxis(axis: GraphAxis, name: string): string[] {
  const problems: string[] = [];
  const min = axis.min ?? 0;
  if (!(axis.max > min)) problems.push(`${name} axis: max must be above min`);
  for (const t of axis.ticks ?? []) if (t < min || t > axis.max) problems.push(`${name} axis: tick ${t} is outside the axis`);
  if (!axis.label.trim()) problems.push(`${name} axis needs a label`);
  return problems;
}

/** Graph data must be finite and fall on (or just around) the axes. */
function checkGraph(graph: Graph): string[] {
  const problems: string[] = [...checkAxis(graph.y, 'y')];
  if (graph.type === 'bars') {
    if (graph.categories.length === 0 || graph.series.length === 0) problems.push('needs categories and series');
    for (const s of graph.series) {
      if (s.values.length !== graph.categories.length) problems.push(`series "${s.label}" needs one value per category`);
      for (const v of s.values) if (!Number.isFinite(v) || v > graph.y.max || v < (graph.y.min ?? 0)) problems.push(`series "${s.label}": value ${v} is off the axis`);
    }
    return problems;
  }
  problems.push(...checkAxis(graph.x, 'x'));
  const xMin = graph.x.min ?? 0;
  const yMin = graph.y.min ?? 0;
  const xSpan = graph.x.max - xMin;
  const ySpan = graph.y.max - yMin;
  const inside = ([x, y]: GraphPoint) =>
    Number.isFinite(x) && Number.isFinite(y) && x >= xMin - 0.05 * xSpan && x <= graph.x.max + 0.05 * xSpan && y >= yMin - 0.05 * ySpan && y <= graph.y.max + 0.05 * ySpan;
  graph.elements.forEach((el, i) => {
    const where = `element ${i + 1} (${el.kind})`;
    const points: GraphPoint[] =
      el.kind === 'line' || el.kind === 'area' ? el.points : el.kind === 'point' || el.kind === 'text' ? [el.at] : el.kind === 'arrow' ? [el.from, el.to] : [];
    if ((el.kind === 'line' && el.points.length < 2) || (el.kind === 'area' && el.points.length < 3)) problems.push(`${where}: too few points`);
    for (const p of points) if (!inside(p)) problems.push(`${where}: point (${p.join(', ')}) is off the axes`);
    if (el.kind === 'curve') {
      if (!(el.to > el.from)) problems.push(`${where}: "to" must be above "from"`);
      if (el.from < xMin - 0.05 * xSpan || el.to > graph.x.max + 0.05 * xSpan) problems.push(`${where}: runs past the x axis`);
      for (let k = 0; k <= 10; k++) {
        const x = el.from + ((el.to - el.from) * k) / 10;
        if (!Number.isFinite(el.f(x))) problems.push(`${where}: f(${x}) is not a number`);
      }
    }
  });
  return problems;
}

function checkExercise(ex: Exercise): string[] {
  const problems: string[] = [];
  switch (ex.type) {
    case 'choice':
      if (ex.options.length < 2) problems.push('needs at least 2 options');
      if (ex.answer < 0 || ex.answer >= ex.options.length) problems.push('answer index out of range');
      if (new Set(ex.options).size !== ex.options.length) problems.push('duplicate options');
      break;
    case 'fill':
      if ((ex.text.match(/___/g) ?? []).length !== 1) problems.push('text must contain exactly one ___');
      if (!ex.options.includes(ex.answer)) problems.push('answer is not among the options');
      if (new Set(ex.options).size !== ex.options.length) problems.push('duplicate options');
      break;
    case 'match': {
      if (ex.pairs.length < 2 || ex.pairs.length > 5) problems.push('needs 2-5 pairs');
      const lefts = ex.pairs.map((p) => p[0]);
      const rights = ex.pairs.map((p) => p[1]);
      if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length) {
        problems.push('duplicate items in pairs');
      }
      break;
    }
    case 'order':
      if (ex.items.length < 2 || ex.items.length > 6) problems.push('needs 2-6 items');
      if (new Set(ex.items).size !== ex.items.length) problems.push('duplicate items');
      break;
    case 'multi': {
      if (ex.options.length < 3 || ex.options.length > 6) problems.push('needs 3-6 options');
      if (new Set(ex.options).size !== ex.options.length) problems.push('duplicate options');
      if (ex.answers.length === 0) problems.push('needs at least one correct option');
      if (ex.answers.length >= ex.options.length) problems.push('at least one option must be wrong');
      if (new Set(ex.answers).size !== ex.answers.length) problems.push('duplicate answer indices');
      if (ex.answers.some((i) => i < 0 || i >= ex.options.length)) problems.push('answer index out of range');
      break;
    }
    case 'open':
      if (ex.keyPoints.length < 2 || ex.keyPoints.length > 6) problems.push('needs 2-6 key points');
      if (new Set(ex.keyPoints).size !== ex.keyPoints.length) problems.push('duplicate key points');
      break;
    case 'truefalse':
      break;
  }
  return problems;
}
