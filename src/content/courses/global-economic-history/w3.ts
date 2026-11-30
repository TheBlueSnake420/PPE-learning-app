import type { Graph, WeekContent } from '../../types';

// Week 3 - The British Industrial Revolution
// Sources: Week 3 lecture + seminar (Allen ch. 4, Pomeranz 2000, Van Zanden 2009); Allen VSI ch. 2-4.

// Graphs used in the study material and the exercises (numbers as given in the lecture and text).

const STEAM_SHARE: Graph = {
  type: 'plot',
  title: 'Steam\'s share of stationary power in Britain',
  x: { label: 'Year', min: 1750, max: 1915, ticks: [1760, 1800, 1830, 1870, 1907], years: true },
  y: { label: 'Steam share of stationary power', max: 100, ticks: [0, 25, 50, 75, 100], suffix: '%' },
  elements: [
    { kind: 'line', points: [[1760, 5.9], [1800, 20.6], [1830, 47.1], [1870, 90], [1907, 98]], color: 'orange' },
    { kind: 'point', at: [1760, 5.9], label: '6%', labelSide: 'above', color: 'orange' },
    { kind: 'point', at: [1800, 20.6], label: '≈20%', labelSide: 'above-left', color: 'orange' },
    { kind: 'point', at: [1830, 47.1], label: '47%: equal to water', labelSide: 'right', color: 'orange' },
    { kind: 'point', at: [1870, 90], label: '≈90%', labelSide: 'below-right', color: 'orange' },
    { kind: 'point', at: [1907, 98], label: '98%', labelSide: 'below', color: 'orange' },
  ],
  caption:
    'The lecture\'s table (Crafts 2004, from Kanefsky): 5,000 of 85,000 horsepower in 1760, 35,000 of 170,000 in 1800, 160,000 of 340,000 in 1830. Points joined by straight lines.',
};

/** For questions: without the comparison with water. */
const STEAM_QUESTION: Graph = {
  ...STEAM_SHARE,
  elements: [
    { kind: 'line', points: [[1760, 5.9], [1800, 20.6], [1830, 47.1], [1870, 90], [1907, 98]], color: 'orange' },
    { kind: 'point', at: [1760, 5.9], label: '6%', labelSide: 'above', color: 'orange' },
    { kind: 'point', at: [1800, 20.6], label: '≈20%', labelSide: 'above-left', color: 'orange' },
    { kind: 'point', at: [1830, 47.1], label: '47%', labelSide: 'right', color: 'orange' },
    { kind: 'point', at: [1870, 90], label: '≈90%', labelSide: 'below-right', color: 'orange' },
    { kind: 'point', at: [1907, 98], label: '98%', labelSide: 'below', color: 'orange' },
  ],
};

const ARKWRIGHT_RETURNS: Graph = {
  type: 'bars',
  title: 'Annual return on an Arkwright mill, 1780s',
  categories: ['England', 'France', 'India\n(under 1%)'],
  series: [{ label: 'Return', values: [40, 9, 1], color: 'blue' }],
  y: { label: 'Rate of return', max: 50, ticks: [0, 10, 20, 30, 40, 50], suffix: '%' },
  caption: 'India: under 1% (drawn as 1%). Machines that saved dear labour paid only where wages were high relative to capital and energy.',
};

const JENNIES: Graph = {
  type: 'bars',
  title: 'Spinning jennies installed',
  categories: ['England', 'France', 'India'],
  series: [{ label: 'Jennies', values: [20000, 900, 0], color: 'purple' }],
  y: { label: 'Number of jennies', max: 25000, ticks: [0, 5000, 10000, 15000, 20000, 25000] },
  caption: 'About 20,000 in England, 900 in France and none in India.',
};

const KUZNETS: Graph = {
  type: 'plot',
  title: 'The Kuznets curve (sketch)',
  aspect: 0.6,
  x: { label: 'Industrialisation and income per head', max: 10 },
  y: { label: 'Inequality', max: 10 },
  elements: [
    { kind: 'curve', f: (x) => 2 + 6.4 * Math.sin((Math.PI * x) / 10), from: 0, to: 10, color: 'purple' },
    { kind: 'text', at: [2.4, 1.6], text: 'Agrarian: poor,', color: 'gray' },
    { kind: 'text', at: [2.4, 0.7], text: 'fairly equal', color: 'gray' },
    { kind: 'text', at: [5, 9.3], text: 'Early industrialisation', color: 'gray' },
    { kind: 'text', at: [7.6, 1.6], text: 'Industry, education,', color: 'gray' },
    { kind: 'text', at: [7.6, 0.7], text: 'welfare spread', color: 'gray' },
  ],
  caption: 'Sketch of the inverted U described in the text (from student notes): inequality first rises, then falls as an economy industrialises.',
};

