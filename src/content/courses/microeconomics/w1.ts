import type { Graph, GraphElement, WeekContent } from '../../types';

// Teaching week 1 (intro seminar 17 Nov) - Technology and incentives
// Sources: The Economy 2.0: Microeconomics (CORE Econ 2023), Unit 2; course syllabus 2026-2027.
// Unit 2 has no lecture (it is covered in the first seminar). Calculus extensions are left out.

// Graphs used in the study material and the exercises.

const TRADE_AXES = {
  x: { label: 'Wheat (tons per year)', max: 52, ticks: [0, 10, 20, 30, 40, 50] },
  y: { label: 'Apples per year', max: 1300, ticks: [0, 250, 500, 750, 1000, 1250] },
};

const TRADE_FRONTIERS: Graph = {
  type: 'plot',
  title: 'What Greta and Carlos can produce',
  ...TRADE_AXES,
  elements: [
    { kind: 'line', points: [[0, 1250], [50, 0]], color: 'blue', label: 'Greta', labelSide: 'above-right', labelAt: 0.2 },
    { kind: 'line', points: [[0, 1000], [20, 0]], color: 'orange', label: 'Carlos', labelSide: 'right', labelAt: 0.4 },
  ],
  caption: 'Each line is a production frontier: everything one person can grow in a year. Its slope is the opportunity cost of a ton of wheat in apples.',
};

const TRADE: Graph = {
  ...TRADE_FRONTIERS,
  title: 'Gains from specialising and trading',
  elements: [
    ...TRADE_FRONTIERS.elements,
    { kind: 'point', at: [30, 500], label: 'Greta alone', labelSide: 'left', color: 'blue' },
    { kind: 'point', at: [35, 600], label: 'Greta after trade', labelSide: 'above-right', color: 'blue' },
    { kind: 'point', at: [14, 300], label: 'Carlos alone', labelSide: 'below-left', color: 'orange' },
    { kind: 'point', at: [15, 400], label: 'Carlos after trade', labelSide: 'right', color: 'orange' },
  ],
  caption:
    'Greta (wheat) and Carlos (apples) specialise and trade 15 tons of wheat for 600 apples. Both then consume a combination outside their own frontier.',
};

const TECH_AXES = {
  x: { label: 'Workers', max: 10.5, ticks: [0, 2, 4, 6, 8, 10] },
  y: { label: 'Coal (tons)', max: 8.2, ticks: [0, 2, 4, 6, 8] },
};

const TECH_POINTS: GraphElement[] = [
  { kind: 'point', at: [1, 6], label: 'A', color: 'purple' },
  { kind: 'point', at: [4, 2], label: 'B', color: 'purple' },
  { kind: 'point', at: [3, 7], label: 'C', color: 'gray' },
  { kind: 'point', at: [5, 5], label: 'D', color: 'gray' },
  { kind: 'point', at: [10, 1], label: 'E', color: 'purple', labelSide: 'above' },
];

const TECHNOLOGIES: Graph = {
  type: 'plot',
  title: 'Five technologies for 100 metres of cloth',
  ...TECH_AXES,
  elements: [...TECH_POINTS],
  caption: 'A (1 worker, 6 tons of coal), B (4, 2), C (3, 7), D (5, 5), E (10, 1).',
};

const ISOCOST_COAL_20: Graph = {
  type: 'plot',
  title: 'Isocost line through B: wage £10, coal £20',
  ...TECH_AXES,
  elements: [
    { kind: 'line', points: [[0, 4], [8, 0]], color: 'blue', label: '£80', labelSide: 'above-right', labelAt: 0.85 },
    ...TECH_POINTS,
  ],
  caption: 'All points on the line cost £80. Slope −w/p = −10/20 = −0.5.',
};

const ISOCOST_COAL_5: Graph = {
  type: 'plot',
  title: 'Isocost line through A: wage £10, coal £5',
  ...TECH_AXES,
  elements: [
    { kind: 'line', points: [[0, 8], [4, 0]], color: 'green', label: '£40', labelSide: 'right', labelAt: 0.75 },
    ...TECH_POINTS,
  ],
  caption: 'All points on the line cost £40. Slope −w/p = −10/5 = −2.',
};

const ISOCOST: Graph = {
  type: 'plot',
  title: 'Isocost lines at two coal prices',
  ...TECH_AXES,
  elements: [
    { kind: 'line', points: [[0, 4], [8, 0]], color: 'blue', label: 'Coal £20', labelSide: 'above-right', labelAt: 0.8 },
    { kind: 'line', points: [[0, 8], [4, 0]], color: 'green', dashed: true, label: 'Coal £5', labelSide: 'right', labelAt: 0.12 },
    ...TECH_POINTS,
  ],
  caption:
    'With a wage of £10 and coal at £20, the £80 isocost line through B lies below A and E: B is cheapest. When coal falls to £5, the line gets steeper and the £40 line through A lies below B (now £50) and E (£105): A is cheapest. C and D are dominated.',
};

