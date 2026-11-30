import type { Graph, WeekContent } from '../../types';

// Teaching week 1 (lecture 19 Nov) - Doing the best you can: scarcity, wellbeing and working hours
// Sources: The Economy 2.0: Microeconomics (CORE Econ 2023), Unit 3; lecture slides week 1 (Unit 3).
// The file is w2 because Unit 2 (w1) comes first; IDs stay as they are.

// Graphs used in the study material and the exercises. Karim's indifference curves come from the
// lecture's utility function U = (t − 6)²(c − 45), which gives the book's choices (17 h and €210 at
// €30 an hour; 17 h 20 min and €300 at €45).

/** Consumption on Karim's indifference curve with utility u. */
const karimCurve = (u: number) => (t: number) => 45 + u / (t - 6) ** 2;

const KARIM_AXES = {
  x: { label: 'Free time (hours per day)', max: 24, ticks: [0, 4, 8, 12, 16, 20, 24] },
  y: { label: 'Consumption (€ per day)', max: 720, ticks: [0, 120, 240, 360, 480, 600, 720], prefix: '€' },
};

const KARIM_FEASIBLE: Graph = {
  type: 'plot',
  title: "Karim's feasible set at €30 an hour",
  ...KARIM_AXES,
  elements: [
    { kind: 'area', points: [[0, 0], [0, 720], [24, 0]], color: 'gray', label: 'Feasible set', labelAt: [5, 420] },
    { kind: 'line', points: [[0, 720], [24, 0]], color: 'blue', label: 'c = 30(24 − t)', labelSide: 'above-right', labelAt: 0.3 },
    { kind: 'point', at: [12, 240], label: 'P', color: 'gray' },
    { kind: 'point', at: [16, 240], label: 'Q', color: 'blue' },
    { kind: 'point', at: [20, 240], label: 'R', color: 'red' },
  ],
  caption:
    'P is feasible but wasteful (inside the set), Q is on the frontier, R is not feasible. The budget constraint is the feasible frontier; its slope (−30) is the MRT, the wage.',
};

const KARIM_PQR: Graph = {
  type: 'plot',
  title: "Karim's budget constraint at €30 an hour",
  ...KARIM_AXES,
  elements: [
    { kind: 'line', points: [[0, 720], [24, 0]], color: 'blue', label: 'c = 30(24 − t)', labelSide: 'above-right', labelAt: 0.3 },
    { kind: 'point', at: [12, 240], label: 'P', color: 'purple' },
    { kind: 'point', at: [16, 240], label: 'Q', color: 'purple' },
    { kind: 'point', at: [20, 240], label: 'R', color: 'purple' },
  ],
};

const KARIM_CHOICE: Graph = {
  type: 'plot',
  title: "Karim's best choice",
  ...KARIM_AXES,
  elements: [
    { kind: 'line', points: [[0, 720], [24, 0]], color: 'blue', label: 'Budget constraint', labelSide: 'below-left', labelAt: 0.42 },
    { kind: 'curve', f: karimCurve(19965), from: 11.3, to: 24, color: 'purple', label: 'Indifference curve', labelSide: 'right', labelAt: 0.09 },
    { kind: 'point', at: [17, 210], label: 'E: 17 h, €210', labelSide: 'above-right', color: 'purple', guides: true },
  ],
  caption: 'At E the indifference curve touches the budget constraint: MRS = MRT = 30. Higher curves are not feasible; lower ones are worse.',
};

/** For questions: the title does not say that E is the best choice. */
const KARIM_CHOICE_QUESTION: Graph = { ...KARIM_CHOICE, title: 'A budget constraint and an indifference curve' };

const WAGE_RISE: Graph = {
  type: 'plot',
  title: 'A wage rise from €30 to €45',
  x: { label: 'Free time (hours per day)', min: 8, max: 24, ticks: [8, 12, 16, 20, 24] },
  y: { label: 'Consumption (€ per day)', max: 720, ticks: [0, 120, 240, 360, 480, 600, 720], prefix: '€' },
  elements: [
    { kind: 'line', points: [[8, 480], [24, 0]], color: 'blue', label: '€30', labelSide: 'below-left', labelAt: 0.15 },
    { kind: 'line', points: [[8, 720], [24, 0]], color: 'green', label: '€45', labelSide: 'above-right', labelAt: 0.15 },
    { kind: 'curve', f: karimCurve(19965), from: 12.8, to: 24, color: 'purple', dashed: true },
    { kind: 'curve', f: karimCurve(32753), from: 13.0, to: 24, color: 'purple' },
    { kind: 'point', at: [17, 210], label: 'E', labelSide: 'below-left', color: 'blue' },
    { kind: 'point', at: [17.33, 300], label: 'F', labelSide: 'above-right', color: 'green' },
  ],
  caption:
    'The budget constraint pivots around (24, 0) and gets steeper. Karim moves from E (17 h, €210) to F (17 h 20 min, €300) on a higher indifference curve: here the income effect is slightly larger than the substitution effect.',
};

const SUMMER_JOB: Graph = {
  type: 'plot',
  title: 'Summer job: a gift versus a wage rise',
  x: { label: 'Free days (of 70)', max: 70, ticks: [0, 10, 20, 30, 40, 50, 60, 70] },
  y: { label: 'Consumption ($)', max: 9200, ticks: [0, 2000, 4000, 6000, 8000], prefix: '$' },
  elements: [
    { kind: 'line', points: [[0, 6300], [70, 0]], color: 'blue', label: '$90 a day', labelSide: 'below-left', labelAt: 0.75 },
    { kind: 'line', points: [[0, 7300], [70, 1000]], color: 'orange', dashed: true, label: '+ $1,000 gift', labelSide: 'above-right', labelAt: 0.75 },
    { kind: 'line', points: [[0, 9100], [70, 0]], color: 'green', label: '$130 a day', labelSide: 'above-right', labelAt: 0.12 },
    { kind: 'point', at: [34, 3240], label: '34 days', labelSide: 'below-left', color: 'blue' },
    { kind: 'point', at: [39, 3790], label: '39 days', labelSide: 'above-right', color: 'orange' },
    { kind: 'point', at: [30, 5200], label: '30 days', labelSide: 'above-right', color: 'green' },
  ],
  caption:
    'The gift shifts the constraint up without changing its slope: only an income effect (more free days). The wage rise makes it steeper: here the substitution effect wins (fewer free days).',
};

const TWO_GOODS: Graph = {
  type: 'plot',
  title: 'Budget constraint: €100, p_x = €5, p_y = €10',
  x: { label: 'Good x', max: 21, ticks: [0, 5, 10, 15, 20] },
  y: { label: 'Good y', max: 12, ticks: [0, 2, 4, 6, 8, 10, 12] },
  elements: [
    { kind: 'area', points: [[0, 0], [0, 10], [20, 0]], color: 'gray', label: 'Feasible set', labelAt: [5, 2.5] },
    { kind: 'line', points: [[0, 10], [20, 0]], color: 'blue', label: 'y = 10 − ½x', labelSide: 'above-right', labelAt: 0.45 },
    { kind: 'point', at: [0, 10], label: 'All on y: 10', labelSide: 'right', color: 'blue' },
    { kind: 'point', at: [20, 0], color: 'blue' },
    { kind: 'text', at: [15.2, 0.45], text: 'All on x: 20', color: 'blue' },
  ],
  caption: 'The slope, −p_x / p_y = −½, is minus the MRT: giving up one unit of y buys two units of x.',
};