export const w3: WeekContent = {
  topic: {
    id: 'w3-industrial-revolution',
    week: 3,
    title: 'The British Industrial Revolution',
    summary:
      'What changed in Britain between 1700 and 1870, why it happened there first, who paid the price, and how industrialisation spread.',
    keyPoints: [
      'Between 1700 and 1870 British GDP grew about tenfold, population fourfold and GDP per head roughly doubled; crucially, growth was sustained.',
      'Preconditions: commercialisation and an industrious revolution, capitalist agriculture, secure institutions after 1688, and a booming London.',
      "London's growth caused a timber crisis that pushed Britain onto coal; the steam engine was invented to drain coal mines.",
      'Cotton was transformed by the jenny, water frame, mule and power loom.',
      'Allen: high wages and cheap energy made labour-saving machines profitable in Britain. Mokyr: an Enlightenment "culture of growth". Pomeranz: coal and colonies.',
      "Workers' real wages lagged behind GDP until about 1850 (Engels' pause); cities carried an urban health penalty.",
      'Others caught up with a standard package: national market, protective tariffs, banks, mass education.',
      "Pomeranz: around 1750 Europe's and Asia's cores were surprisingly alike; coal and colonies made the difference. Van Zanden: cheap books and rising literacy gave the North Sea area a long head start (the Little Divergence).",
    ],
    sections: [
      {
        heading: 'A new kind of growth',
        paragraphs: [
          'Between 1700 and 1870 the British economy grew about tenfold. Population quadrupled and GDP per head roughly doubled, defying the Malthusian logic. Growth of around 1.5% a year looks slow next to modern growth miracles, but Britain was pushing out the technological frontier rather than copying. What mattered most was that growth was sustained, with no stagnation or reversal.',
        ],
      },
      {
        heading: 'Preconditions',
        paragraphs: [
          'Commercialisation: households moved from making what they consumed to earning money to buy it. Jan de Vries calls this the industrious revolution: families worked longer hours for the market to afford new goods such as tea, coffee, sugar, tobacco and ready-made clothes. Around 1800, roughly 10% of an English working-class budget went on sugar, tea and coffee.',
          'Capitalist agriculture: enclosures created larger, individually controlled farms and encouraged investment (drainage, livestock, rotation). New crops, the seed drill and the Norfolk four-course rotation ended the fallow year. Higher farm productivity freed labour and fed growing cities.',
          'Institutions: after the Glorious Revolution of 1688 Parliament was supreme, property rights were protected and the investment climate improved. This cannot explain the wave of innovation on its own. Allen adds a twist: Parliament could also override property owners to push through enclosures, canals and turnpikes, something French kings could not do.',
          "London grew from about 50,000-70,000 people in 1550 to about 575,000 by 1700 (some 10% of the population), becoming Britain's main market for coal, wool, finance and overseas trade.",
        ],
      },
      {
        heading: 'From wood to coal',
        paragraphs: [
          "Before 1700 wood and charcoal were the main fuels. As London grew, firewood had to be hauled from ever further away, and after 1550 charcoal cost about twice as much as coal. Switching was not trivial: coal smoke made open-hearth medieval houses uninhabitable, so a new style of house with enclosed fireplaces and tall chimneys had to be developed.",
          "Coal production rose about 23-fold between 1700 and 1850. Britain moved from an organic energy economy (wood, muscle, wind and water) to fossil fuel: coal became 'subterranean forests'.",
        ],
      },
      {
        heading: 'The steam engine',
        paragraphs: [
          'Deeper coal mines flooded. In 1712 Thomas Newcomen built a practical steam engine to pump them out, using atmospheric pressure to drive a piston. The science (atmospheric pressure, vacuums) was pan-European, but the engine was developed in Britain because that is where there were many mines and coal was cheap enough to feed an engine that burned huge quantities of it.',
          'A long series of micro-inventions, notably by James Watt, cut coal use per horsepower-hour from 44 pounds in the 1730s to one pound by the late 19th century. Efficient engines could leave the coalfields and power Lancashire textile mills, railways (Stockton-Darlington, 1825) and ships. Steam is a general-purpose technology: it paid off decades after its invention, accounting for about half of British labour-productivity growth in the mid-19th century.',
        ],
      },
      {
        heading: 'Cotton',
        paragraphs: [
          "Before the Industrial Revolution, spinning and weaving were done by hand in rural households, often for urban merchants (proto-industrialisation). Indian cotton dominated world markets: in 1750 Bengal spun about 85 million pounds of cotton a year against Britain's 3 million.",
          "Hargreaves' spinning jenny (1764) spun many threads at once by hand. Arkwright's water frame (1769) used water-powered rollers. Crompton's mule (1779) combined both and spun finer yarn. Cartwright's power loom (1785) mechanised weaving. These machines owed little to science; they took years of trial and error.",
        ],
      },
      {
        heading: 'Why Britain? Three explanations',
        paragraphs: [
          'Robert Allen: a high-wage, cheap-energy economy. British wages were high relative to the price of capital and of energy, so machines that saved labour by using more capital and coal were profitable only there. In the 1780s an Arkwright mill earned about 40% in England, 9% in France and under 1% in India; about 20,000 jennies were installed in England, 900 in France and none in India. Technological change was directed by factor prices.',
          'Joel Mokyr: an "enlightened economy". The Scientific Revolution and Enlightenment created a culture of growth in which useful knowledge was collected, tested and shared through scientific societies (the Royal Society, 1660), journals, a reliable postal system and patents. This connected propositional knowledge ("what is true") with prescriptive knowledge ("how to make it work"). Allen looks at proximate incentives; Mokyr at the cultural and institutional background.',
          'Kenneth Pomeranz: coal and colonies (see the debate section below).',
        ],
        graphs: [
          ARKWRIGHT_RETURNS,
          JENNIES,
        ],
      },
      {
        heading: 'Costs of industrialisation',
        paragraphs: [
          "GDP per head rose, but many workers saw no real-wage gains until after 1850: Engels' pause. Fast population growth kept wages down while output per worker rose through machines, coal and capital. After 1870 productivity growth accelerated, population growth slowed and unions organised.",
          'Towns grew fast with crowded, damp, poorly built housing and little sanitation. This urban penalty, lower life expectancy in cities than in the countryside, was driven by contagious disease and coal smoke and disappeared only with sanitation reforms. Child labour was widespread. Britain also became the largest emitter of CO2.',
          'Britain became the workshop of the world: from importing Indian textiles it became the dominant textile exporter.',
        ],
      },
      {
        heading: 'Catching up: the standard model',
        paragraphs: [
          'After 1815 Western Europe and the US followed Britain. Allen describes a standard development package (promoted by Friedrich List): (1) a national market by abolishing internal tariffs and building transport; (2) an external tariff to protect infant industries from British competition; (3) banks to stabilise the currency and finance industry; (4) mass education. Germany is the model case, with Prussian primary schooling, a customs union (Zollverein), railways and big investment banks. Investment banks played no role in Britain itself.',
          'Continental countries adopted British technology only when it became profitable for them: improved cotton machinery after the 1820s and coke-fired blast furnaces in the 1860s, since France had cheap charcoal and dear coal.',
          'In the Second Industrial Revolution (from about 1850-1870) science and technology "married": chemistry, physics and medicine produced direct economic payoffs. The US and Germany overtook Britain; Japan began industrialising around 1870.',
        ],
      },
      {
        heading: 'Debate: Pomeranz and the Little Divergence',
        paragraphs: [
          "Pomeranz (2000) argues that the most commercialised regions of China (the Yangzi delta) and Europe were similar around 1750 and faced the same land constraints. Britain escaped thanks to (1) cheap coal close to its industrial centres (China's coal lay in the north-west, about 700 km from the textile regions) and (2) access to land-intensive goods (sugar, cotton, timber) and silver from its American colonies. He sees no European advantage in institutions. His method is a reciprocal comparison: asking the same questions of both regions instead of treating Europe as the norm.",
          'Allen shares the stress on coal but adds wages: in Britain labour was dear relative to fuel, in China the reverse. He doubts that Yangzi incomes matched England\'s.',
          'The Little Divergence (Van Zanden 2009) is the divergence within Europe: from the early modern period the North Sea area (England, the Low Countries) pulled ahead of southern and eastern Europe. Explanations include human capital (book production after the printing press, literacy), the European marriage pattern and labour markets, institutions, and trade. The skill premium, the wage of skilled relative to unskilled workers, is used as an indicator of how well a society accumulates skills.',
        ],
      },
      {
        heading: 'Steam in numbers',
        paragraphs: [
          "The lecture's table of stationary power in Britain (Crafts 2004, from Kanefsky) shows how slowly steam spread. In 1760 steam supplied about 5,000 horsepower out of 85,000 (6%); in 1800, 35,000 of 170,000 (about 20%); in 1830, 160,000 of 340,000, the same as water power; in 1870, about 90%; and in 1907, 98%. Almost a century after Newcomen, water still drove most factories: a classic general-purpose technology whose payoff came late.",
        ],
        graphs: [
          STEAM_SHARE,
        ],
      },
      {
        heading: 'Extra: living standards beyond wages (from student notes)',
        paragraphs: [
          "Kuznets curve: Simon Kuznets argued that inequality first rises and then falls as an economy industrialises (an inverted U). Agrarian economies are poor but fairly equal; early industrialisation concentrates gains among capital owners and urban workers; later, as more people move into industry and education and welfare spread, inequality falls.",
          'Household allocation: living standards depend not only on what a household earns but on how resources are shared within it. Main earners had more bargaining power, so women and children could receive less food, health care and schooling than wages or GDP per head suggest.',
          'Other measures: adult height reflects nutrition and disease in childhood, so historians use heights (for example of soldiers or prisoners) to track living standards. Age heaping, the tendency of people who do not know their exact age to round it to a number ending in 0 or 5, is used to measure numeracy: the more heaping, the less numerate a population.',
        ],
        graphs: [
          KUZNETS,
        ],
      },
      {
        heading: 'Extra: explaining the Little Divergence (from student notes)',
        paragraphs: [
          'The European marriage pattern (late marriage, many people never marrying, young women working for wages before marriage) is linked to more investment in skills and to well-functioning labour markets (De Moor & Van Zanden). One argument in the notes is that the Black Death raised wages, which made education more affordable and valuable. A low skill premium suggests skills were relatively abundant.',
          "Allen offers a different reading: literacy rose because the high-wage, commercial economy of north-western Europe made reading, writing and numeracy valuable and affordable. Globalisation spurred the north while American silver inflated Spain's prices and made its farms and workshops uncompetitive.",
        ],
      },
      {
        heading: 'Reading: a world of surprising resemblances (Pomeranz, The Great Divergence, Part One)',
        paragraphs: [
          "The mainstream view held that Europe was already uniquely rich before industrialisation, thanks to advantages built up over centuries: more livestock and capital, buildings that survived disasters better, and late marriage that kept population below its maximum. Comparing Europe's most advanced regions with the Yangzi delta, Japan and parts of India around 1750, Pomeranz finds surprising resemblances instead.",
          'Living standards were similar. Life expectancy in rural Japan and better-off parts of China was at least as high as in western Europe, and calorie intake of Chinese labourers compared well with that of English workers. East Asian families also limited births within marriage, by delaying and spacing children and sometimes by infanticide, so Europe\'s late-marriage pattern was not uniquely effective. China\'s long-distance grain trade was larger than Europe\'s, and Japan was more urbanised than western Europe.',
          "Europe had no clear lead in capital or average technology. It led in some fields (precision instruments, clocks, mining, pumps) but lagged in irrigation and farming, textile dyeing, porcelain, efficient stoves and urban sanitation. What it probably had were the world's best techniques in a few key sectors, which spread after 1750. Only in hindsight, once fossil fuels made energy abundant, did Europe's lead in using heat matter more than China's lead in saving it.",
          'The idea that high wages pushed Europeans into labour-saving inventions does not convince Pomeranz. Incomes in the Asian cores were comparable, and high wages can even hold back innovation when firms must pay for new machines out of their own profits. Many key early uses of coal (in brewing, glass and iron) saved fuel rather than labour, because coal was cheaper than wood.',
        ],
      },
      {
        heading: 'Reading: coal, colonies and markets (Pomeranz)',
        paragraphs: [
          "Coal was a matter of geographic luck. Britain's coal lay close to water transport, Europe's most commercial economy, skilled craftsmen and a society short of firewood. China's main deposits lay far from the Yangzi delta. British mines flooded, so they needed powerful pumps, which led to the steam engine; Chinese mines were dry and prone to explosions, which called for ventilation instead. Early engines were bulky and fuel-hungry and paid off mainly at the pithead, where fuel was almost free. The know-how was tacit, learned by doing in places where coal, demand and skills came together.",
          'Coal and colonies: coal relaxed the energy constraint, while the Americas supplied land-intensive goods (cotton, sugar, timber) that Europe could not have produced on its own limited land. Without both, Pomeranz argues, neither would have been decisive, and Europe\'s inventions might have mattered no more than the steady small improvements made in 18th-century China and India.',
          'Markets do not explain the gap either. Eighteenth-century China came closer to the textbook ideal of a market economy than western Europe: land could be bought, sold and rented relatively freely and labour was mobile, while Europe still had guild restrictions, serfdom in the east and customary limits on land use.',
          'Involution versus industrious revolution. Involution describes households adding ever more unpaid family labour, especially women\'s, at falling returns per hour, which leaves no incentive to buy labour-saving machines; it has been used to explain why China stagnated. The industrious revolution describes households working more for the market and buying goods they used to make. Pomeranz finds both patterns at both ends of Eurasia: in Europe too, people worked longer hours while grain wages and meat consumption fell. Proto-industrialisation (rural handicrafts for distant markets) could even be a dead end: it allowed earlier marriage, more children and falling wages.',
        ],
      },
      {
        heading: 'Reading: the Little Divergence and the printing press (Van Zanden 2009)',
        paragraphs: [
          'Real wages of unskilled workers in Antwerp, Amsterdam and London stayed at their high post-Black Death level, while elsewhere in Europe they fell from the late 15th century until about 1800. Van Zanden dates the start of this Little Divergence to the second half of the 15th century, earlier than the 17th century often assumed. The centre of growth moved from Flanders (to the 15th century) via Brabant (16th) and Holland (17th) to England (18th).',
          'England (a centralised monarchy with a feudal heritage, exporting wool) and the Low Countries (fragmented, highly urbanised, living from export industries and trade) had very different institutions and economies. So the common cause must lie at the micro level: how households behaved and invested, including the European marriage pattern and investment in skills and literacy.',
          'Printing was a rational response to Western European conditions after 1350: high wages, low interest rates (cheap capital), plenty of skilled workers and growing demand for books. Movable type is capital- and skill-intensive, saves labour and has large economies of scale. In China labour was cheap, capital dear and texts needed thousands of characters, so woodblock printing and hand copying remained the norm.',
          "Within a generation after the 1450s, real book prices fell by perhaps 85-90%, a communication revolution comparable to today's ICT, driven by economies of scale, learning effects, mobile printers and cheaper paper. Western Europe printed roughly 40 times more titles than China in 1522-1644, with a similar population. Literacy rose from about 10% around 1500 to about a third by 1800, highest in the Low Countries and England; Protestantism correlates strongly with literacy.",
          'Literacy bridges the knowledge of scholars and the skills of craftsmen. An older literature suggests about 40% male literacy is needed (but not sufficient) for sustained growth; the Dutch Republic before the 1580s and England around 1700 crossed that line. Book consumption predicts later real wages and 19th-century growth across countries, and Japan, with the most books per head in Asia, became its earliest moderniser. Van Zanden concludes that efficient institutions (low interest rates, apprenticeship systems) and high human capital gave the North Sea area a head start of 300-400 years.',
        ],
      },
    ],
    keyTerms: [
      {
        term: 'Industrious revolution',
        definition: 'De Vries: households worked longer for the market to buy new consumer goods, before and alongside industrialisation.',
      },
      { term: 'Enclosure', definition: 'Consolidating open fields and common land into privately owned, fenced farms.' },
      {
        term: 'High-wage economy',
        definition: "Allen: Britain's dear labour and cheap coal and capital made labour-saving technology profitable there first.",
      },
      {
        term: 'Directed technological change',
        definition: 'Innovation is steered by relative factor prices towards saving the expensive input.',
      },
      {
        term: 'Culture of growth',
        definition: "Mokyr: the Enlightenment belief that useful knowledge should be gathered, tested and shared, linking science and craft.",
      },
      {
        term: 'Propositional vs prescriptive knowledge',
        definition: 'Mokyr: knowing "what is true" about nature versus knowing "how to do" something in practice.',
      },
      {
        term: 'General-purpose technology',
        definition: 'A technology with many uses (steam, electricity, computers) whose payoff arrives decades after invention.',
      },
      {
        term: "Engels' pause",
        definition: 'Period (to about 1850) when British GDP per head rose but real wages stagnated.',
      },
      {
        term: 'Urban penalty',
        definition: 'Lower life expectancy in industrial cities due to crowding, poor sanitation, contagious disease and coal smoke.',
      },
      {
        term: 'Standard development model',
        definition: 'National market, protective tariffs, investment banks and mass education: how the West caught up with Britain.',
      },
      {
        term: 'Little Divergence',
        definition: 'North-western Europe pulling ahead of southern and eastern Europe in the early modern period.',
      },
      {
        term: 'Reciprocal comparison',
        definition: 'Pomeranz: comparing Europe and Asia with the same questions both ways, instead of treating Europe as the norm.',
      },
      {
        term: 'Skill premium',
        definition: 'Wage of skilled relative to unskilled labour; an indicator of how well a society builds up skills.',
      },
      {
        term: 'Kuznets curve',
        definition: 'Inequality first rises and then falls as an economy industrialises (an inverted U).',
      },
      {
        term: 'Age heaping',
        definition: 'Rounding ages to numbers ending in 0 or 5; a historical measure of (in)numeracy.',
      },
      {
        term: 'European marriage pattern',
        definition: 'Late marriage, many never marrying and young women working for wages before marriage, typical of north-western Europe.',
      },
      {
        term: 'Surprising resemblances',
        definition: "Pomeranz's finding that Europe's and Asia's core regions had similar living standards, markets and technology around 1750.",
      },
      {
        term: 'Coal and colonies',
        definition: 'Two windfalls that freed Europe from the limits of its land: nearby coal for energy and American land-intensive goods.',
      },
      {
        term: 'Involution',
        definition: 'Output growing through ever more family labour at falling returns per hour, with no incentive to mechanise.',
      },
      {
        term: 'Proto-industrialisation',
        definition: 'Rural handicraft production for distant markets before factories; it could lead to growth or to a dead end.',
      },
      {
        term: 'Land-saving innovation',
        definition: 'Technology that raises output without more land, e.g. coal replacing wood as fuel.',
      },
      {
        term: 'Economies of scale',
        definition: 'Falling cost per unit as output grows, e.g. longer print runs making each book cheaper.',
      },
      {
        term: 'Literacy threshold',
        definition: 'The idea that about 40% male literacy is necessary, but not sufficient, for sustained growth.',
      },
    ],
    readings: [
      'Allen, R. C. (2011). Global Economic History: A Very Short Introduction, ch. 3-4. Oxford University Press.',
      'Pomeranz, K. (2000). The Great Divergence, Part One (A world of surprising resemblances). Princeton University Press.',
      'Van Zanden, J. L. (2009). The Long Road to the Industrial Revolution, introduction to the Little Divergence and ch. 6 (the printing press). Brill.',
    ],
  },

  basics: {
    id: 'w3-basics',
    title: 'The Industrial Revolution',
    description: 'Week 3 · Coal, steam, cotton',
    lessons: [
      {
        id: 'w3-b1',
        title: 'Before the machines',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b1-01',
            type: 'choice',
            prompt: 'Roughly how much did the British economy (GDP) grow between 1700 and 1870?',
            options: ['About tenfold', 'About doubled', 'About fiftyfold', 'It barely grew'],
            answer: 0,
            explanation: 'Population grew about fourfold and GDP per head roughly doubled.',
          },
          {
            id: 'w3b1-02',
            type: 'choice',
            prompt: 'What did Jan de Vries call the "industrious revolution"?',
            options: [
              'Households working longer for the market to buy new consumer goods',
              'Factories replacing household production of cloth and beer',
              'Workers organising in unions to win shorter working hours',
              'Government workhouses that put the poor to work for the market',
            ],
            answer: 0,
            explanation: 'Tea, sugar and coffee took about 10% of working-class budgets around 1800.',
          },
          {
            id: 'w3b1-03',
            type: 'choice',
            prompt: 'What was the key change brought by the Norfolk four-course rotation?',
            options: ['No more fallow year', 'Farming without horses', 'Growing only wheat', 'Farming on common land'],
            answer: 0,
          },
          {
            id: 'w3b1-04',
            type: 'fill',
            text: 'After the Glorious Revolution of ___, Parliament became supreme in England.',
            options: ['1688', '1649', '1776', '1815'],
            answer: '1688',
            explanation: 'James II fled and Parliament gave the crown to William and Mary.',
          },
          {
            id: 'w3b1-05',
            type: 'choice',
            prompt: 'Why did Londoners switch from wood to coal?',
            options: [
              'As London grew, wood had to come from further away and became dearer than coal',
              'Coal burned more cleanly than wood, so it was healthier for city dwellers',
              'Parliament banned cutting trees to save timber for the navy',
              'Cheap coal began arriving from new mines in the colonies',
            ],
            answer: 0,
          },
          {
            id: 'w3b1-06',
            type: 'truefalse',
            statement: 'Switching to coal was easy: households simply burned coal in their existing open hearths.',
            answer: false,
            explanation: 'Coal smoke made medieval houses uninhabitable; enclosed fireplaces and chimneys had to be developed.',
          },
          {
            id: 'w3b1-07',
            type: 'truefalse',
            statement: 'Higher agricultural productivity was a precondition for urbanisation, because cities need a food surplus.',
            answer: true,
          },
        ],
      },
      {
        id: 'w3-b2',
        title: 'Steam and cotton',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b2-01',
            type: 'choice',
            prompt: 'Why was the steam engine originally invented?',
            options: [
              'To pump water out of coal mines',
              'To power textile machines',
              'To drive railway locomotives',
              'To generate electricity',
            ],
            answer: 0,
          },
          {
            id: 'w3b2-02',
            type: 'fill',
            text: 'Thomas ___ built the first practical steam engine in 1712.',
            options: ['Newcomen', 'Watt', 'Arkwright', 'Trevithick'],
            answer: 'Newcomen',
            explanation: 'Watt later made the engine far more fuel-efficient.',
          },
          {
            id: 'w3b2-03',
            type: 'match',
            prompt: 'Match the invention to the inventor',
            pairs: [
              ['Spinning jenny', 'Hargreaves'],
              ['Water frame', 'Arkwright'],
              ['Spinning mule', 'Crompton'],
              ['Power loom', 'Cartwright'],
            ],
          },
          {
            id: 'w3b2-04',
            type: 'order',
            prompt: 'Put these inventions in chronological order',
            items: ['Newcomen steam engine', 'Spinning jenny', 'Water frame', 'Spinning mule', 'Power loom'],
            explanation: '1712, 1764, 1769, 1779, 1785.',
          },
          {
            id: 'w3b2-05',
            type: 'truefalse',
            statement: 'Early Newcomen engines were fuel-efficient and quickly spread far beyond the coalfields.',
            answer: false,
            explanation: 'They burned vast amounts of coal, so they paid only at the mines.',
          },
          {
            id: 'w3b2-06',
            type: 'choice',
            prompt: 'What is a general-purpose technology?',
            options: [
              'A technology with many uses whose payoff comes decades after invention',
              'A simple machine that any worker can operate without training',
              'A technology developed and paid for by the government',
              'A technology that is used in the same way in every country',
            ],
            answer: 0,
            explanation: 'Steam, electricity and computers are classic examples.',
          },
          {
            id: 'w3b2-07',
            type: 'choice',
            prompt: 'Which spinning machine combined the jenny and the water frame to spin very fine yarn?',
            options: ["Crompton's mule", "Cartwright's power loom", "Hargreaves' jenny", "Newcomen's engine"],
            answer: 0,
          },
        ],
      },
      {
        id: 'w3-b3',
        title: 'Why Britain?',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b3-01',
            type: 'match',
            prompt: 'Match the scholar to their argument',
            pairs: [
              ['Allen', 'High wages, cheap energy'],
              ['Mokyr', 'Culture of growth'],
              ['Pomeranz', 'Coal and colonies'],
              ['De Vries', 'Industrious revolution'],
            ],
          },
          {
            id: 'w3b3-02',
            type: 'choice',
            prompt: 'In the 1780s an Arkwright mill earned about 40% a year in England. What did it earn in India?',
            options: ['Under 1%', 'About 9%', 'About 40%', 'Over 60%'],
            answer: 0,
            explanation: 'France: about 9%. That is why about 150 mills were built in Britain, 4 in France and none in India.',
          },
          {
            id: 'w3b3-03',
            type: 'choice',
            prompt: 'In Mokyr\'s terms, "water boils at 100°C at sea level" is an example of...',
            options: ['Propositional knowledge', 'Prescriptive knowledge', 'Tacit knowledge', 'A patent'],
            answer: 0,
            explanation: 'Propositional = what is true. Prescriptive = how to make something work.',
          },
          {
            id: 'w3b3-04',
            type: 'truefalse',
            statement: 'Mokyr sees scientific societies such as the Royal Society (1660) as institutions that spread useful knowledge.',
            answer: true,
          },
          {
            id: 'w3b3-05',
            type: 'choice',
            prompt: "What is \"Engels' pause\"?",
            options: [
              'A period when GDP per head rose but real wages stagnated',
              'A period when invention slowed down after the first machines',
              'A wave of strikes that stopped factory work in the 1840s',
              'A period when population growth paused because of cholera',
            ],
            answer: 0,
          },
          {
            id: 'w3b3-06',
            type: 'choice',
            prompt: 'What caused the "urban penalty" in industrialising England?',
            options: [
              'Contagious disease, crowding, poor sanitation and coal smoke',
              'Higher food prices in cities than in the countryside',
              'Factory accidents, which killed most urban workers',
              'Migrants bringing malaria from the colonies to the ports',
            ],
            answer: 0,
          },
          {
            id: 'w3b3-07',
            type: 'fill',
            text: 'Pomeranz asks the same questions of Europe and China in both directions: a ___ comparison.',
            options: ['reciprocal', 'Eurocentric', 'counterfactual', 'quantitative'],
            answer: 'reciprocal',
          },
        ],
      },
      {
        id: 'w3-b4',
        title: 'Catching up',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b4-01',
            type: 'choice',
            prompt: "Which policy was NOT part of the 'standard model' others used to catch up with Britain?",
            options: [
              'Unilateral free trade with Britain',
              'Abolishing internal tariffs and building transport',
              'External tariffs to protect infant industries',
              'Mass education',
            ],
            answer: 0,
            explanation: 'The fourth element was creating banks to stabilise the currency and finance industry.',
          },
          {
            id: 'w3b4-02',
            type: 'truefalse',
            statement: 'Investment banks were central to financing the British Industrial Revolution.',
            answer: false,
            explanation: 'Allen: they played no role in Britain but were prominent on the continent (e.g. Crédit Mobilier).',
          },
          {
            id: 'w3b4-03',
            type: 'choice',
            prompt: 'What is the "Little Divergence"?',
            options: [
              'North-western Europe pulling ahead of southern and eastern Europe',
              'Western Europe pulling ahead of China and India after 1800',
              'The growing gap between rich and poor within Britain',
              'Southern Europe pulling ahead of the north in the Renaissance',
            ],
            answer: 0,
          },
          {
            id: 'w3b4-04',
            type: 'choice',
            prompt: 'What set the Second Industrial Revolution apart from the first?',
            options: [
              'Innovations drew directly on science, such as chemistry and physics',
              'It happened only in Britain, which kept its technological lead',
              'It relied on water power rather than steam',
              'Innovations came from craftsmen with no links to science',
            ],
            answer: 0,
          },
          {
            id: 'w3b4-05',
            type: 'order',
            prompt: 'Put these industrialisation waves in order',
            items: [
              'Britain',
              'Western Europe and the United States',
              'Japan',
              'South Korea and the other Asian tigers',
            ],
            explanation: 'c. 1760, after 1815, around 1870, 1960s.',
          },
          {
            id: 'w3b4-06',
            type: 'choice',
            prompt: 'What is the skill premium?',
            options: [
              'The wage of skilled workers relative to unskilled workers',
              'The share of workers who completed an apprenticeship',
              'A bonus paid by guilds to their most skilled members',
              'The extra output a skilled worker produces per day',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w3-b5',
        title: 'Inequality, heights and numeracy',
        topicId: 'w3-industrial-revolution',
        fromNotes: true,
        exercises: [
          {
            id: 'w3b5-01',
            type: 'choice',
            prompt: 'What does the Kuznets curve describe?',
            options: [
              'Inequality first rising, then falling as an economy industrialises',
              'Inequality falling steadily as an economy industrialises',
              'Population first rising, then falling as incomes grow',
              'Wages rising faster than GDP during industrialisation',
            ],
            answer: 0,
          },
          {
            id: 'w3b5-02',
            type: 'order',
            prompt: 'Put the stages behind the Kuznets curve in order',
            items: [
              'Poor, agrarian and fairly equal',
              'Early industry: gains go to capital owners and cities',
              'Industry, schooling and welfare spread',
              'Inequality falls again',
            ],
          },
          {
            id: 'w3b5-03',
            type: 'choice',
            prompt: 'Why can household income hide inequality?',
            options: [
              'Resources were not shared equally: main earners got more than women and children',
              'Households hid part of their income from tax collectors and surveys',
              'Household income is always measured before taxes are paid',
              'Children usually earned more than their parents in factories',
            ],
            answer: 0,
          },
          {
            id: 'w3b5-04',
            type: 'choice',
            prompt: 'What does the average adult height of a population tell historians?',
            options: [
              'How well people were fed and how healthy they were as children',
              'How much physical labour people did as adults',
              'How large the share of immigrants in the population was',
              'How much meat the richest households could afford',
            ],
            answer: 0,
          },
          {
            id: 'w3b5-05',
            type: 'choice',
            prompt: 'What is age heaping, and what is it used to measure?',
            options: [
              'Rounding ages to numbers ending in 0 or 5; a measure of numeracy',
              'Adding years to your age to get a job; a measure of child labour',
              'Ageing populations heaping up in cities; a measure of urbanisation',
              'Old people moving in with their children; a measure of poverty',
            ],
            answer: 0,
          },
          {
            id: 'w3b5-06',
            type: 'choice',
            prompt: 'What characterises the European marriage pattern?',
            options: [
              'Late marriage, many never marrying, women working for wages before marriage',
              'Early marriage arranged by parents, with large extended households',
              'Universal marriage in the teens and very high fertility',
              'Marriage only allowed after inheriting land from one\'s parents',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w3-b6',
        title: 'Reading: surprising resemblances',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b6-01',
            type: 'choice',
            prompt: 'What is the core claim of "a world of surprising resemblances"?',
            options: [
              "Europe's and Asia's core regions were alike around 1750",
              'Europe was far richer than Asia long before 1750',
              "China's economy collapsed under the Qing after 1700",
              "India's living standards were the highest in Eurasia",
            ],
            answer: 0,
          },
          {
            id: 'w3b6-02',
            type: 'truefalse',
            statement: 'Before 1800 only Europeans limited the number of children they had; East Asian families had no control over fertility.',
            answer: false,
            explanation: 'East Asian families delayed and spaced births and sometimes used infanticide. Chinese birth rates were lower than European ones.',
          },
          {
            id: 'w3b6-03',
            type: 'multi',
            prompt: 'In which fields did parts of Asia still lead Europe around 1750?',
            options: [
              'Irrigation and farming methods',
              'Efficient stoves for cooking and heating',
              'Textile dyeing and porcelain',
              'Clean water and urban sanitation',
              'Precision instruments and clocks',
              'Pumps for draining mines',
            ],
            answers: [0, 1, 2, 3],
            explanation: 'Instruments, clocks and mining pumps were among the fields where Europe led.',
          },
          {
            id: 'w3b6-04',
            type: 'choice',
            prompt: "If Europe's productivity was no higher in 1750, how did it gain a clear technological lead by 1850?",
            options: [
              'Its best techniques were world-leading and then spread',
              'It copied Chinese machines after the Opium Wars',
              'Its average technology was already far ahead in 1750',
              'Its governments banned all older techniques by law',
            ],
            answer: 0,
            explanation: "Best practice in a few key sectors spread after 1750, narrowing the gap between Europe's best and average technology.",
          },
          {
            id: 'w3b6-05',
            type: 'choice',
            prompt: 'Why did the steam engine grow out of British rather than Chinese mines?',
            options: [
              'British mines flooded and needed pumps; Chinese mines needed air',
              'Chinese miners had no idea that air pressure existed',
              'Chinese law banned machines in all state-owned mines',
              'British mines were shallower, so engines cost less',
            ],
            answer: 0,
            explanation: 'Dry Chinese mines faced explosions, which called for ventilation rather than powerful pumps.',
          },
          {
            id: 'w3b6-06',
            type: 'fill',
            text: 'Europe escaped the limits of its land thanks to two windfalls: coal and ___.',
            options: ['colonies', 'guilds', 'banks', 'printing'],
            answer: 'colonies',
          },
          {
            id: 'w3b6-07',
            type: 'match',
            prompt: 'Match the concept to its meaning',
            pairs: [
              ['Involution', 'More family labour, falling returns'],
              ['Industrious revolution', 'Working more to buy market goods'],
              ['Proto-industrialisation', 'Rural crafts for distant markets'],
              ['Land-saving innovation', 'More output from the same land'],
            ],
          },
          {
            id: 'w3b6-08',
            type: 'choice',
            prompt: "How did 18th-century China's land and labour markets compare with western Europe's?",
            options: [
              'China was closer to the free-market ideal',
              'Europe had far freer land and labour markets',
              'Both were equally far from any real market',
              'China had no markets for land or labour at all',
            ],
            answer: 0,
            explanation: 'Europe still had guild restrictions, serfdom in the east and customary limits on land use.',
          },
        ],
      },
      {
        id: 'w3-b7',
        title: 'Reading: books and the Little Divergence',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b7-01',
            type: 'choice',
            prompt: 'When did real wages in the North Sea area start to pull away from the rest of Europe, according to the reading?',
            options: [
              'In the second half of the 15th century',
              'In the 17th century, with Dutch trade',
              'Only after the Industrial Revolution',
              'Right after the Black Death of 1348',
            ],
            answer: 0,
            explanation: 'Wages stayed at post-plague levels in Antwerp, Amsterdam and London, but fell elsewhere from about 1450-1500.',
          },
          {
            id: 'w3b7-02',
            type: 'choice',
            prompt: 'Why look for the cause of the Little Divergence in household behaviour rather than in political institutions?',
            options: [
              'England and the Low Countries had very different institutions',
              'England and the Low Countries had identical political systems',
              'Political institutions were the same all over Europe',
              'There are no sources at all on early modern institutions',
            ],
            answer: 0,
          },
          {
            id: 'w3b7-03',
            type: 'choice',
            prompt: 'Why was movable-type printing a rational choice in 15th-century Western Europe but not in China?',
            options: [
              'Europe had dear labour and cheap capital; China the reverse',
              'China had no paper, so printing was impossible there',
              'Chinese rulers banned every form of printing in 1400',
              'Chinese texts were too short to be worth printing',
            ],
            answer: 0,
            explanation: 'Chinese texts also needed thousands of characters, which made type expensive; woodblock printing suited a smaller market.',
          },
          {
            id: 'w3b7-04',
            type: 'fill',
            text: 'Within a generation after the invention of printing, real book prices fell by roughly ___.',
            options: ['85-90%', '10-15%', '40-50%', '99%'],
            answer: '85-90%',
          },
          {
            id: 'w3b7-05',
            type: 'truefalse',
            statement: 'Literacy in Western Europe rose from about 10% around 1500 to about a third by 1800.',
            answer: true,
            explanation: 'It rose fastest in the Low Countries and England.',
          },
          {
            id: 'w3b7-06',
            type: 'choice',
            prompt: 'Which factor correlates most strongly with high literacy and book consumption in early modern Europe?',
            options: ['Protestantism', 'Catholicism', 'Absolute monarchy', 'A large army'],
            answer: 0,
          },
          {
            id: 'w3b7-07',
            type: 'choice',
            prompt: 'What does the literacy-threshold idea claim?',
            options: [
              'About 40% male literacy is needed, but not enough, for growth',
              'Growth starts automatically once 40% of men can read',
              'Literacy only matters once it passes 90% of adults',
              'Literacy has no measurable effect on economic growth',
            ],
            answer: 0,
          },
          {
            id: 'w3b7-08',
            type: 'multi',
            prompt: 'Why did book prices fall so far after the invention of printing?',
            options: [
              'Economies of scale from longer print runs',
              'Learning effects as output grew',
              'Mobile printers spreading the know-how',
              'Cheaper paper',
              'Government subsidies for books',
              'A ban on copying books by hand',
            ],
            answers: [0, 1, 2, 3],
          },
        ],
      },
      {
        id: 'w3-b8',
        title: 'Graphs: steam and the high-wage economy',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3b8-01',
            type: 'choice',
            graph: STEAM_QUESTION,
            prompt: 'Around which year did steam supply as much stationary power as water?',
            options: ['1830', '1760', '1800', '1907'],
            answer: 0,
          },
          {
            id: 'w3b8-02',
            type: 'truefalse',
            graph: STEAM_QUESTION,
            statement: 'By 1800 steam had replaced water as the main source of power in British factories.',
            answer: false,
            explanation: 'In 1800 steam supplied only about a fifth of stationary power; water still drove most factories.',
          },
          {
            id: 'w3b8-03',
            type: 'choice',
            graph: STEAM_QUESTION,
            prompt: 'What does the slow spread of steam show about general-purpose technologies?',
            options: ['Their payoff can come decades after invention', 'They spread within a few years of invention', 'They replace older technologies at once', 'They only ever matter in mining'],
            answer: 0,
          },
          {
            id: 'w3b8-04',
            type: 'choice',
            graph: ARKWRIGHT_RETURNS,
            prompt: 'Why did an Arkwright mill earn so much more in England than in France or India?',
            options: ['Labour was dear relative to capital and energy', 'English workers were more skilled than others', 'English mills needed no energy at all', 'Cotton was cheaper in England than in India'],
            answer: 0,
          },
          {
            id: 'w3b8-05',
            type: 'choice',
            graph: JENNIES,
            prompt: 'On Allen\'s view, why were so many more jennies installed in England?',
            options: ['They paid only where labour was dear', 'Only England knew how to build them', 'France and India banned the machines', 'India had no cotton industry at all'],
            answer: 0,
          },
        ],
      },
    ],
  },

  advanced: {
    id: 'w3-advanced',
    title: 'Industrial Revolution: debates',
    description: 'Week 3 · Weigh Allen, Mokyr and Pomeranz',
    lessons: [
      {
        id: 'w3-a1',
        title: 'Allen vs Mokyr vs Pomeranz',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3a1-01',
            type: 'choice',
            prompt:
              'A new machine halves the labour needed per pound of yarn but doubles the capital needed. Where is it most likely to be adopted first?',
            options: [
              'Where wages are high relative to the cost of capital',
              'Where wages are low and capital is expensive',
              'Wherever the inventor happens to live',
              'Where population is growing fastest',
            ],
            answer: 0,
            explanation: "That is Allen's logic for 18th-century England versus France and India.",
          },
          {
            id: 'w3a1-02',
            type: 'choice',
            prompt: 'Which fact best supports Allen over a purely cultural explanation of the Industrial Revolution?',
            options: [
              'Steam science was known across Europe, but engines were built where coal was cheap',
              'Britain had the Royal Society, which spread useful knowledge among inventors',
              'British workers were more literate than workers anywhere else in Europe',
              "Newton was English, and inventors were inspired by his laws of motion",
            ],
            answer: 0,
          },
          {
            id: 'w3a1-03',
            type: 'choice',
            prompt:
              "Pomeranz's counterfactual: if Britain had its coal but no access to the Americas, what would have held it back?",
            options: [
              'Land constraints on food, cotton and timber',
              'A shortage of workers willing to mine coal',
              'A lack of the science needed for steam',
              'High interest rates on factory loans',
            ],
            answer: 0,
            explanation: 'The New World supplied land-intensive goods that relieved pressure on English land.',
          },
          {
            id: 'w3a1-04',
            type: 'truefalse',
            statement: "Allen's and Pomeranz's explanations are fully incompatible.",
            answer: false,
            explanation:
              'Both stress coal. Allen even concludes that the California School is right that Britain industrialised because of coal and commerce, but he adds high wages.',
          },
          {
            id: 'w3a1-05',
            type: 'choice',
            prompt: "Why couldn't the Yangzi delta simply follow Britain onto coal?",
            options: [
              "China's coal lay far from the textile regions, and fuel was dear relative to labour",
              'Chinese law banned coal mining to protect the forests and the farmland',
              'China had almost no coal, so it had to keep burning wood and charcoal',
              'Chinese spinners destroyed every machine, as the Luddites did in England',
            ],
            answer: 0,
          },
          {
            id: 'w3a1-06',
            type: 'choice',
            prompt: 'How does Mokyr\'s approach differ from Allen\'s?',
            options: [
              'Mokyr looks at culture and institutions; Allen at the price incentives for innovators',
              'Mokyr looks at wages and energy prices; Allen at culture and scientific societies',
              'Mokyr denies that Britain was first; Allen says it started in the Netherlands',
              'They make the same argument but use different data for different countries',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w3-a2',
        title: 'Spread and costs',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3a2-01',
            type: 'choice',
            prompt: "Why did British engineers end up 'undoing' Britain's advantage?",
            options: [
              'They made machines efficient enough to pay where coal was dear or labour cheap',
              'They emigrated to the US and took their knowledge with them',
              'They refused to patent their inventions, so anyone could copy them',
              'They moved British factories to India to use its cheap labour',
            ],
            answer: 0,
            explanation: 'Coal use per horsepower-hour fell from 44 lb to 1 lb, so steam paid almost everywhere.',
          },
          {
            id: 'w3a2-02',
            type: 'choice',
            prompt: 'Why did France keep smelting iron with charcoal long after Britain switched to coke?',
            options: [
              'France had cheap charcoal from forests and expensive coal',
              'French law banned coke because of the smoke it produced',
              'French engineers did not know how coke smelting worked',
              'Charcoal iron was stronger and needed for French cannons',
            ],
            answer: 0,
            explanation: 'Coke furnaces only beat charcoal there after further improvements, in the 1860s.',
          },
          {
            id: 'w3a2-03',
            type: 'truefalse',
            statement: 'Most key inventions of the First Industrial Revolution relied directly on new scientific discoveries.',
            answer: false,
            explanation:
              'Cotton machines were the product of years of trial-and-error engineering. Science-based innovation is typical of the Second Industrial Revolution.',
          },
          {
            id: 'w3a2-04',
            type: 'choice',
            prompt: "What explains Engels' pause?",
            options: [
              'Fast population growth held wages down while machines raised output',
              'Wars with France destroyed factories and cut output per worker',
              'Workers refused to use machines, so productivity did not rise',
              'Coal became so expensive that factories had to cut wages',
            ],
            answer: 0,
          },
          {
            id: 'w3a2-05',
            type: 'choice',
            prompt:
              "A referee reviews Van Zanden's work on literacy. Which criticism concerns measurement?",
            options: [
              'Signing your name may not mean you can really read and write',
              'The Netherlands is too small a country to draw conclusions from',
              'Printing presses were too expensive to explain book production',
              'Literacy has nothing to do with income or economic growth',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w3-a4',
        title: 'Reading: testing the explanations',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3a4-01',
            type: 'choice',
            prompt: 'Why might high wages hold back, rather than encourage, new technology in an early modern economy?',
            options: [
              'They cut the profits firms needed to pay for new machines',
              'Workers with high wages always refused to use machines',
              'High wages made capital goods impossible to import',
              'Governments taxed high-wage firms out of business',
            ],
            answer: 0,
            explanation: 'Without bank finance, machines had to be paid for out of retained profits, which a high wage bill squeezes.',
          },
          {
            id: 'w3a4-02',
            type: 'choice',
            prompt: 'Early uses of coal in brewing, glass-making and iron mainly saved...',
            options: [
              'fuel costs, since coal was cheaper than wood',
              'labour, since coal needed fewer workers',
              'capital, since coal furnaces were smaller',
              'transport, since coal was mined in cities',
            ],
            answer: 0,
          },
          {
            id: 'w3a4-03',
            type: 'truefalse',
            statement: 'The reading concludes that Europe industrialised first because it had the most efficient markets in Eurasia.',
            answer: false,
            explanation: 'China came closer to the market ideal; the decisive difference was coal and colonies.',
          },
          {
            id: 'w3a4-04',
            type: 'choice',
            prompt: 'Book consumption around 1750-1800 strongly predicts GDP growth in 1820-1913 across countries. What is the main caution before reading this as causal?',
            options: [
              'Richer places may simply buy more books (reverse causality)',
              'Books were too expensive for anyone to buy around 1800',
              'There are no estimates of book production before 1900',
              'Book production was the same in every country',
            ],
            answer: 0,
            explanation: 'Does income raise literacy, or literacy income? Both may also share a third cause, such as efficient institutions.',
          },
          {
            id: 'w3a4-05',
            type: 'multi',
            prompt: 'Which findings challenge the idea that Europe was uniquely rich before 1800?',
            options: [
              'Similar life expectancy in Japan and parts of China',
              'Comparable calorie intake of Chinese labourers',
              'A larger long-distance grain trade in China',
              'Lower fertility in East Asian families',
              'Far more books printed per head in Europe',
              'Higher literacy in the Low Countries',
            ],
            answers: [0, 1, 2, 3],
            explanation: 'The last two point to a European lead in human capital, which is the other side of the debate.',
          },
          {
            id: 'w3a4-06',
            type: 'open',
            prompt: 'Compare the "surprising resemblances" view with the human-capital view of why (north-western) Europe pulled ahead. Where do they disagree, and what evidence would help decide?',
            modelAnswer:
              'The resemblances view compares the advanced regions of Europe and Asia and finds similar living standards, markets and average technology around 1750, so it sees a late and largely fortunate break: coal close to industrial centres and colonies supplying land-intensive goods. The human-capital view compares the North Sea area with the rest of Europe and Asia and finds a long head start from the late Middle Ages: low skill premiums, cheap books after the printing press, rising literacy and efficient institutions. They disagree on timing (a late, contingent break versus a long build-up) and on causes (resources versus knowledge and institutions). Comparable wage, literacy and book-production data for the Yangzi delta and England, and tests of whether human capital predicts growth once resources are accounted for, would help decide.',
            keyPoints: [
              'Resemblances view: similar cores in 1750; coal and colonies decided',
              'Human-capital view: a long build-up in the North Sea area',
              'Disagreement on timing: late break versus long head start',
              'Disagreement on causes: resources versus knowledge and institutions',
              'Evidence: comparable wage, literacy and book data across regions',
            ],
          },
        ],
      },
      {
        id: 'w3-a3',
        title: 'Think it through',
        topicId: 'w3-industrial-revolution',
        exercises: [
          {
            id: 'w3a3-01',
            type: 'choice',
            prompt:
              'In 1800 British steam engines supplied 35,000 of 170,000 horsepower of stationary power, nearly a century after Newcomen. What does this illustrate?',
            options: [
              'A general-purpose technology pays off slowly, after many improvements',
              'Steam engines were banned from most factories until 1830',
              'British inventors had lost interest in steam by 1800',
              'Water power was always more efficient than steam power',
            ],
            answer: 0,
            explanation: "That's about 20%; steam only matched water power around 1830 and reached 98% by 1907.",
          },
          {
            id: 'w3a3-02',
            type: 'multi',
            prompt: 'According to Allen, what made it pay to develop the steam engine in Britain rather than in France or China?',
            options: [
              'Britain had far more coal mines that needed draining',
              'Coal at the pithead was cheap enough to feed wasteful engines',
              'Labour was expensive relative to energy',
              'Only British scientists understood atmospheric pressure',
              'British workers were cheaper than Chinese workers',
            ],
            answers: [0, 1, 2],
            explanation: 'The science was pan-European; the incentives were British.',
          },
          {
            id: 'w3a3-03',
            type: 'open',
            prompt: 'Why did the Industrial Revolution happen in Britain rather than China? Use both Allen and Pomeranz.',
            modelAnswer:
              "Pomeranz argues that the Yangzi delta and England were broadly similar around 1750 and both faced land constraints; Britain escaped because it had cheap coal close to its industrial regions (China's lay far away in the north-west) and because the Americas supplied land-intensive goods such as cotton, sugar and timber, plus silver. Allen agrees that coal mattered but adds factor prices: British wages were high relative to the cost of capital and energy, so labour-saving machines paid in Britain (an Arkwright mill earned about 40% there, under 1% in India), and Britain's large mining industry made the steam engine worth developing. Allen doubts that Yangzi incomes really matched England's. Both reject purely cultural or institutional explanations of the timing.",
            keyPoints: [
              'Pomeranz: Yangzi delta and England similar around 1750 (reciprocal comparison)',
              'Pomeranz: accessible coal in Britain, far from industry in China',
              'Pomeranz: New World land-intensive goods and silver relieved land constraints',
              'Allen: high wages relative to capital and energy made machines profitable',
              'Allen: big coal-mining sector made the steam engine worth developing',
            ],
          },
          {
            id: 'w3a3-04',
            type: 'open',
            prompt: 'Was the Industrial Revolution good for British workers? Weigh the evidence.',
            modelAnswer:
              "In the short run, much less than GDP suggests. During Engels' pause (to about the 1840s) output per worker rose while real wages stagnated, as rapid population growth held wages down and gains went to capital owners (consistent with the rising part of a Kuznets curve). Cities carried an urban penalty of disease and coal smoke, child labour was widespread and housing was poor. In the long run, however, the Industrial Revolution broke the Malthusian trap: after about 1850 real wages and life expectancy rose steadily, and sustained growth eventually made workers far richer than any earlier generation. The answer depends on the time horizon and on which workers you mean.",
            keyPoints: [
              "Engels' pause: output rose but real wages stagnated until about the 1840s",
              'Population growth held wages down; gains went to capital first',
              'Urban penalty, child labour, pollution and poor housing',
              'After about 1850 real wages and health improved',
              'Long run: escape from the Malthusian trap',
            ],
          },
          {
            id: 'w3a3-05',
            type: 'choice',
            prompt:
              'Van Zanden links the Little Divergence to human capital; some link literacy to Protestant Bible reading. What evidence does Allen use against the religious explanation?',
            options: [
              'Catholic Belgium and north-eastern France were as literate as Protestant regions',
              'Protestant Prussia had the lowest literacy rate in Europe around 1800',
              'Literacy in England fell sharply after the Reformation began',
              'Most books printed in the 16th century were about science, not religion',
            ],
            answer: 0,
            explanation: 'Allen attributes the rise in literacy to the high-wage, commercial economy instead.',
          },
        ],
      },
    ],
  },
};
