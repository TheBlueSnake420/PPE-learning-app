/**
 * Daily XP goals. The learner picks a level (Casual to Intense); the XP it
 * asks for grows a little with every rank, because higher ranks earn far more
 * XP per lesson (bigger boosts, bonuses). Pure functions.
 */
export type GoalLevel = 'casual' | 'regular' | 'serious' | 'intense';

export const GOAL_LEVELS: { id: GoalLevel; label: string; baseXp: number }[] = [
  { id: 'casual', label: 'Casual', baseXp: 50 },
  { id: 'regular', label: 'Regular', baseXp: 100 },
  { id: 'serious', label: 'Serious', baseXp: 250 },
  { id: 'intense', label: 'Intense', baseXp: 500 },
];

/** Each rank above Unranked adds this share of the base goal. */
export const GOAL_GROWTH_PER_RANK = 0.04;

/** The daily goal in XP for a goal level at a rank (index into RANKS). */
export function dailyGoalXp(level: GoalLevel, rankIndex: number): number {
  const base = (GOAL_LEVELS.find((g) => g.id === level) ?? GOAL_LEVELS[1]).baseXp;
  return Math.round(base * (1 + GOAL_GROWTH_PER_RANK * Math.max(0, rankIndex)));
}

/** Saved progress from before goal levels stored the goal as XP (20, 30, 50 or 80). */
export function goalLevelFromLegacyXp(xp: unknown): GoalLevel {
  if (xp === 20) return 'casual';
  if (xp === 50) return 'serious';
  if (xp === 80) return 'intense';
  return 'regular';
}