/** For questions: without the equation on the line. */
const TWO_GOODS_QUESTION: Graph = {
  ...TWO_GOODS,
  elements: [
    { kind: 'area', points: [[0, 0], [0, 10], [20, 0]], color: 'gray', label: 'Feasible set', labelAt: [5, 2.5] },
    { kind: 'line', points: [[0, 10], [20, 0]], color: 'blue' },
    { kind: 'point', at: [0, 10], label: 'All on y: 10', labelSide: 'right', color: 'blue' },
    { kind: 'point', at: [20, 0], color: 'blue' },
    { kind: 'text', at: [15.2, 0.45], text: 'All on x: 20', color: 'blue' },
  ],
};

const SUBSTITUTES: Graph = {
  type: 'plot',
  title: 'Perfect substitutes (sketch)',
  aspect: 0.65,
  x: { label: 'Nights out', max: 7 },
  y: { label: 'Nights gaming', max: 7 },
  elements: [
    { kind: 'line', points: [[0, 2], [2, 0]], color: 'purple' },
    { kind: 'line', points: [[0, 4], [4, 0]], color: 'purple' },
    { kind: 'line', points: [[0, 6], [6, 0]], color: 'purple', label: 'Higher utility', labelSide: 'above-right', labelAt: 0.5 },
  ],
  caption: 'With one-to-one substitutes, indifference curves are straight lines, and the best choice is often a corner: all on the cheaper good.',
};

/** For questions: without naming the kind of preferences. */
const SUBSTITUTES_QUESTION: Graph = { ...SUBSTITUTES, title: 'Indifference curves (sketch)' };

const COMPLEMENTS: Graph = {
  type: 'plot',
  title: 'Perfect complements (sketch)',
  aspect: 0.65,
  x: { label: 'Left shoes', max: 4.5, ticks: [0, 1, 2, 3, 4] },
  y: { label: 'Right shoes', max: 4.5, ticks: [0, 1, 2, 3, 4] },
  elements: [
    { kind: 'line', points: [[0, 0], [4.4, 4.4]], color: 'gray', dashed: true },
    { kind: 'line', points: [[1, 4.4], [1, 1], [4.4, 1]], color: 'purple' },
    { kind: 'line', points: [[2, 4.4], [2, 2], [4.4, 2]], color: 'purple' },
    { kind: 'line', points: [[3, 4.4], [3, 3], [4.4, 3]], color: 'purple' },
  ],
  caption: 'L-shaped indifference curves: an extra right shoe on its own adds nothing. The corners lie on the line where the goods come in pairs.',
};

/** For questions: without naming the kind of preferences or the goods. */
const COMPLEMENTS_QUESTION: Graph = {
  ...COMPLEMENTS,
  title: 'Indifference curves (sketch)',
  x: { label: 'Good x', max: 4.5, ticks: [0, 1, 2, 3, 4] },
  y: { label: 'Good y', max: 4.5, ticks: [0, 1, 2, 3, 4] },
  caption: 'Perfect complements, such as left and right shoes: an extra unit of one good alone adds nothing. The corners lie on the line where the goods come in pairs.',
};