export const w1: WeekContent = {
  topic: {
    id: 'w1-technology-incentives',
    week: 1,
    title: 'Technology and incentives',
    summary:
      'How people and firms make economic decisions (opportunity cost, economic rent, relative prices), why specialization pays (comparative advantage), and how a model of technology choice helps explain the Industrial Revolution and its climate legacy.',
    keyPoints: [
      'Economic cost = direct costs + opportunity cost (the net benefit of the next best alternative). Economic rent = net benefit of the chosen option minus that of the next best one: if it is positive, do it.',
      'Comparative advantage: producers gain from specializing in what they produce at the lowest relative (opportunity) cost and trading, even when one has an absolute advantage in everything.',
      'A technology turns inputs (factors of production) into output; a production function describes this. Fixed-proportions technologies with constant returns to scale keep the model simple.',
      'Isocost lines join input combinations with the same total cost; their slope is -w/p. The least-cost technology depends on relative prices, not on price levels.',
      'When labour becomes relatively expensive, the first firm to adopt a labour-saving technology earns an innovation rent, until competitors copy it and prices fall (creative destruction).',
      'High wages relative to cheap coal and capital help explain why the Industrial Revolution began in 18th-century Britain; colonies and slave-produced cotton and sugar also mattered.',
      'Models simplify: they hold other things constant (ceteris paribus), separate endogenous from exogenous variables, often find an equilibrium, and must be tested against evidence.',
      'Living standards rose once productivity outpaced population and workers gained a share of the larger pie. Carbon-based growth also built up the stock of CO2 that drives climate change.',
    ],
    sections: [
      {
        heading: 'About this course',
        paragraphs: [
          'Microeconomics (PP1V18004, 7.5 EC) studies how individuals, households, firms and governments behave in markets, and which institutions can solve problems such as opportunistic behaviour, market failures and pollution. It covers consumer theory, the theory of the firm, perfect and imperfect competition, game theory and the moral limits of markets, using graphs and simple algebra. Each week has one lecture and two seminars, built on the textbook The Economy 2.0: Microeconomics (CORE Econ): parts of Units 2-8 and Unit 10.',
          'Schedule: Unit 2 is covered in the first seminar (17 November, intro plus exercises), followed by five weeks of lectures: week 1 Unit 3 (19 November), week 2 Units 4-5 (26 November), week 3 Unit 7 (3 December), week 4 Unit 8 (10 December) and week 5 Unit 10 plus Unit 6 sections 6.1-6.3 and 6.6 (17 December). The Remindo tests are due on 25 November, 2, 9 and 16 December and 13 January; the draft group paper is due on 18 December at 13:00. An interdisciplinary event on the moral limits of markets takes place on 14 January.',
          'Assessment: five weekly multiple-choice tests in Remindo (the best four count for 10%), a group paper on a real-life case (30%), and a closed-book final exam with open questions on all teaching weeks (60%), in Remindo on Friday 29 January 2027 from 17:00, scheduled for 3 hours. The seminar slides also count as exam material.',
        ],
      },
      {
        heading: 'Economic decisions: opportunity cost and economic rent',
        paragraphs: [
          'Decisions compare costs and benefits. Suppose you value a concert at $55 and the ticket costs $25: its net benefit (pay-off) is $30. The alternative, babysitting for $40 at an effort cost you value at $18, has a net benefit of $22. The decision rule: take the option with the highest net benefit.',
          'Opportunity cost is what you give up by not taking the next best alternative (your reservation option): here, the $22 from babysitting. Economic cost = direct costs + opportunity cost = $25 + $22 = $47. Since the benefit ($55) exceeds the economic cost, go. Accountants would count only the $25 out-of-pocket cost.',
          'Economic rent = net benefit of the chosen action - net benefit of the next best option = $30 - $22 = $8. Rule: if an action gives you an economic rent, do it; if you are already doing it and it still earns a rent (at least zero), carry on. Economic rent is not the everyday "rent" you pay for a flat.',
          'An innovation rent is the extra profit an innovator earns from a new technology, organisational form or marketing strategy, compared with continuing like its competitors. Rents are incentives: rewards or punishments that change the costs and benefits of alternatives. What matters for incentives are relative prices (the price of one option compared with another): if all prices rise by 5%, most choices do not change.',
        ],
      },
      {
        heading: 'Comparative advantage, specialization and markets',
        paragraphs: [
          'People get better at producing things when they specialize, for three reasons: learning by doing, differences in ability (skill or natural conditions), and economies of scale (producing many units is often cheaper per unit).',
          'Example: in a year Greta can grow 1,250 apples or 50 tons of wheat; Carlos 1,000 apples or 20 tons of wheat. Greta has an absolute advantage in both. But her opportunity cost of a ton of wheat is 25 apples, against 50 for Carlos; his opportunity cost of an apple is 0.02 tons of wheat, against 0.04 for Greta. So Greta has a comparative advantage in wheat and Carlos in apples.',
          'Self-sufficient, Greta (40% of time on apples) has 500 apples and 30 tons of wheat; Carlos (30% on apples) 300 apples and 14 tons. Together: 800 apples and 44 tons. If they specialize, they produce 1,000 apples and 50 tons. Trading 15 tons of wheat for 600 apples (40 apples per ton), Greta ends up with 600 apples and 35 tons, Carlos with 400 apples and 15 tons: both consume more of both goods. Greta buys apples she could have grown more cheaply in labour time, because Carlos is relatively better at them.',
          'The division of labour (specialization in tasks) raises a problem: how do goods get from producers to users? Historically by requisition, gifts and sharing; under capitalism mainly by markets and firms. "The division of labour is limited by the extent of the market." Markets make possible unintended cooperation among strangers on a global scale. Firms organise specialized workers to produce together, as in the pin factory or Kutesmart, where a tailor\'s job was split into over 300 operations.',
        ],
        graphs: [
          TRADE,
        ],
      },
      {
        heading: 'Firms, technology and production',
        paragraphs: [
          'A technology is a process that turns inputs (materials, the work of people and machines) into output. Inputs are factors of production: labour, capital (machinery, buildings), land, energy and raw materials. A production function describes how much output a given set of inputs produces, e.g. Y = f(M, N, E) for machines, workers and energy.',
          'A fixed-proportions technology needs inputs in fixed ratios (3 machines, 1 worker and 80 kWh per 50 litres of olive oil): adding only one input does not raise output. With constant returns to scale, doubling all inputs doubles output; with increasing returns, output rises more than proportionally.',
          'The average product of labour (labour productivity) is output per worker. Comparing two olive-oil technologies for 100 litres: A needs 2 workers and 160 kWh (50 litres per worker, energy-labour ratio 80); robotic B needs 1 worker and 400 kWh (100 litres per worker, ratio 400). B has higher labour productivity but uses far more energy, so neither is simply better: the choice depends on the relative prices of the inputs.',
        ],
      },
      {
        heading: 'Choosing a technology: isocost lines',
        paragraphs: [
          'Five technologies for 100 metres of cloth: A (1 worker, 6 tons of coal), B (4, 2), C (3, 7), D (5, 5), E (10, 1). A technology is dominated if another uses no more of every input and less of at least one: A dominates C and B dominates D, so C and D are never chosen. A, B and E remain; E is the most labour-intensive and A the most energy-intensive.',
          'Cost = wN + pR (wage times workers plus coal price times tons). An isocost line joins all input combinations with the same total cost. Isocost lines are parallel, points above a line cost more, and their slope is -w/p: hiring one more worker costs w, so coal must fall by w/p tons to keep costs unchanged.',
          'With w = £10 and p = £20 (slope -0.5), the costs are A £130, B £80, E £120: B is the least-cost technology. If coal falls to £5 (slope -2), A costs £40, B £50, E £105: A becomes cheapest. Only the relative price w/p matters: if both prices doubled, the choice would not change.',
          'The first firm to switch from B to A when coal becomes cheap saves £10 per 100 metres. With the same output price, its profit rises by £10: an innovation rent (sometimes called a Schumpeterian rent). Such a first adopter is an entrepreneur. As other firms copy the technology, supply rises and the cloth price falls until no one earns innovation rents, and firms that stuck with B can no longer cover their costs. This sweeping away of old technologies and firms is creative destruction, which frees labour and capital for new uses.',
        ],
        graphs: [
          ISOCOST,
        ],
      },
      {
        heading: 'Why Britain? Testing the model against history',
        paragraphs: [
          'Spinning illustrates the shift: the first spinning jenny let one adult replace eight spinners, and by the late 19th century one spinning mule could replace over 1,000. The new technology was labour-saving and capital- and energy-intensive.',
          'The model predicts that labour-saving, energy-using technology pays where labour is expensive relative to energy and capital. The evidence fits: in the early 1700s wages relative to the price of energy were higher in England and the Netherlands than in France, and much higher than in China, because English wages were high and coal was cheap. From the mid-17th century English workers also became steadily more expensive relative to capital goods, unlike French workers. Britain also had many skilled engineers and machine makers.',
          'The Industrial Revolution was a global phenomenon. Britain\'s textile industry relied on raw cotton from slave plantations in the Americas, imported sugar (calories for workers who left the farms) produced by enslaved workers in the British West Indies, and markets in its colonies. A counterfactual estimate: growing those calories in Britain would have needed 11-15% of its arable land, and replacing American cotton with wool would have needed more than all its crop and pasture land. Without them, inputs would have been far costlier, profits and investment lower and productivity growth slower. So the institutions behind it included not only private property, markets and firms but also colonial domination and slavery.',
          'The model explains one part of the story. Other explanations stress the scientific revolution and the spread of technical knowledge, political institutions such as the rule of law, and new values such as hard work and saving. Asking whether the West grew rich because it was "good" (hardworking, well governed) or "bad" (exploitative) is a false dichotomy: both creativity and the rule of law, and slave-produced inputs and colonial markets, played a role.',
        ],
      },
      {
        heading: 'Economic models',
        paragraphs: [
          'Models are simplified representations that leave out unimportant details to focus on what matters for a question; being unrealistic is a feature, not a bug. They can be expressed in words, numbers, graphs or equations, or even as a hydraulic machine (Irving Fisher\'s model of prices).',
          'An equilibrium is a self-perpetuating outcome that does not change unless something outside the model disturbs it. Endogenous variables are determined by the model (e.g. population and living standards in the Malthusian model); exogenous ones are set outside it (e.g. technology). Ceteris paribus ("other things equal") means holding other factors constant to see one relationship clearly; it does not mean those factors are unimportant.',
          'Building a model: start with a well-defined question; describe the conditions under which people act; describe what determines their actions; work out how actions affect each other; determine the outcome (often an equilibrium); then study what happens when conditions change. A good model answers its question and is consistent with the evidence; it may be useless for other questions.',
        ],
      },
      {
        heading: 'Escaping the Malthusian trap',
        paragraphs: [
          'In the Malthusian trap, productivity gains were eaten up by population growth, returning living standards to subsistence. From around 1800 in Britain productivity grew faster than population, and real wages rose along with population from the 1830s ("the escape").',
          'Wages did not rise at once. From about 1750 to 1830 they stayed flat while productivity rose: new technology destroyed jobs, so workers had much to lose and little bargaining power. The pie grew, but the workers\' slice shrank. In the 1830s high profits led firms to expand and demand more labour, while bans on child labour reduced supply; with the right to vote and trade unions, workers gained a constant or rising share of productivity growth.',
          'So wages depend on two things: how much is produced (the size of the pie) and the share going to workers, which depends on how wages are set and on workers\' next best alternatives.',
        ],
      },
      {
        heading: 'Capitalism plus carbon: growth and climate change',
        paragraphs: [
          'The Industrial Revolution moved the economy from photosynthesis-based energy, limited by land, to fossil fuels. Rising wages kept giving firms incentives to save labour by using more fossil energy, raising living standards but degrading nature. Unlike workers, the biosphere cannot vote or form unions to raise the "price" of its use.',
          'A stock is measured at a point in time (the amount of CO2 in the atmosphere); a flow per unit of time (annual emissions). In the bathtub model, global warming depends on the stock; flows matter because they change it. The stock grows because emissions far exceed natural decay and absorption, and decay is very slow: two-thirds of human-emitted CO2 will remain after 100 years, over a third after 1,000.',
          'Energy production causes 87% of global greenhouse gas emissions. Richer countries emit more per person, but countries with similar incomes differ a lot (Norway and Switzerland emit half as much as the US), partly through non-fossil electricity and higher petrol prices. Renewables have become much cheaper: a tenfold increase in installed solar capacity has roughly halved its cost, and by 2019, 72% of new capacity worldwide was renewable. Government subsidies and research, together with competitive markets, drove this progress. Sweden shows that GDP per person can grow while energy use per person falls.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Opportunity cost', definition: 'What you lose by choosing one action rather than the next best alternative.' },
      { term: 'Reservation option', definition: 'Your next best alternative in a choice; also called the fallback option.' },
      { term: 'Economic cost', definition: 'The direct costs of an action plus its opportunity cost.' },
      { term: 'Economic rent', definition: 'Net benefit of the chosen action minus the net benefit of the next best alternative.' },
      { term: 'Innovation rent', definition: 'Extra profit from introducing a new technology, organisational form or marketing strategy before others do.' },
      { term: 'Incentive', definition: 'An economic reward or punishment that changes the costs and benefits of alternatives.' },
      { term: 'Relative price', definition: 'The price of one good or service compared with another, usually as a ratio.' },
      { term: 'Absolute advantage', definition: 'Being able to produce more of a good than another producer with the same inputs.' },
      { term: 'Comparative advantage', definition: 'Producing a good at a lower cost relative to other goods (lower opportunity cost) than another producer.' },
      { term: 'Division of labour', definition: 'Specialization of producers in different tasks, within firms or across society.' },
      { term: 'Factor of production', definition: 'Any input into production: labour, capital, land, energy, raw materials.' },
      { term: 'Production function', definition: 'The relationship between the quantities of inputs and the amount of output.' },
      { term: 'Fixed-proportions technology', definition: 'A technology that requires inputs in fixed ratios to each other.' },
      { term: 'Constant / increasing returns to scale', definition: 'Raising all inputs by a proportion raises output by the same / a larger proportion.' },
      { term: 'Average product of labour', definition: 'Total output divided by the number of workers (labour productivity).' },
      { term: 'Dominated technology', definition: 'A technology that needs at least as much of every input as another, and more of some.' },
      { term: 'Isocost line', definition: 'All combinations of inputs with the same total cost; its slope is -w/p.' },
      { term: 'Entrepreneur', definition: 'Someone who creates or is an early adopter of new technologies, organisational forms or opportunities.' },
      { term: 'Creative destruction', definition: 'Old technologies and firms that do not adapt are swept away, freeing resources for new uses.' },
      { term: 'Equilibrium', definition: 'A self-perpetuating outcome that changes only if something outside the model disturbs it.' },
      { term: 'Endogenous vs exogenous', definition: 'Determined within the model versus set from outside it.' },
      { term: 'Ceteris paribus', definition: '"Other things equal": holding other factors constant in an analysis.' },
      { term: 'Stock vs flow', definition: 'A quantity at a point in time (CO2 in the air) versus per period (annual emissions).' },
    ],
    readings: [
      'The CORE Econ Team (2023). The Economy 2.0: Microeconomics, Unit 2: Technology and incentives.',
      'PPE Microeconomics course manual 2026-2027 (syllabus).',
    ],
  },

  basics: {
    id: 'w1-basics',
    title: 'Technology and incentives',
    description: 'Week 1 · Costs, rents and comparative advantage',
    lessons: [
      {
        id: 'w1-b1',
        title: 'Opportunity cost and economic rent',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1b1-01',
            type: 'choice',
            prompt: 'What is opportunity cost?',
            options: [
              'What you give up by not taking the next best alternative',
              'The amount of money you pay out of pocket for an action',
              'The total of all alternatives you could have chosen instead',
              'The cost of an action that only economists can calculate',
            ],
            answer: 0,
          },
          {
            id: 'w1b1-02',
            type: 'fill',
            text: 'Economic cost = direct costs + ___ cost.',
            options: ['opportunity', 'fixed', 'average', 'marginal'],
            answer: 'opportunity',
          },
          {
            id: 'w1b1-03',
            type: 'choice',
            prompt: 'You value a concert at $55; the ticket costs $25. Babysitting instead would give a net benefit of $22. What is your economic rent from the concert?',
            options: ['$8', '$30', '$22', '$47'],
            answer: 0,
            explanation: 'Net benefit of the concert: 55 − 25 = 30. Economic rent: 30 − 22 = 8.',
          },
          {
            id: 'w1b1-04',
            type: 'choice',
            context: 'You value a concert at $55 and the ticket costs $25. Babysitting instead would give you a net benefit of $22.',
            prompt: 'In the same example, what is the economic cost of the concert?',
            options: ['$47', '$25', '$55', '$30'],
            answer: 0,
            explanation: 'Ticket ($25) plus opportunity cost ($22) = $47, which is less than the $55 benefit.',
          },
          {
            id: 'w1b1-05',
            type: 'truefalse',
            statement: 'An economic rent is the payment you make to a landlord for using a flat.',
            answer: false,
            explanation: 'Economic rent is your gain from the chosen option over your next best alternative, something you would like to get, not pay.',
          },
          {
            id: 'w1b1-06',
            type: 'choice',
            prompt: 'What is an innovation rent?',
            options: [
              'Extra profit from introducing a new technology before competitors',
              'A tax paid by firms that introduce new products on the market',
              'The rent a firm pays for the buildings where it develops products',
              'The normal profit a firm earns by doubling its scale of production',
            ],
            answer: 0,
          },
          {
            id: 'w1b1-07',
            type: 'truefalse',
            statement: 'If all prices rise by 5%, relative prices stay the same.',
            answer: true,
            explanation: 'Relative prices are ratios of prices, so most choices would not change.',
          },
          {
            id: 'w1b1-08',
            type: 'match',
            prompt: 'Match the decision rule to its form',
            pairs: [
              ['Net benefit rule', 'Take the option with the highest pay-off'],
              ['Economic cost rule', 'Act if benefit exceeds economic cost'],
              ['Economic rent rule', 'Act if it gives you a positive rent'],
            ],
          },
        ],
      },
      {
        id: 'w1-b2',
        title: 'Comparative advantage and specialization',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1b2-01',
            type: 'match',
            prompt: 'Match the concept to its definition',
            pairs: [
              ['Absolute advantage', 'Producing more with the same inputs'],
              ['Comparative advantage', 'Lower relative (opportunity) cost'],
              ['Division of labour', 'Specialization in different tasks'],
            ],
          },
          {
            id: 'w1b2-02',
            type: 'choice',
            prompt: 'Greta can produce 1,250 apples or 50 tons of wheat. What is her opportunity cost of one ton of wheat?',
            options: ['25 apples', '50 apples', '0.04 tons of wheat', '1,250 apples'],
            answer: 0,
            explanation: '1,250 ÷ 50 = 25 apples per ton.',
          },
          {
            id: 'w1b2-03',
            type: 'choice',
            prompt: 'Carlos can produce 1,000 apples or 20 tons of wheat; Greta 1,250 apples or 50 tons. Who has a comparative advantage in apples?',
            options: ['Carlos', 'Greta', 'Both of them', 'Neither of them'],
            answer: 0,
            explanation: 'An apple costs Carlos 0.02 tons of wheat and Greta 0.04, so Carlos has the lower relative cost.',
          },
          {
            id: 'w1b2-04',
            type: 'truefalse',
            statement: 'A producer with an absolute advantage in every good cannot gain from trade.',
            answer: false,
            explanation: 'Gains come from comparative advantage: Greta gains by buying apples from Carlos, although she could grow them more cheaply in labour time.',
          },
          {
            id: 'w1b2-05',
            type: 'multi',
            prompt: 'Why do people become more productive when they specialize?',
            options: [
              'Learning by doing',
              'Differences in ability or natural conditions',
              'Economies of scale',
              'Relative prices stay constant',
              'Opportunity costs disappear',
            ],
            answers: [0, 1, 2],
          },
          {
            id: 'w1b2-06',
            type: 'fill',
            text: '"The division of labour is limited by the extent of the ___."',
            options: ['market', 'firm', 'state', 'family'],
            answer: 'market',
          },
          {
            id: 'w1b2-07',
            type: 'choice',
            prompt: 'In what sense do markets produce cooperation?',
            options: [
              'Strangers pursuing private aims end up producing for each other',
              'Firms agree with each other on prices to avoid competition',
              'The government decides who should produce which goods',
              'Buyers and sellers must know each other personally to trade',
            ],
            answer: 0,
          },
          {
            id: 'w1b2-08',
            type: 'choice',
            prompt: 'After specializing and trading 15 tons of wheat for 600 apples, how do Greta and Carlos compare with self-sufficiency?',
            options: [
              'Both consume more of both goods',
              'Greta gains, but Carlos loses',
              'Both consume more apples but less wheat',
              'Total output stays the same, only shares change',
            ],
            answer: 0,
            explanation: 'Greta goes from 500 apples and 30 tons to 600 and 35; Carlos from 300 and 14 to 400 and 15.',
          },
        ],
      },
      {
        id: 'w1-b3',
        title: 'Technology and costs',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1b3-01',
            type: 'choice',
            prompt: 'What does a production function describe?',
            options: [
              'How much output a given amount of inputs produces',
              'How much revenue a firm earns at each output price',
              'How the costs of inputs change over time',
              'How many firms produce a particular good',
            ],
            answer: 0,
          },
          {
            id: 'w1b3-02',
            type: 'truefalse',
            statement: 'With a fixed-proportions technology, adding workers without adding machines raises output.',
            answer: false,
            explanation: 'Inputs are needed in fixed ratios, so extra workers without extra machines and energy produce nothing more.',
          },
          {
            id: 'w1b3-03',
            type: 'choice',
            prompt: 'A technology has constant returns to scale. If all inputs rise by 50%, output:',
            options: ['Rises by 50%', 'Rises by more than 50%', 'Rises by less than 50%', 'Stays the same'],
            answer: 0,
          },
          {
            id: 'w1b3-04',
            type: 'choice',
            prompt: 'Technology C uses 3 workers and 7 tons of coal; A uses 1 worker and 6 tons for the same output. What follows?',
            options: [
              'C is dominated by A, so it is never chosen',
              'C is chosen when coal is relatively cheap',
              'C is chosen when labour is relatively cheap',
              'Neither can be ranked without knowing prices',
            ],
            answer: 0,
          },
          {
            id: 'w1b3-05',
            type: 'choice',
            prompt: 'What is an isocost line?',
            options: [
              'All input combinations that have the same total cost',
              'All input combinations that produce the same output',
              'All output levels that earn the same total profit',
              'All prices at which a firm sells the same quantity',
            ],
            answer: 0,
          },
          {
            id: 'w1b3-06',
            type: 'fill',
            text: 'With workers on the horizontal axis and coal on the vertical axis, the slope of an isocost line is ___.',
            options: ['−w/p', '−p/w', 'w × p', '−(w + p)'],
            answer: '−w/p',
          },
          {
            id: 'w1b3-07',
            type: 'choice',
            context: 'A firm can make the same output with different technologies, each using its own mix of workers and coal. It compares their costs at the current wage and coal price.',
            prompt: 'When does a firm switch to a more energy-intensive technology, on this model?',
            options: [
              'When labour becomes more expensive relative to energy',
              'When both the wage and the energy price double',
              'When energy becomes more expensive relative to labour',
              'When the firm wants to produce more output',
            ],
            answer: 0,
          },
          {
            id: 'w1b3-08',
            type: 'choice',
            prompt: 'What is creative destruction?',
            options: [
              'Old technologies and firms that fail to adapt are swept away by the new',
              'Firms destroy part of their output to keep prices high',
              'Governments close unprofitable firms to protect workers',
              'Innovators destroy the patents of their competitors',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w1-b4',
        title: 'Models, growth and carbon',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1b4-01',
            type: 'choice',
            prompt: 'What is an equilibrium in an economic model?',
            options: [
              'An outcome that stays the same unless something outside disturbs it',
              'An outcome in which every person gets exactly the same income',
              'An outcome in which supply is always larger than demand',
              'An outcome that changes continuously over time',
            ],
            answer: 0,
          },
          {
            id: 'w1b4-02',
            type: 'match',
            prompt: 'Match the term to its meaning',
            pairs: [
              ['Endogenous', 'Determined by the model'],
              ['Exogenous', 'Set from outside the model'],
              ['Ceteris paribus', 'Other things held constant'],
            ],
          },
          {
            id: 'w1b4-03',
            type: 'order',
            prompt: 'Put the steps of building a model in order',
            items: [
              'Start with a well-defined question',
              'Describe the conditions under which people act',
              'Describe what determines their actions',
              'Work out how their actions affect each other',
              'Determine the outcome, often an equilibrium',
              'Study what happens when conditions change',
            ],
          },
          {
            id: 'w1b4-04',
            type: 'truefalse',
            statement: 'That a model leaves out many details is a reason to reject it.',
            answer: false,
            explanation: 'Simplification is a feature, not a bug: it isolates what matters for the question. A model is judged by whether it answers its question and fits the evidence.',
          },
          {
            id: 'w1b4-05',
            type: 'choice',
            prompt: 'Why did British wages stay flat from about 1750 to 1830, although productivity rose?',
            options: [
              'Lost jobs weakened workers\' bargaining power',
              'Population fell, so labour was scarce',
              'Firms made no profits in this period',
              'New technology lowered productivity',
            ],
            answer: 0,
          },
          {
            id: 'w1b4-06',
            type: 'multi',
            prompt: 'What helped workers gain a share of rising productivity after 1830?',
            options: [
              'Higher demand for labour as firms expanded',
              'Bans on child labour reducing labour supply',
              'The right to vote and trade unions',
              'A return of the Malthusian trap',
              'Falling productivity in factories',
            ],
            answers: [0, 1, 2],
          },
          {
            id: 'w1b4-07',
            type: 'match',
            prompt: 'Match the term to the climate example',
            pairs: [
              ['Stock', 'CO2 in the atmosphere'],
              ['Flow', 'Annual CO2 emissions'],
            ],
          },
          {
            id: 'w1b4-08',
            type: 'choice',
            prompt: 'In the bathtub model, what causes global warming?',
            options: [
              'The stock of CO2; emissions matter because they add to it',
              'Only this year\'s emissions; the past stock no longer matters',
              'The outflow of CO2 absorbed by forests and oceans',
              'The price of fossil fuels relative to renewables',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w1-b5',
        title: 'Graphs: technology and trade',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1b5-01',
            type: 'choice',
            graph: TRADE_FRONTIERS,
            prompt: 'Who has the comparative advantage in wheat, and how can you tell from the graph?',
            options: ['Greta: her frontier is flatter', 'Carlos: his frontier is steeper', 'Greta: her frontier lies further out', 'Neither of them has one'],
            answer: 0,
            explanation: 'The slope is the opportunity cost of a ton of wheat in apples: 25 for Greta, 50 for Carlos. Lying further out shows an absolute advantage, not a comparative one.',
          },
          {
            id: 'w1b5-02',
            type: 'truefalse',
            graph: TRADE,
            statement: 'After specialising and trading, both Greta and Carlos consume a combination outside their own frontier.',
            answer: true,
            explanation: 'Greta gets 600 apples and 35 tons, Carlos 400 apples and 15 tons: neither could produce that alone.',
          },
          {
            id: 'w1b5-03',
            type: 'choice',
            graph: TECHNOLOGIES,
            prompt: 'Which technologies are dominated, so that no firm would choose them?',
            options: ['C and D', 'A and E', 'B and E', 'Only E'],
            answer: 0,
            explanation: 'A uses fewer workers and less coal than C; B uses fewer of both than D.',
          },
          {
            id: 'w1b5-04',
            type: 'choice',
            graph: ISOCOST_COAL_20,
            prompt: 'Which technology is cheapest at these prices?',
            options: ['B', 'A', 'E', 'They all cost the same'],
            answer: 0,
            explanation: 'A and E lie above the £80 isocost line, so they cost more (A £130, E £120).',
          },
          {
            id: 'w1b5-05',
            type: 'choice',
            graph: ISOCOST_COAL_5,
            prompt: 'Coal has fallen to £5. Why is this isocost line steeper than the one at £20?',
            options: ['Its slope is −w/p, and p has fallen', 'Coal is now used in every technology', 'The wage has risen relative to output', 'Technology A has become more productive'],
            answer: 0,
          },
          {
            id: 'w1b5-06',
            type: 'choice',
            graph: ISOCOST,
            prompt: 'What is true of every point above an isocost line?',
            options: ['It costs more than the line\'s total', 'It costs less than the line\'s total', 'It produces more cloth', 'It uses less coal'],
            answer: 0,
          },
        ],
      },
    ],
  },

  advanced: {
    id: 'w1-advanced',
    title: 'Technology and incentives: analysis',
    description: 'Week 1 · Calculating costs, explaining history',
    lessons: [
      {
        id: 'w1-a1',
        title: 'Calculating with isocost lines',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1a1-01',
            type: 'choice',
            prompt: 'The wage is £10 and coal costs £20 per ton. What does technology B (4 workers, 2 tons of coal) cost?',
            options: ['£80', '£60', '£100', '£120'],
            answer: 0,
            explanation: '(4 × 10) + (2 × 20) = 40 + 40 = £80.',
          },
          {
            id: 'w1a1-02',
            type: 'choice',
            graph: TECHNOLOGIES,
            prompt: 'At w = £10 and p = £20, technologies cost: A (1 worker, 6 tons) £130, B £80, E (10 workers, 1 ton) £120. Coal falls to £5. Which technology is now cheapest?',
            options: ['A, at £40', 'B, at £50', 'E, at £105', 'B, still at £80'],
            answer: 0,
            explanation: 'A: 10 + 30 = 40. B: 40 + 10 = 50. E: 100 + 5 = 105.',
          },
          {
            id: 'w1a1-03',
            type: 'choice',
            context: 'The wage is £10 and coal has fallen from £20 to £5 a ton. Technology A now costs £40 and B £50 per 100 metres of cloth.',
            prompt: 'In that case, what innovation rent does the first firm to switch from B to A earn per 100 metres of cloth?',
            options: ['£10', '£40', '£50', '£90'],
            answer: 0,
            explanation: 'The output price is unchanged, so profit rises by the cost saving: 50 − 40 = £10.',
          },
          {
            id: 'w1a1-04',
            type: 'choice',
            prompt: 'What is the slope of the isocost line when w = £10 and p = £5 (workers on the horizontal axis)?',
            options: ['−2', '−0.5', '−5', '−10'],
            answer: 0,
            explanation: '−w/p = −10/5 = −2: one more worker means two fewer tons of coal at the same cost.',
          },
          {
            id: 'w1a1-05',
            type: 'choice',
            prompt: 'The wage and the coal price both double. What happens to the least-cost technology?',
            options: [
              'It stays the same, since w/p is unchanged',
              'The firm switches to the labour-intensive one',
              'The firm switches to the energy-intensive one',
              'No technology can be used profitably any more',
            ],
            answer: 0,
          },
          {
            id: 'w1a1-06',
            type: 'choice',
            prompt: 'Self-sufficient, Greta and Carlos produce 800 apples and 44 tons of wheat in total; specialized, 1,000 apples and 50 tons. What are the gains from specialization?',
            options: ['200 apples and 6 tons of wheat', '1,000 apples and 50 tons of wheat', '200 apples, but 6 tons less wheat', 'Nothing: only the split changes'],
            answer: 0,
          },
          {
            id: 'w1a1-07',
            type: 'choice',
            prompt: 'A ton of wheat costs Greta 25 apples and Carlos 50 apples to produce. At which price for wheat (in apples) can both gain from trade?',
            options: ['Any price between 25 and 50 apples', 'Only a price of exactly 40 apples', 'Any price that is below 25 apples', 'Any price that is above 50 apples'],
            answer: 0,
            explanation: 'Greta gains if she gets more than 25 apples per ton she sells; Carlos gains if he pays less than the 50 apples it would cost him. The example uses 40.',
          },
        ],
      },
      {
        id: 'w1-a2',
        title: 'Explaining the Industrial Revolution',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1a2-01',
            type: 'choice',
            prompt: 'Which evidence supports the relative-price explanation of why the Industrial Revolution began in Britain?',
            options: [
              'Wages relative to energy and capital were higher in Britain',
              'British wages were lower than anywhere else in Europe',
              'Coal was more expensive in Britain than in China',
              'Britain had fewer engineers than other countries',
            ],
            answer: 0,
          },
          {
            id: 'w1a2-02',
            type: 'choice',
            prompt: 'Why did cheap coal and high wages encourage the spinning jenny?',
            options: [
              'Labour-saving, energy-using machines earned innovation rents',
              'High wages made workers more productive on spinning wheels',
              'Cheap coal made the old spinning wheels more profitable',
              'Machines were only allowed where wages were low',
            ],
            answer: 0,
          },
          {
            id: 'w1a2-03',
            type: 'choice',
            prompt: 'What is a counterfactual question about slavery and the Industrial Revolution?',
            options: [
              'Where would the cotton and calories have come from without slave plantations?',
              'How many enslaved people worked on plantations in the British colonies?',
              'In which year did Britain abolish the slave trade in its colonies?',
              'Which British firms bought cotton from American plantations?',
            ],
            answer: 0,
          },
          {
            id: 'w1a2-04',
            type: 'truefalse',
            statement: 'Producing the calories from slave-grown sugar on British farms would have taken an estimated 11-15% of Britain\'s arable land.',
            answer: true,
            explanation: 'This would have raised food prices and wages, cutting profits and investment.',
          },
          {
            id: 'w1a2-05',
            type: 'multi',
            prompt: 'Which other explanations of the Industrial Revolution does the unit mention?',
            options: [
              'The scientific revolution and spread of technical knowledge',
              'The rule of law and political institutions',
              'New values such as hard work and saving',
              'The Malthusian trap continuing after 1800',
              'Falling wages in eighteenth-century Britain',
            ],
            answers: [0, 1, 2],
          },
          {
            id: 'w1a2-06',
            type: 'choice',
            prompt: 'Why is "were they rich because they were good, or because they were bad?" a false dichotomy?',
            options: [
              'Both creativity and the rule of law and colonial exploitation played a role',
              'Neither creativity nor colonies had any effect on economic growth',
              'Only the virtues of Europeans explain why the West became rich',
              'Only colonial exploitation explains why the West became rich',
            ],
            answer: 0,
          },
          {
            id: 'w1a2-07',
            type: 'choice',
            prompt: 'Why can rising wages not protect nature in the way they protected workers\' living standards?',
            options: [
              'The biosphere cannot vote or organise to raise the price of its use',
              'Rising wages make firms use fewer natural resources automatically',
              'Natural resources have always been more expensive than labour',
              'Nature is protected by competitive markets without any policy',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w1-a3',
        title: 'Think it through',
        topicId: 'w1-technology-incentives',
        exercises: [
          {
            id: 'w1a3-01',
            type: 'open',
            prompt: 'Use isocost lines to explain why a firm would switch from a labour-intensive to an energy-intensive technology, and what happens to the innovation rent over time.',
            modelAnswer:
              'Draw workers on the horizontal axis and coal on the vertical axis, with each technology as the input combination needed for a given output. Isocost lines have slope −w/p; the least-cost technology lies on the lowest isocost line. When coal becomes cheaper relative to labour (w/p rises), isocost lines become steeper, and the energy-intensive technology can end up on a lower isocost line than the labour-intensive one, as A at £40 against B at £50 when coal falls from £20 to £5. The first adopter (an entrepreneur) sells at the same price with lower costs and earns an innovation rent equal to the cost saving. Competitors copy the technology, supply rises and the price falls until no one earns innovation rents; firms that keep the old technology cannot cover their costs and disappear: creative destruction.',
            keyPoints: [
              'Isocost lines with slope −w/p; least cost on the lowest line',
              'A rise in w/p makes the energy-intensive technology cheapest',
              'First adopter earns an innovation rent (cost saving)',
              'Imitation raises supply and lowers the price',
              'Rents disappear; laggards exit (creative destruction)',
            ],
          },
          {
            id: 'w1a3-02',
            type: 'open',
            prompt: 'How good is the relative-price model as an explanation of the Industrial Revolution? Use the evidence and the alternatives discussed in the unit.',
            modelAnswer:
              'Strengths: it isolates one mechanism (the relative price of labour to energy and capital) and its prediction fits the evidence: wages relative to energy were higher in England than in France and China, and English workers became steadily more expensive relative to capital goods. It explains both where (Britain) and when (the 18th century). Limits: it is a simplification that leaves out the scientific revolution and technical knowledge, political institutions such as the rule of law, and changing values; and it treats Britain in isolation, while colonies and slavery supplied cotton, sugar and markets that kept input costs low and demand high. It also cannot explain every country\'s path (Germany, Japan). A good answer concludes that it explains part of the story well, in line with the idea that a model is judged by how well it answers its specific question.',
            keyPoints: [
              'Mechanism: relative input prices drive technology choice',
              'Evidence fits: wages relative to energy and capital',
              'Omitted: science, institutions, values',
              'Global inputs and markets: colonies and slavery',
              'Judged by the question it answers; partial explanation',
            ],
          },
          {
            id: 'w1a3-03',
            type: 'multi',
            prompt: 'A student skips a paid shift worth €60 (with no effort cost) to go to a €20 festival she values at €100. Which statements are correct?',
            options: [
              'Her opportunity cost is €60',
              'Her economic cost is €80',
              'Her economic rent is €20',
              'Her economic cost is €20',
              'She should skip the festival',
            ],
            answers: [0, 1, 2],
            explanation: 'Economic cost = 20 + 60 = 80; rent = (100 − 20) − 60 = 20 > 0, so she should go.',
          },
          {
            id: 'w1a3-04',
            type: 'open',
            prompt: 'Two countries produce cloth and food. Explain how both can gain from trade even if one is more productive in both, and what decides the terms of trade that make both better off.',
            modelAnswer:
              'What matters is comparative, not absolute, advantage: the opportunity cost of each good in terms of the other. Even if one country produces more of both goods with the same inputs, its relative cost is lower in only one of them; the other country has a comparative advantage in the other good. If each specializes in its comparative-advantage good, total output of both goods can rise, as with Greta and Carlos (from 800 apples and 44 tons of wheat to 1,000 and 50). Both gain if the price at which they trade lies between their opportunity costs: in the example, between 25 and 50 apples per ton of wheat. Specialization also brings learning by doing and economies of scale, but requires markets to exchange the goods.',
            keyPoints: [
              'Absolute vs comparative advantage',
              'Opportunity costs determine comparative advantage',
              'Specialization raises total output',
              'Terms of trade between the two opportunity costs',
              'Markets needed to exchange (extent of the market)',
            ],
          },
          {
            id: 'w1a3-05',
            type: 'choice',
            prompt: 'A tenfold increase in installed solar capacity roughly halves its cost. If capacity grows a hundredfold, roughly what happens to the cost?',
            options: ['It falls to about a quarter', 'It falls to about half', 'It falls to about a tenth', 'It falls to almost zero'],
            answer: 0,
            explanation: 'Two tenfold steps halve the cost twice: ½ × ½ = ¼.',
          },
        ],
      },
    ],
  },
};