export const w2: WeekContent = {
  topic: {
    id: 'w2-scarcity-wellbeing',
    week: 1,
    title: 'Scarcity, wellbeing and working hours',
    summary:
      'The constrained choice model: preferences (indifference curves, MRS), the feasible set (budget constraint, MRT), the best choice where MRS = MRT, and how income and substitution effects explain working hours over time, across countries and between men and women.',
    keyPoints: [
      'A good is scarce if it is valued and has an opportunity cost. Choosing hours of work is a problem of scarcity: more free time means less consumption.',
      'Indifference curves join combinations with equal utility. They slope down, do not cross, higher ones mean more utility, and they get flatter to the right (diminishing MRS).',
      'The marginal rate of substitution (MRS) is the trade-off you are willing to make: the absolute slope of the indifference curve.',
      'The budget constraint c = w(24 − t) bounds the feasible set. Its absolute slope, the marginal rate of transformation (MRT), equals the wage: the opportunity cost of an hour of free time.',
      'In a constrained choice problem the best choice is on the feasible frontier where MRS = MRT: the indifference curve is tangent to the budget constraint.',
      'Lecture: with a utility function, MRS = MU_x / MU_y; with two goods and prices, MRT = p_x / p_y, so the best choice satisfies MU_x / MU_y = p_x / p_y. Perfect substitutes often give a corner solution; perfect complements are only useful in fixed combinations.',
      'A wage rise has an income effect (more free time) and a substitution effect (free time is dearer, so less of it). Hours fall if the income effect dominates. Unearned income has only an income effect.',
      'The model helps explain rising hours before 1870 and falling hours in the 20th century; the Veblen effect links inequality to longer hours; a gender wage gap can produce a gender division of paid and unpaid work.',
      'The model is a simplification: people behave "as if" they optimise through trial and error; culture, politics and employers also shape hours.',
    ],
    sections: [
      {
        heading: 'A problem of scarcity',
        paragraphs: [
          'During the 20th century, American workers\' real hourly earnings rose more than sixfold, while their annual working time fell by a little over a third: they took about four times as much annual earnings and just under a fifth more free time. Countries differ: South Korea and France have similar incomes, but French workers have much more free time.',
          'Karim, a new graduate, can earn €30 an hour. With w the wage and h hours of work, his daily income is y = wh, a straight line with slope 30. He cares about consumption (what his income buys) and free time. A good is scarce if it is valued and there is an opportunity cost of getting more of it: both consumption and free time are scarce for Karim.',
        ],
      },
      {
        heading: 'Preferences and indifference curves',
        paragraphs: [
          'Economists call anything people value and want more of a "good", including free time or clean air. Preferences describe how a person values each possible outcome. Utility is a numerical indicator of that value: outcomes with higher utility are chosen over lower ones when both are feasible. Only the ranking matters, not the actual numbers.',
          'An indifference curve joins all combinations that give the same utility. For Karim, 15 hours of free time and €540 of consumption (A) are as good as 16 hours and €446 (E), 17 hours and €376, and so on down to 20 hours and €250 (D). Typical assumptions: indifference curves slope downward (trade-offs), higher curves mean higher utility, they are smooth, they do not cross, and they become flatter to the right.',
          'The marginal rate of substitution (MRS) is the trade-off a person is willing to make: the amount of consumption they would give up for one more hour of free time while keeping utility constant. It is the absolute value of the slope of the indifference curve. At A, Karim would give up €94 for an extra hour (MRS 94); at 19 hours and €282, only €32. The MRS falls as free time becomes plentiful relative to consumption (diminishing MRS, or convex preferences: mixtures are preferred to extremes).',
          'A utility function u(t, c) describes preferences mathematically; indifference curves are its contour lines, like contours on a map. Marginal utility is the extra utility from one more unit of a good, and the MRS equals the ratio of the marginal utilities (marginal utility of free time divided by that of consumption).',
        ],
      },
      {
        heading: 'Lecture: utility functions and marginal utility',
        paragraphs: [
          'The lecture lists four properties of standard indifference curves: they slope downward; they are smooth, convex and continuous; they do not cross; and they get flatter to the right.',
          'A common example is the Cobb-Douglas utility function U(x, y) = x^α · y^β. It gives convex indifference curves and represents goods that are imperfect substitutes. The marginal utility of a good is the extra utility from one more unit of it, holding the other good constant (the partial derivative): MU_x = αx^(α−1) · y^β and MU_y = βx^α · y^(β−1). The MRS is the ratio of the marginal utilities: MRS = MU_x / MU_y = αy / (βx).',
          'Karim\'s preferences are described by U(t, c) = (t − 6)² · (c − 45), with t hours of free time and c consumption. The points 15 h and €540, 16 h and €446, 17 h and €376, 18 h and €323, 19 h and €282, and 20 h and €250 all give a utility of about 40,095, so they lie on one indifference curve. His marginal utilities are MU_t = 2(t − 6)(c − 45) and MU_c = (t − 6)², so MRS = MU_t / MU_c = 2(c − 45) / (t − 6).',
          'Arc and point MRS: moving from 15 to 16 hours, Karim gives up 540 − 446 = €94, an arc MRS of 94 (Δc/Δt between two points). The point MRS at 15 hours and €540 is 2 × 495 / 9 = 110: the slope of the tangent to the indifference curve at that point. Because the curve is convex, the tangent flattens as free time increases, so the MRS diminishes: at 20 hours and €250 it is 2 × 205 / 14 ≈ 29.',
        ],
      },
      {
        heading: 'Lecture: perfect substitutes and perfect complements',
        paragraphs: [
          'Not all preferences give smooth, bowed indifference curves. With perfect one-to-one substitutes (the lecture\'s example: nights out and nights playing a video game), indifference curves are straight lines. The best choice is then often a corner solution: you spend all your money on the cheaper good.',
          'With perfect complements, goods only give utility in a fixed combination: one right shoe and one left shoe make a pair, and an extra right shoe on its own adds nothing. The indifference curves are L-shaped, with their corners on the line where the two goods are in the right proportion.',
        ],
        graphs: [
          SUBSTITUTES,
          COMPLEMENTS,
        ],
      },
      {
        heading: 'The feasible set and the budget constraint',
        paragraphs: [
          'If Karim takes t hours of free time, he works 24 − t hours, so his maximum consumption is c = w(24 − t): his budget constraint. At €30 an hour it is c = 30(24 − t), a downward-sloping line with slope −30. Points above it are not feasible; points on or below it form the feasible set. Points below it are feasible but wasteful: he could have more of one good without giving up the other. The budget constraint is the feasible frontier.',
          'The marginal rate of transformation (MRT) is the rate at which one good can be turned into the other along the frontier: here the wage, €30 per hour. It is also the opportunity cost of an hour of free time. If the wage rose to €35, the constraint would become steeper (slope −35).',
          'So there are two trade-offs: the MRS, which Karim is willing to make (slope of the indifference curve), and the MRT, which he is constrained to make (slope of the frontier).',
        ],
        graphs: [
          KARIM_FEASIBLE,
        ],
      },
      {
        heading: 'Lecture: the budget constraint with two goods',
        paragraphs: [
          'With income M spent on two goods x and y at prices p_x and p_y, the budget constraint is M = p_x · x + p_y · y. It is the feasible frontier; everything on or inside it is the feasible set. Example: M = €100, p_x = €5 and p_y = €10 give 100 = 5x + 10y, or y = 10 − ½x. The slope is dy/dx = −½ = −p_x / p_y.',
          'The absolute value of this slope is the MRT: the rate at which you can trade one good for the other in the market. The best choice is on the highest attainable indifference curve, where MRS = MRT: your willingness to give up y for x equals your ability to trade y for x, so MU_x / MU_y = p_x / p_y.',
          'For Karim, the MRT is dc/dt: the wage (€30, or €45 after a rise). The lecture adds two assumptions behind his model: he does not care about the future, so he saves nothing, and he cannot borrow, so his spending cannot exceed his earnings. In the summer job example, consumption is C = 90(70 − t) and the best choice satisfies MU_t / MU_c = w.',
        ],
        graphs: [
          TWO_GOODS,
        ],
      },
      {
        heading: 'Decision-making under scarcity: MRS = MRT',
        paragraphs: [
          'Karim moves to ever higher indifference curves within his feasible set until he reaches the highest one he can attain: point E, where an indifference curve is tangent to the budget constraint. There he takes 17 hours of free time, works 7 hours and consumes €210.',
          'At E the MRS equals the MRT (30). At points with little free time the MRS is above the MRT (at 9.5 hours of free time it is 223), so he would rather have more free time; with a lot of free time it is below the MRT (at 21.9 hours it is 2), so he would rather work more.',
          'This is a constrained choice problem: choose values to achieve an objective (maximise utility) subject to a constraint (the feasible frontier). The solution is a point on the frontier where MRS = MRT, called the first-order condition. The same method recurs throughout the course.',
        ],
        graphs: [
          KARIM_CHOICE,
        ],
      },
      {
        heading: 'Wage rises: income and substitution effects',
        paragraphs: [
          'When Karim\'s wage rises from €30 to €45, the budget constraint pivots outward around the point (24, 0) and becomes steeper (slope −45). His feasible set expands and he reaches a higher indifference curve at F: 17 hours 20 minutes of free time and €300 of consumption. He works 20 minutes less and is better off. With other preferences he might have worked more.',
          'A wage rise has two effects. The income effect: the feasible set expands, so he can afford more of everything, including free time; on its own this raises free time. The substitution effect: the opportunity cost of free time rises, so he substitutes consumption for free time; on its own this lowers free time. The overall effect depends on which is larger. Utility always rises.',
          'Summer job example (70 days, $90 a day, c = 90(70 − d)): the best plan is 34 free days and $3,240. An unexpected gift of $1,000 shifts the constraint up without changing its slope: only an income effect, so the student takes more free days (39). A wage rise to $130 instead leads to 30 free days and $5,200: here the substitution effect outweighs the income effect.',
          'Decomposition: the income effect is the move from the original choice to the choice the person would make at the new utility level if the opportunity cost had not changed; the substitution effect is the remaining move along the new indifference curve caused by the higher opportunity cost. With typical indifference curves the substitution effect on free time is always negative, and for most goods the income effect is positive or zero. People with flexible time (students) may respond strongly to wages; people with heavy domestic duties respond less.',
        ],
        graphs: [
          WAGE_RISE,
          SUMMER_JOB,
        ],
      },
      {
        heading: 'Is this a good model?',
        paragraphs: [
          'People do not calculate MRS and MRT. But like an expert billiards player who plays "as if" knowing the physics, people try out choices, learn from regret and adopt rules of thumb, so behaviour can come close to what the model predicts.',
          'The model holds other things equal (ceteris paribus): career concerns, children and childcare are left out, so conclusions hold only if those things do not change. For groups, it can describe a representative worker with typical preferences and the average wage. In reality employers often set hours and laws cap them (35-39 hours a week in Belgium and France, 48 in Mexico), but workers can influence hours as voters and union members, and through which jobs they choose. Culture and politics matter too.',
        ],
      },
      {
        heading: 'Explaining working hours over time',
        paragraphs: [
          'The average British worker worked 266 days in 1600 and 318 in 1870: as wages rose, hours rose too. Before 1870, with low consumption, the substitution effect (each hour earned more) outweighed the income effect. In the 20th century, with much higher consumption, people valued free time more (a higher MRS), so the income effect of rising wages dominated and hours fell, as in the US between 1900 and 2020, when both goods and free time per day increased.',
          'In 1930 Keynes predicted that technology would make people about eight times better off within 100 years and that 15 hours of work a week would suffice. Technology roughly met his forecast, but hours fell far less: he underestimated the preference for working and consuming. Over a whole lifetime, work matters ever less: one estimate puts lifetime leisure at a quarter of lifetime work hours in 1880, above work hours by 1995, and three times work hours by 2040.',
        ],
      },
      {
        heading: 'Hours, inequality and the Veblen effect',
        paragraphs: [
          'Hours fell everywhere in the 20th century but unevenly: in the Netherlands from the equivalent of 62 to under 27 hours a week (−58%), in the US by only 33%. In the US and Sweden, hours rose slightly at the end of the century.',
          'Consumption also signals social status: conspicuous consumption. The Veblen effect is the negative effect on others of status consumption by the rich: others work longer to keep up. Across ten countries over the 20th century, a higher income share for the richest 1% went with longer average hours, and falling inequality with falling hours (Sweden moved from most unequal and longest-working to among the most equal with the most free time). Luxury consumption by the rich thus acts as a public bad. When Norway put tax records online, the gap in happiness between rich and poor widened.',
          'Also important: the extension of voting rights early in the 20th century, after which unions and parties pushed for shorter hours.',
        ],
      },
      {
        heading: 'Gender and working time',
        paragraphs: [
          'In 30 higher-income countries, working-age women average 3 hours 38 minutes a day of paid work or study, men 5 hours 18 minutes. The gender wage gap alone seems unlikely to explain this. Big differences appear when people have children: women\'s earnings fall permanently after the first child (a "child penalty" from 21% in Denmark to 44% in the UK and over 60% in Germany), men\'s hardly. Everywhere, men do more paid and women more unpaid work: a gender division of labour.',
          'Household model: Ana and Luis share consumption and total work equally and need 14 hours of domestic work a day, so their budget constraint is c = w(34 − t). At $30 each, they each do 7 hours of domestic work and 6 of paid work, with $360 of consumption between them.',
          'If Ana can only earn $17 and Luis can do at most 8 paid hours, the budget constraint is kinked: slope −30 up to 8 paid hours (point K), then −17. The household now chooses 10 paid hours in total: Luis 8 paid and 4 domestic, Ana 2 paid and 10 domestic, with $274 of consumption. The lower wage cuts Ana\'s paid hours and total paid work. The substitution effect dominates because the income effect is small (Luis\'s earnings are unchanged). The model does not explain why women work more hours in total; that needs differences in power within households, preferences or gender norms.',
        ],
      },
      {
        heading: 'Differences between countries',
        paragraphs: [
          'Using disposable income per hour worked as the wage (2020): the US had a wage of about $31, 19.2 hours of daily free time and $150 of daily consumption; the Netherlands $28, 20.2 hours and $107; South Korea $14.05 and Slovakia $13.85, with 18.8 and 19.7 hours of free time; Mexico $8.18 with 18.2 hours.',
          'If differences were only due to wages, similar wages should give similar choices. But Koreans took almost an hour less free time than Slovaks at almost the same wage, so preferences must differ. Dutch workers have less consumption and more free time than Americans; their indifference curves would have to cross, so they cannot have the same preferences: the Dutch value free time more (a steeper indifference curve). Preferences differ with inequality, women\'s participation, culture and support for childcare.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Scarcity', definition: 'A good is scarce if it is valued and there is an opportunity cost of getting more of it.' },
      { term: 'Good', definition: 'Anything a person values and would like more of, including free time or clean air.' },
      { term: 'Preferences', definition: 'How a person values each possible outcome of a choice, relative to the others.' },
      { term: 'Utility', definition: 'A numerical indicator of the value of an outcome; higher-utility outcomes are chosen when feasible.' },
      { term: 'Indifference curve', definition: 'All combinations of goods that give the same utility.' },
      { term: 'Marginal rate of substitution (MRS)', definition: 'The trade-off a person is willing to make between two goods: the absolute slope of the indifference curve.' },
      { term: 'Convex preferences', definition: 'Indifference curves get flatter to the right (diminishing MRS): mixtures are preferred to extremes.' },
      { term: 'Marginal utility', definition: 'The extra utility from a one-unit increase in a good.' },
      { term: 'Cobb-Douglas utility function', definition: 'U(x, y) = x^α · y^β: convex indifference curves, imperfect substitutes; MRS = αy / (βx).' },
      { term: 'Arc vs point MRS', definition: 'The trade-off between two points on an indifference curve (Δy/Δx) versus the slope of the tangent at one point (MU_x / MU_y).' },
      { term: 'Perfect substitutes', definition: 'Goods that can replace each other at a fixed rate: straight-line indifference curves, often a corner solution.' },
      { term: 'Perfect complements', definition: 'Goods that only give utility in fixed combinations, like left and right shoes: L-shaped indifference curves.' },
      { term: 'Corner solution', definition: 'A best choice at the end of the budget constraint, spending everything on one good.' },
      { term: 'Budget constraint', definition: 'All combinations of goods that exactly use up one\'s resources, e.g. c = w(24 − t).' },
      { term: 'Feasible set / frontier', definition: 'All attainable combinations; the frontier is its upper boundary.' },
      { term: 'Marginal rate of transformation (MRT)', definition: 'How much of one good must be given up for one more unit of the other: the absolute slope of the feasible frontier.' },
      { term: 'Constrained choice problem', definition: 'Choosing to achieve an objective (e.g. maximum utility) subject to a constraint.' },
      { term: 'First-order condition', definition: 'The condition at the best choice; here MRS = MRT on the frontier.' },
      { term: 'Income effect', definition: 'The effect of a change in income (a larger or smaller feasible set) on the amount chosen of a good.' },
      { term: 'Substitution effect', definition: 'The effect of a change in a good\'s relative price (opportunity cost) on the amount chosen, keeping utility constant.' },
      { term: 'Representative worker', definition: 'A worker with typical preferences and the average wage, used to model a group.' },
      { term: 'Conspicuous consumption', definition: 'Buying goods and services to display one\'s social and economic status.' },
      { term: 'Veblen effect', definition: 'The negative effect on others of status consumption by the rich, leading them to work and consume more.' },
      { term: 'Gender division of labour', definition: 'How men and women differ in how they spend paid and unpaid work time.' },
      { term: 'Disposable income', definition: 'What a household can spend after taxes and transfers without borrowing or using savings.' },
    ],
    readings: ['The CORE Econ Team (2023). The Economy 2.0: Microeconomics, Unit 3: Doing the best you can: Scarcity, wellbeing, and working hours.'],
  },

  basics: {
    id: 'w2-basics',
    title: 'Scarcity and choice',
    description: 'Week 1 · Preferences, budget constraints, MRS = MRT',
    lessons: [
      {
        id: 'w2-b1',
        title: 'Preferences and indifference curves',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b1-01',
            type: 'choice',
            prompt: 'What is an indifference curve?',
            options: [
              'All combinations of goods that give the same utility',
              'All combinations of goods a person can afford',
              'All combinations of goods that cost the same amount',
              'All combinations a person would never choose',
            ],
            answer: 0,
          },
          {
            id: 'w2b1-02',
            type: 'multi',
            prompt: 'Which are typical assumptions about indifference curves?',
            options: [
              'They slope downward',
              'Higher curves mean higher utility',
              'They do not cross',
              'They become flatter to the right',
              'They are straight lines',
              'They can cross when preferences change',
            ],
            answers: [0, 1, 2, 3],
          },
          {
            id: 'w2b1-03',
            type: 'choice',
            prompt: 'What does the marginal rate of substitution (MRS) measure?',
            options: [
              'The trade-off a person is willing to make between two goods',
              'The trade-off a person is forced to make by their budget',
              'The total utility a person gets from a combination of goods',
              'The price of one good expressed in terms of the other good',
            ],
            answer: 0,
          },
          {
            id: 'w2b1-04',
            type: 'choice',
            prompt: 'Karim is indifferent between 15 hours of free time with €540 and 16 hours with €446. What is his MRS at the first point (per whole hour)?',
            options: ['94', '446', '540', '1'],
            answer: 0,
            explanation: 'He would give up 540 − 446 = €94 of consumption for one more hour of free time.',
          },
          {
            id: 'w2b1-05',
            type: 'truefalse',
            statement: 'As a person gets more free time and less consumption along an indifference curve, their MRS usually rises.',
            answer: false,
            explanation: 'It falls: with plenty of free time and little consumption, they will give up less consumption for an extra hour. The curve gets flatter (diminishing MRS).',
          },
          {
            id: 'w2b1-06',
            type: 'choice',
            prompt: 'Why can two indifference curves of the same person not cross?',
            options: [
              'The crossing point would have two different utility levels',
              'Indifference curves always run parallel to each other',
              'A person can only have one indifference curve in total',
              'Crossing curves would mean the goods are not scarce',
            ],
            answer: 0,
          },
          {
            id: 'w2b1-07',
            type: 'choice',
            prompt: 'What does it mean that only the ranking of utility matters?',
            options: [
              'We only need to know which combinations are preferred to which',
              'Utility numbers measure happiness exactly in units of pleasure',
              'Two people with the same utility number are equally happy',
              'Utility can only be measured by asking about money',
            ],
            answer: 0,
          },
          {
            id: 'w2b1-08',
            type: 'fill',
            text: 'Preferences with diminishing MRS, where mixtures are preferred to extremes, are called ___ preferences.',
            options: ['convex', 'linear', 'concave', 'constant'],
            answer: 'convex',
          },
        ],
      },
      {
        id: 'w2-b2',
        title: 'The budget constraint and feasible set',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b2-01',
            type: 'choice',
            prompt: 'Karim earns €30 an hour. With t hours of free time per day, what is his budget constraint?',
            options: ['c = 30(24 − t)', 'c = 30t', 'c = 24 − 30t', 'c = 30 + 24t'],
            answer: 0,
          },
          {
            id: 'w2b2-02',
            type: 'choice',
            context: 'Karim earns €30 an hour, so with t hours of free time a day he can consume c = 30(24 − t).',
            prompt: 'With that budget constraint, what is his maximum consumption if he takes 16 hours of free time?',
            options: ['€240', '€480', '€720', '€160'],
            answer: 0,
            explanation: '30 × (24 − 16) = 30 × 8 = €240.',
          },
          {
            id: 'w2b2-03',
            type: 'choice',
            context: 'Karim earns €30 an hour, so with t hours of free time a day he can consume c = 30(24 − t).',
            prompt: 'What is the marginal rate of transformation (MRT) between free time and consumption here?',
            options: ['The wage: €30 per hour', 'The MRS at his chosen point', '24 hours per day', 'Total income divided by 24'],
            answer: 0,
          },
          {
            id: 'w2b2-04',
            type: 'match',
            prompt: 'Match the concept to where you find it on the diagram',
            pairs: [
              ['MRS', 'Slope of the indifference curve'],
              ['MRT', 'Slope of the feasible frontier'],
            ],
          },
          {
            id: 'w2b2-05',
            type: 'truefalse',
            statement: 'A point below the budget constraint is not feasible.',
            answer: false,
            explanation: 'It is feasible but wasteful: more of one good would be possible without giving up the other.',
          },
          {
            id: 'w2b2-06',
            type: 'choice',
            prompt: 'What is the opportunity cost of one hour of free time for a worker?',
            options: [
              'The consumption the wage for that hour would buy',
              'Nothing, since free time does not cost any money',
              'The utility of the hour of free time itself',
              'The worker\'s total daily income',
            ],
            answer: 0,
          },
          {
            id: 'w2b2-07',
            type: 'choice',
            prompt: 'The wage rises. How does the budget constraint (free time on the horizontal axis) change?',
            options: [
              'It pivots outward around (24, 0) and gets steeper',
              'It shifts up in parallel without changing slope',
              'It pivots inward and gets flatter',
              'It does not change, only preferences do',
            ],
            answer: 0,
          },
          {
            id: 'w2b2-08',
            type: 'fill',
            text: 'A good is ___ if it is valued and there is an opportunity cost of getting more of it.',
            options: ['scarce', 'free', 'inferior', 'public'],
            answer: 'scarce',
          },
        ],
      },
      {
        id: 'w2-b3',
        title: 'The best choice: MRS = MRT',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b3-01',
            type: 'choice',
            prompt: 'Where is the utility-maximising choice in the constrained choice model?',
            options: [
              'On the frontier where the indifference curve is tangent to it',
              'At the point on the frontier with the most consumption',
              'Anywhere inside the feasible set',
              'Where the indifference curve crosses the frontier twice',
            ],
            answer: 0,
          },
          {
            id: 'w2b3-02',
            type: 'fill',
            text: 'At the best feasible choice, MRS = ___.',
            options: ['MRT', 'utility', 'zero', 'income'],
            answer: 'MRT',
          },
          {
            id: 'w2b3-03',
            type: 'choice',
            prompt: 'At a point on the frontier, the MRS is 105 and the MRT is 30. What should the person do?',
            options: [
              'Take more free time: they value it more than it costs',
              'Take less free time: it costs more than they value it',
              'Stay put: this is already the best choice',
              'Move inside the feasible set',
            ],
            answer: 0,
          },
          {
            id: 'w2b3-04',
            type: 'choice',
            prompt: 'At €30 an hour, Karim chooses 17 hours of free time. How much does he work and consume?',
            options: ['7 hours, €210', '17 hours, €510', '7 hours, €30', '8 hours, €240'],
            answer: 0,
            explanation: '24 − 17 = 7 hours of work; 7 × 30 = €210.',
          },
          {
            id: 'w2b3-05',
            type: 'choice',
            prompt: 'What is a constrained choice problem?',
            options: [
              'Choosing to achieve an objective subject to a constraint',
              'Choosing randomly when there are too many options',
              'Choosing what others prefer when you have no preferences',
              'Choosing without any limits on what is feasible',
            ],
            answer: 0,
          },
          {
            id: 'w2b3-06',
            type: 'truefalse',
            statement: 'The model assumes that workers actually calculate their MRS and MRT.',
            answer: false,
            explanation: 'People behave "as if" they do, through trial and error and rules of thumb, like an expert billiards player.',
          },
          {
            id: 'w2b3-07',
            type: 'multi',
            prompt: 'Which factors does the basic model hold constant (ceteris paribus) or leave out?',
            options: [
              'Career concerns',
              'Children and childcare',
              'Hours set by employers or by law',
              'The wage',
              'Preferences between consumption and free time',
            ],
            answers: [0, 1, 2],
          },
        ],
      },
      {
        id: 'w2-b4',
        title: 'Income and substitution effects',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b4-01',
            type: 'match',
            prompt: 'Match the effect of a wage rise to its direction for free time',
            pairs: [
              ['Income effect', 'More free time'],
              ['Substitution effect', 'Less free time'],
            ],
          },
          {
            id: 'w2b4-02',
            type: 'choice',
            prompt: 'Why does a wage rise have a substitution effect?',
            options: [
              'It raises the opportunity cost of free time',
              'It makes the worker able to afford more of everything',
              'It changes the worker\'s preferences',
              'It reduces the worker\'s total income',
            ],
            answer: 0,
          },
          {
            id: 'w2b4-03',
            type: 'choice',
            prompt: 'A student receives a gift of $1,000. Which effects does this have on their free time?',
            options: [
              'Only an income effect',
              'Only a substitution effect',
              'Both an income and a substitution effect',
              'Neither, since the wage is unchanged',
            ],
            answer: 0,
            explanation: 'The budget constraint shifts up but keeps its slope: the opportunity cost of time is unchanged.',
          },
          {
            id: 'w2b4-04',
            type: 'choice',
            prompt: 'After a wage rise, a worker chooses fewer hours of work. What does this show?',
            options: [
              'The income effect outweighed the substitution effect',
              'The substitution effect outweighed the income effect',
              'There was no substitution effect at all',
              'The worker\'s utility fell after the wage rise',
            ],
            answer: 0,
          },
          {
            id: 'w2b4-05',
            type: 'truefalse',
            context: 'A worker chooses how many hours of free time to take; every hour of work earns the wage, which pays for consumption.',
            statement: 'In this model, a wage rise always raises the worker\'s utility.',
            answer: true,
            explanation: 'The feasible set expands, so a higher indifference curve can be reached, whatever happens to hours.',
          },
          {
            id: 'w2b4-06',
            type: 'choice',
            prompt: 'Who is likely to have a small substitution effect from a wage change?',
            options: [
              'Someone with many domestic responsibilities',
              'A student with a flexible summer schedule',
              'Someone who has no other demands on their time',
              'Anyone whose wage changes by a large amount',
            ],
            answer: 0,
          },
          {
            id: 'w2b4-07',
            type: 'choice',
            prompt: 'How does the model explain falling working hours in the 20th century?',
            options: [
              'Richer workers valued free time more, so the income effect dominated',
              'Wages fell, so the substitution effect led to more free time',
              'The substitution effect of rising wages disappeared',
              'Preferences played no role, only laws did',
            ],
            answer: 0,
          },
          {
            id: 'w2b4-08',
            type: 'choice',
            prompt: 'British workers worked 266 days in 1600 and 318 in 1870, as wages rose. Which effect dominated?',
            options: [
              'The substitution effect',
              'The income effect',
              'The Veblen effect',
              'Neither, wages did not matter',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w2-b5',
        title: 'Lecture: utility functions and prices',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b5-01',
            type: 'choice',
            prompt: 'Karim\'s utility is U(t, c) = (t − 6)² · (c − 45). What is his utility at 15 hours of free time and €540?',
            options: ['40,095', '4,455', '44,550', '40,500'],
            answer: 0,
            explanation: '(15 − 6)² × (540 − 45) = 81 × 495 = 40,095.',
          },
          {
            id: 'w2b5-02',
            type: 'choice',
            prompt: 'For U(t, c) = (t − 6)² · (c − 45), what is the marginal utility of consumption, MU_c?',
            options: ['(t − 6)²', '2(t − 6)(c − 45)', '(c − 45)', '2(t − 6)'],
            answer: 0,
            explanation: 'Holding t constant, utility rises by (t − 6)² for each extra euro of consumption.',
          },
          {
            id: 'w2b5-03',
            type: 'choice',
            prompt: 'With MU_t = 2(t − 6)(c − 45) and MU_c = (t − 6)², what is Karim\'s MRS = MU_t / MU_c?',
            options: ['2(c − 45) / (t − 6)', '(t − 6) / (2(c − 45))', '2(t − 6)(c − 45)', '(c − 45) / (t − 6)²'],
            answer: 0,
          },
          {
            id: 'w2b5-04',
            type: 'match',
            prompt: 'Match the type of preferences to its description',
            pairs: [
              ['Cobb-Douglas utility', 'Convex curves, imperfect substitutes'],
              ['Perfect substitutes', 'Straight lines, often a corner solution'],
              ['Perfect complements', 'L-shaped curves, fixed combinations'],
            ],
          },
          {
            id: 'w2b5-05',
            type: 'truefalse',
            statement: 'With perfect complements such as left and right shoes, an extra right shoe on its own adds no utility.',
            answer: true,
          },
          {
            id: 'w2b5-06',
            type: 'choice',
            prompt: 'Income is €100, p_x = €5 and p_y = €10. What is the budget constraint, solved for y?',
            options: ['y = 10 − ½x', 'y = 20 − 2x', 'y = 10 − 2x', 'y = 20 − ½x'],
            answer: 0,
            explanation: '100 = 5x + 10y, so y = 10 − ½x.',
          },
          {
            id: 'w2b5-07',
            type: 'choice',
            context: 'Income is €100, p_x = €5 and p_y = €10, so the budget constraint is y = 10 − ½x.',
            graph: TWO_GOODS_QUESTION,
            prompt: 'What is the MRT in that example?',
            options: ['½, the price ratio p_x / p_y', '2, the price ratio p_y / p_x', '10, income divided by p_y', '20, income divided by p_x'],
            answer: 0,
            explanation: 'The MRT is the absolute slope of the budget constraint, which equals the price ratio p_x / p_y.',
          },
          {
            id: 'w2b5-08',
            type: 'fill',
            text: 'At the best choice with two goods, MU_x / MU_y = ___.',
            options: ['p_x / p_y', 'p_y / p_x', 'M / p_y', 'x / y'],
            answer: 'p_x / p_y',
          },
        ],
      },
      {
        id: 'w2-b6',
        title: 'Graphs: budgets and choices',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2b6-01',
            type: 'choice',
            graph: KARIM_PQR,
            prompt: 'Which point is feasible but wasteful?',
            options: ['P', 'Q', 'R', 'None of them'],
            answer: 0,
            explanation: 'P lies below the constraint: Karim could have more of one good without giving up the other. Q is on the frontier; R lies above it, so it is not feasible.',
          },
          {
            id: 'w2b6-02',
            type: 'choice',
            graph: KARIM_CHOICE_QUESTION,
            prompt: 'What is true at point E?',
            options: ['MRS = MRT: the curve just touches the line', 'MRS > MRT: he would like more free time', 'MRS < MRT: he would like to work more', 'E lies inside the feasible set'],
            answer: 0,
          },
          {
            id: 'w2b6-03',
            type: 'choice',
            graph: WAGE_RISE,
            prompt: 'How does the budget constraint change when the wage rises from €30 to €45?',
            options: ['It pivots around (24, 0) and gets steeper', 'It shifts out parallel to the old line', 'It pivots around the consumption axis', 'It stays the same; only the choice moves'],
            answer: 0,
            explanation: 'With 24 hours of free time he earns nothing at any wage, so that point stays; every hour of work now buys €45 instead of €30.',
          },
          {
            id: 'w2b6-04',
            type: 'choice',
            graph: SUMMER_JOB,
            prompt: 'The $1,000 gift moves the budget constraint up without changing its slope. Which effect does that create?',
            options: ['Only an income effect', 'Only a substitution effect', 'Both effects, in opposite directions', 'Neither effect'],
            answer: 0,
            explanation: 'The opportunity cost of a free day is unchanged ($90), so there is no substitution effect; the student takes more free days (39).',
          },
          {
            id: 'w2b6-05',
            type: 'choice',
            graph: TWO_GOODS_QUESTION,
            prompt: 'What is the slope of this budget constraint, and what does it mean?',
            options: ['−½: one unit of y buys two of x', '−2: one unit of x buys two of y', '−10: income divided by p_y', '−20: income divided by p_x'],
            answer: 0,
          },
          {
            id: 'w2b6-06',
            type: 'choice',
            graph: COMPLEMENTS_QUESTION,
            prompt: 'What kind of preferences do these L-shaped indifference curves show?',
            options: ['Perfect complements', 'Perfect substitutes', 'Quasi-linear preferences', 'Diminishing MRS'],
            answer: 0,
          },
          {
            id: 'w2b6-07',
            type: 'truefalse',
            graph: SUBSTITUTES_QUESTION,
            statement: 'With straight-line indifference curves like these, the best choice is often a corner solution.',
            answer: true,
            explanation: 'If the goods are perfect substitutes, you spend everything on the cheaper one.',
          },
        ],
      },
    ],
  },

  advanced: {
    id: 'w2-advanced',
    title: 'Scarcity and choice: analysis',
    description: 'Week 1 · Calculations and explanations of hours',
    lessons: [
      {
        id: 'w2-a1',
        title: 'Working with the model',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2a1-01',
            type: 'choice',
            prompt: 'A student has 70 days and can earn $90 a day. If they take 34 free days, how much do they earn?',
            options: ['$3,240', '$3,060', '$6,300', '$2,970'],
            answer: 0,
            explanation: '(70 − 34) × 90 = 36 × 90 = $3,240.',
          },
          {
            id: 'w2a1-02',
            type: 'choice',
            context: 'A student has 70 days and can earn $90 a day. With 34 free days, they earn $3,240.',
            prompt: 'The wage rises to $130 a day and the student now takes 30 free days. What happens to earnings?',
            options: ['They rise to $5,200', 'They rise to $4,420', 'They stay at $3,240', 'They fall to $3,900'],
            answer: 0,
            explanation: '(70 − 30) × 130 = 40 × 130 = $5,200.',
          },
          {
            id: 'w2a1-03',
            type: 'choice',
            context: 'A student has 70 days. At $90 a day they took 34 free days; after the wage rose to $130 a day, they took 30.',
            prompt: 'In that case the student took fewer free days after the wage rise. Which effect was bigger?',
            options: ['The substitution effect', 'The income effect', 'They were exactly equal', 'Neither applies to students'],
            answer: 0,
          },
          {
            id: 'w2a1-04',
            type: 'choice',
            prompt: 'A worker\'s best free time is t* = 35 + (I + 600)/(2w), with unearned income I and daily wage w. With I = 0 and w = 150, what is t*?',
            options: ['37 days', '38.125 days', '35 days', '39 days'],
            answer: 0,
            explanation: '35 + 600/300 = 35 + 2 = 37.',
          },
          {
            id: 'w2a1-05',
            type: 'choice',
            prompt: 'A wage rise lowers free time by 1.125 days in total; its income effect alone would raise free time by 8.125 days. What is the substitution effect?',
            options: ['−9.25 days', '+9.25 days', '−7 days', '+1.125 days'],
            answer: 0,
            explanation: 'Overall = income + substitution, so substitution = −1.125 − 8.125 = −9.25.',
          },
          {
            id: 'w2a1-06',
            type: 'choice',
            prompt: 'US workers earned about $54,854 in a year for 1,767 hours of work. What is their hourly wage in this measure?',
            options: ['About $31', 'About $3', 'About $17', 'About $54'],
            answer: 0,
            explanation: '54,854 ÷ 1,767 ≈ 31.04.',
          },
          {
            id: 'w2a1-07',
            type: 'choice',
            prompt: 'Karim\'s wage rises from €30 to €45 and he takes 17 hours 20 minutes of free time. How much does he consume?',
            options: ['€300', '€210', '€315', '€360'],
            answer: 0,
            explanation: 'He works 24 − 17⅓ = 6⅔ hours; 6⅔ × 45 = €300.',
          },
        ],
      },
      {
        id: 'w2-a2',
        title: 'Explaining working hours',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2a2-01',
            type: 'choice',
            prompt: 'South Korea and Slovakia have almost the same wage, but Koreans take almost an hour less free time. What does the model suggest?',
            options: [
              'Preferences differ between the two countries',
              'Wages must in fact be very different',
              'Koreans face a smaller feasible set',
              'The model cannot say anything about this',
            ],
            answer: 0,
          },
          {
            id: 'w2a2-02',
            type: 'choice',
            prompt: 'Why can Dutch and American workers not have the same preferences, on this analysis?',
            options: [
              'Their indifference curves would have to cross',
              'Their wages are exactly the same',
              'Americans have more free time than the Dutch',
              'The Dutch face no budget constraint',
            ],
            answer: 0,
          },
          {
            id: 'w2a2-03',
            type: 'choice',
            prompt: 'How can the Veblen effect explain longer working hours where inequality is high?',
            options: [
              'People work more to copy the status consumption of the very rich',
              'The rich pay higher wages, so everyone wants to work more',
              'Inequality raises the opportunity cost of free time for everyone',
              'The rich buy up free time, leaving less for others',
            ],
            answer: 0,
          },
          {
            id: 'w2a2-04',
            type: 'truefalse',
            statement: 'In the inequality model, luxury consumption by the rich is a "public bad".',
            answer: true,
            explanation: 'It lowers others\' utility and leads them to work and consume more.',
          },
          {
            id: 'w2a2-05',
            type: 'choice',
            prompt: 'Ana earns $17 an hour and Luis $30 (max 8 paid hours). Why does their budget constraint have a kink?',
            options: [
              'Up to 8 paid hours Luis works at $30; beyond that Ana at $17',
              'The household must always do exactly 14 hours of paid work',
              'Both partners must work the same number of paid hours',
              'The wage of each partner rises with their hours of work',
            ],
            answer: 0,
          },
          {
            id: 'w2a2-06',
            type: 'choice',
            context: 'Ana earns $17 an hour and Luis $30, but Luis can do at most 8 paid hours. The household\'s first 8 paid hours earn $30 each; any more are Ana\'s, at $17.',
            prompt: 'In that case, why does the substitution effect dominate for Ana\'s lower wage?',
            options: [
              'The income effect is small, since Luis\'s earnings do not change',
              'There is never any income effect when a wage falls',
              'Ana has no domestic work left for her to do at home',
              'Lower wages always lead people to work more paid hours',
            ],
            answer: 0,
          },
          {
            id: 'w2a2-07',
            type: 'multi',
            prompt: 'What else, besides the wage gap, could explain why women do more unpaid work and more total work than men?',
            options: [
              'Imbalances of power within households',
              'Social gender norms that limit women\'s choices',
              'Differences in preferences',
              'Women having a higher wage',
              'Laws that forbid men to do domestic work',
            ],
            answers: [0, 1, 2],
          },
        ],
      },
      {
        id: 'w2-a4',
        title: 'Lecture: calculating with utility',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2a4-01',
            type: 'choice',
            prompt: 'Using MRS = 2(c − 45) / (t − 6), what is Karim\'s point MRS at 15 hours of free time and €540?',
            options: ['110', '94', '55', '220'],
            answer: 0,
            explanation: '2 × (540 − 45) / (15 − 6) = 990 / 9 = 110.',
          },
          {
            id: 'w2a4-02',
            type: 'choice',
            prompt: 'Moving from 15 to 16 hours gives an arc MRS of 94 (540 − 446), but the point MRS at 15 hours is 110. Why do they differ?',
            options: [
              'The arc is an average over a curve that keeps flattening',
              'The arc MRS is measured along the budget constraint',
              'The point MRS leaves out the consumption of goods',
              'One of the two numbers must have been miscalculated',
            ],
            answer: 0,
            explanation: 'The point MRS is the slope of the tangent at 15 hours. Because the curve is convex, it is steeper there than the average slope between 15 and 16 hours.',
          },
          {
            id: 'w2a4-03',
            type: 'choice',
            context: 'Karim\'s MRS is 2(c − 45) / (t − 6), with t hours of free time and consumption c.',
            prompt: 'What is Karim\'s point MRS at 20 hours of free time and €250?',
            options: ['About 29', 'About 110', 'About 41', 'About 15'],
            answer: 0,
            explanation: '2 × (250 − 45) / (20 − 6) = 410 / 14 ≈ 29: the MRS diminishes as free time rises.',
          },
          {
            id: 'w2a4-04',
            type: 'choice',
            prompt: 'For a Cobb-Douglas utility function U(x, y) = x^α · y^β, what is the MRS (MU_x / MU_y)?',
            options: ['αy / (βx)', 'βx / (αy)', 'αx / (βy)', 'α / β'],
            answer: 0,
            explanation: 'MU_x = αx^(α−1) · y^β and MU_y = βx^α · y^(β−1); dividing leaves αy / (βx).',
          },
          {
            id: 'w2a4-05',
            type: 'choice',
            prompt: 'U(x, y) = x · y, so MRS = y / x. Income is €100, p_x = €5 and p_y = €10. Using MRS = p_x / p_y and the budget constraint, what is the best choice?',
            options: ['x = 10, y = 5', 'x = 5, y = 10', 'x = 20, y = 0', 'x = 10, y = 10'],
            answer: 0,
            explanation: 'y / x = 5 / 10 gives x = 2y. Then 5(2y) + 10y = 100, so y = 5 and x = 10.',
          },
          {
            id: 'w2a4-06',
            type: 'choice',
            prompt: 'Two goods are perfect one-to-one substitutes and x is cheaper than y. What is the best choice?',
            options: [
              'Spend all income on x: a corner solution',
              'Spend half of the income on each good',
              'Buy equal quantities of x and y',
              'Spend all income on y, the dearer good',
            ],
            answer: 0,
          },
          {
            id: 'w2a4-07',
            type: 'truefalse',
            statement: 'In Karim\'s model, the MRT between free time and consumption equals his hourly wage.',
            answer: true,
            explanation: 'Each extra hour of free time costs one hour of earnings, so the absolute slope dc/dt is the wage.',
          },
        ],
      },
      {
        id: 'w2-a3',
        title: 'Think it through',
        topicId: 'w2-scarcity-wellbeing',
        exercises: [
          {
            id: 'w2a3-01',
            type: 'open',
            prompt: 'Explain, with a diagram described in words, how a worker chooses hours of work, and why the best choice is where MRS = MRT.',
            modelAnswer:
              'Put free time on the horizontal axis and consumption on the vertical axis. The budget constraint c = w(24 − t) is a straight line from (24, 0) with slope −w: its absolute slope, the MRT, is the wage, the opportunity cost of an hour of free time. Points on or below it form the feasible set. Indifference curves show combinations with equal utility; their absolute slope is the MRS, the consumption the worker is willing to give up for an hour of free time, which falls as free time rises. The worker wants the highest attainable indifference curve. Where the MRS exceeds the MRT, an extra hour of free time is worth more than it costs, so they should take more; where it is lower, they should work more. The best choice is on the frontier where an indifference curve is tangent to it: MRS = MRT (e.g. Karim: 17 hours of free time, 7 hours of work, €210).',
            keyPoints: [
              'Budget constraint c = w(24 − t), slope = wage = MRT',
              'Indifference curves; slope = MRS, diminishing',
              'Highest attainable indifference curve',
              'MRS > MRT: more free time; MRS < MRT: more work',
              'Tangency on the frontier: MRS = MRT',
            ],
          },
          {
            id: 'w2a3-02',
            type: 'open',
            prompt: 'A wage rises. Explain the income and substitution effects on free time, and use them to explain the history of working hours since 1600.',
            modelAnswer:
              'The wage rise pivots the budget constraint outward and makes it steeper. Income effect: the feasible set is larger, so the worker can afford more of everything, which on its own raises free time (the move to the new utility level at the old opportunity cost). Substitution effect: the opportunity cost of free time rises, so along the new indifference curve the worker substitutes consumption for free time, reducing free time. The overall effect depends on which dominates; utility rises either way. History: before 1870 in Britain, with low consumption, the substitution effect dominated, so hours rose with wages (266 days in 1600, 318 in 1870). In the 20th century, with higher consumption, workers valued free time more (higher MRS), so the income effect dominated and hours fell while wages rose sixfold in the US. Other factors also mattered: voting rights, unions, laws, and inequality (Veblen effect).',
            keyPoints: [
              'Constraint pivots outward and steepens',
              'Income effect: more free time',
              'Substitution effect: less free time (higher opportunity cost)',
              'Before 1870 substitution dominated; 20th century income dominated',
              'Other factors: politics, inequality, culture',
            ],
          },
          {
            id: 'w2a3-03',
            type: 'open',
            prompt: 'How could gender wage discrimination lead to a gender division of labour within a household? What does the model leave unexplained?',
            modelAnswer:
              'With joint household decisions and equal sharing, if both partners earn $30 each does 6 paid and 7 domestic hours. If the woman can only earn $17 and the man is limited to 8 paid hours, the household budget constraint is kinked (slope −30 up to 8 paid hours, then −17). The household then chooses fewer paid hours in total, with the man doing 8 paid hours and the woman 2, so she does most of the domestic work. Her lower wage has a substitution effect (her time is "cheaper" in paid work) that dominates because the income effect is small, as his earnings are unchanged. The model leaves out why women work more hours in total, for which we would need power imbalances within households, differences in preferences, or social norms. Evidence such as the child penalty fits this division of labour.',
            keyPoints: [
              'Joint household choice with shared consumption and work',
              'Wage gap creates a kinked budget constraint',
              'Woman does fewer paid and more unpaid hours',
              'Substitution effect dominates (small income effect)',
              'Unexplained: women\'s higher total work; power and norms',
            ],
          },
          {
            id: 'w2a3-04',
            type: 'multi',
            prompt: 'Which of these change the slope of a worker\'s budget constraint (free time vs consumption)?',
            options: [
              'A rise in the hourly wage',
              'A cut in the hourly wage',
              'An income tax on every hour worked',
              'A one-off lottery win',
              'A monthly benefit paid regardless of work',
            ],
            answers: [0, 1, 2],
            explanation: 'A lottery win or a benefit independent of work shifts the constraint without changing the opportunity cost of time.',
          },
          {
            id: 'w2a3-05',
            type: 'choice',
            prompt: 'In 1930 it was predicted that we would be eight times better off and work 15 hours a week by 2030. Income rose roughly as predicted, but hours fell much less. In the model, what was underestimated?',
            options: [
              'The strength of the preference for working and consuming',
              'The size of the income effect of rising wages',
              'The rate of technological progress in rich countries',
              'The number of hours in a day',
            ],
            answer: 0,
          },
        ],
      },
    ],
  },
};
