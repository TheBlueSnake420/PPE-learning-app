import type { Graph, WeekContent } from '../../types';

// Teaching week 4 - Supply and demand: markets with many buyers and sellers
// Sources: The Economy 2.0: Microeconomics (CORE Econ 2023), Unit 8. No lecture slides yet.
// Calculus extensions are left out.

// Graphs used in the study material and the exercises. Where the text gives only one or two
// points, the curves are straight lines through them and the caption says it is a sketch.

const BOOKS_AXES = {
  x: { label: 'Textbooks', max: 56, ticks: [0, 8, 16, 24, 32, 40, 48, 56] },
  y: { label: 'Price ($)', max: 16, ticks: [0, 4, 8, 12, 16], prefix: '$' },
};

const BOOKS_MARKET: Graph = {
  type: 'plot',
  title: 'Market for second-hand textbooks (sketch)',
  ...BOOKS_AXES,
  elements: [
    { kind: 'line', points: [[0, 14], [56, 0]], color: 'blue', label: 'Demand (WTP)', labelSide: 'above-right', labelAt: 0.62 },
    { kind: 'line', points: [[0, 2], [48, 14]], color: 'orange', label: 'Supply (WTA)', labelSide: 'above-left', labelAt: 0.95 },
    { kind: 'line', points: [[16, 10], [32, 10]], color: 'gray', dashed: true, label: 'Excess supply at $10', labelSide: 'above', labelAt: 0.5 },
    { kind: 'point', at: [24, 8], color: 'purple', guides: true },
    { kind: 'text', at: [36, 7.68], text: 'P* = $8, Q* = 24', color: 'purple' },
  ],
  caption: 'Straight lines through the equilibrium in the text ($8, 24 books); the other numbers are only illustrative. Above $8 there is excess supply, below it excess demand.',
};

const BOOKS_AT_10: Graph = {
  type: 'plot',
  title: 'Market for second-hand textbooks (sketch)',
  ...BOOKS_AXES,
  elements: [
    { kind: 'line', points: [[0, 14], [56, 0]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.75 },
    { kind: 'line', points: [[0, 2], [48, 14]], color: 'orange', label: 'Supply', labelSide: 'above-left', labelAt: 0.95 },
    { kind: 'line', points: [[0, 10], [56, 10]], color: 'gray', dashed: true, label: '$10', labelSide: 'above-left' },
  ],
};

const BAKERY: Graph = {
  type: 'plot',
  title: 'A price-taking bakery',
  x: { label: 'Loaves per day', max: 200, ticks: [0, 40, 80, 120, 160, 200] },
  y: { label: '€ per loaf', max: 3, ticks: [0, 1, 1.5, 2, 2.35, 3], prefix: '€' },
  elements: [
    { kind: 'area', points: [[0, 1.5], [120, 1.5], [120, 2.35], [0, 2.35]], color: 'green', label: 'PS €102' },
    { kind: 'line', points: [[0, 2.35], [200, 2.35]], color: 'blue', label: 'Price €2.35', labelSide: 'above', labelAt: 0.3 },
    { kind: 'line', points: [[0, 1.5], [120, 1.5], [120, 2.6], [180, 2.6], [180, 3]], color: 'red', label: 'MC', labelSide: 'left', labelAt: 0.92 },
    { kind: 'point', at: [120, 2.35], label: '120 loaves', labelSide: 'below-right', color: 'blue' },
  ],
  caption: 'The bakery can sell any number of loaves at €2.35. Up to 120 loaves cost €1.50 each, the next 60 €2.60. It bakes 120: each adds €0.85, so producer surplus is €102. Its MC curve is its supply curve.',
};

/** For questions: the producer surplus without its size. */
const BAKERY_QUESTION: Graph = {
  ...BAKERY,
  elements: [
    { kind: 'area', points: [[0, 1.5], [120, 1.5], [120, 2.35], [0, 2.35]], color: 'green', label: 'PS' },
    { kind: 'line', points: [[0, 2.35], [200, 2.35]], color: 'blue', label: 'Price €2.35', labelSide: 'above', labelAt: 0.3 },
    { kind: 'line', points: [[0, 1.5], [120, 1.5], [120, 2.6], [180, 2.6], [180, 3]], color: 'red', label: 'MC', labelSide: 'left', labelAt: 0.92 },
    { kind: 'point', at: [120, 2.35], label: '120 loaves', labelSide: 'below-right', color: 'blue' },
  ],
};

const BREAD_AXES = {
  x: { label: 'Loaves (per day, city)', max: 8000, ticks: [0, 2000, 4000, 6000, 8000] },
  y: { label: '€ per loaf', max: 4.5, ticks: [0, 1, 2, 3, 4], prefix: '€' },
};

const BREAD: Graph = {
  type: 'plot',
  title: 'The bread market in equilibrium (sketch)',
  ...BREAD_AXES,
  elements: [
    { kind: 'area', points: [[0, 4], [0, 2], [5000, 2]], color: 'blue', label: 'CS', labelAt: [1400, 2.6] },
    { kind: 'area', points: [[0, 0.89], [0, 2], [5000, 2]], color: 'orange', label: 'PS', labelAt: [1400, 1.6] },
    { kind: 'line', points: [[0, 4], [8000, 0.8]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.25 },
    { kind: 'line', points: [[0, 0.89], [8000, 2.67]], color: 'orange', label: 'Supply (MC)', labelSide: 'above-left' },
    { kind: 'point', at: [5000, 2], color: 'purple' },
    { kind: 'text', at: [6700, 1.89], text: '€2, 5,000 loaves', color: 'purple' },
  ],
  caption: 'Straight lines through the text\'s numbers: equilibrium at €2 and 5,000 loaves, and an MC of €1.11 for the 1,000th loaf; the slope of demand is illustrative. Total surplus (CS + PS) is as large as it can be.',
};

const BREAD_XY: Graph = {
  ...BREAD,
  elements: [
    { kind: 'area', points: [[0, 4], [0, 2], [5000, 2]], color: 'blue', label: 'X', labelAt: [1400, 2.6] },
    { kind: 'area', points: [[0, 0.89], [0, 2], [5000, 2]], color: 'orange', label: 'Y', labelAt: [1400, 1.6] },
    { kind: 'line', points: [[0, 4], [8000, 0.8]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.25 },
    { kind: 'line', points: [[0, 0.89], [8000, 2.67]], color: 'orange', label: 'Supply', labelSide: 'above-left' },
  ],
  caption: undefined,
};

const HATS: Graph = {
  type: 'plot',
  title: 'Hats become fashionable (sketch)',
  x: { label: 'Hats', max: 72, ticks: [0, 24, 32, 48, 72] },
  y: { label: 'Price ($)', max: 18, ticks: [0, 4, 8, 10, 12, 16], prefix: '$' },
  elements: [
    { kind: 'line', points: [[0, 14], [56, 0]], color: 'blue', dashed: true, label: 'Old demand', labelSide: 'below-left', labelAt: 0.85 },
    { kind: 'line', points: [[0, 18], [72, 0]], color: 'blue', label: 'New demand', labelSide: 'above-right', labelAt: 0.7 },
    { kind: 'line', points: [[0, 2], [64, 18]], color: 'orange', label: 'Supply', labelSide: 'above-left', labelAt: 0.95 },
    { kind: 'arrow', from: [36, 5], to: [48, 6], color: 'gray' },
    { kind: 'point', at: [24, 8], label: '$8', labelSide: 'left', color: 'gray' },
    { kind: 'point', at: [32, 10], label: 'About $10', labelSide: 'right', color: 'purple' },
  ],
  caption: 'Illustrative straight lines. Demand shifts right; the price rises from $8 to about $10 and more hats are sold: a movement along the unchanged supply curve.',
};

/** For the question what moves: the market before hats become fashionable. */
const HATS_BEFORE: Graph = {
  ...HATS,
  title: 'The market for hats (sketch)',
  elements: [
    { kind: 'line', points: [[0, 14], [56, 0]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.8 },
    { kind: 'line', points: [[0, 2], [64, 18]], color: 'orange', label: 'Supply', labelSide: 'above-left', labelAt: 0.95 },
    { kind: 'point', at: [24, 8], label: '$8', labelSide: 'above', color: 'purple' },
  ],
  caption: 'Illustrative straight lines. Demand shifts right: at every price people now want more hats. The price rises from $8 to about $10, a movement along the unchanged supply curve.',
};

const SALT_TAX: Graph = {
  type: 'plot',
  title: 'A tax paid by suppliers (sketch)',
  x: { label: 'Quantity of salt', max: 10 },
  y: { label: 'Price', max: 10 },
  elements: [
    { kind: 'area', points: [[0, 4.44], [4.06, 4.44], [4.06, 5.94], [0, 5.94]], color: 'green', label: 'A' },
    { kind: 'area', points: [[4.06, 5.94], [4.06, 4.44], [5, 5]], color: 'red', label: 'B', labelAt: [4.4, 5.05] },
    { kind: 'line', points: [[0, 10], [10, 0]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.75 },
    { kind: 'line', points: [[0, 2], [10, 8]], color: 'orange', label: 'Supply', labelSide: 'below-right', labelAt: 0.8 },
    { kind: 'line', points: [[0, 3.5], [10, 9.5]], color: 'orange', dashed: true, label: 'Supply + tax', labelSide: 'above-left' },
    { kind: 'point', at: [5, 5], color: 'gray' },
  ],
  caption: 'Illustrative straight lines. The tax shifts supply up by the tax per unit. Consumers pay more, sellers receive less and less is sold. A is the tax revenue, B the deadweight loss.',
};

const RENT_CEILING: Graph = {
  type: 'plot',
  title: 'A rent ceiling of €500',
  x: { label: 'Tenancies (thousands)', min: 6, max: 14, ticks: [6, 8, 9.8, 12, 14] },
  y: { label: 'Monthly rent', max: 1500, ticks: [0, 500, 830, 1100, 1500], prefix: '€' },
  elements: [
    { kind: 'line', points: [[6, 1400], [14, 200]], color: 'blue', label: 'Demand (after the rise)', labelSide: 'above-right', labelAt: 0.15 },
    { kind: 'line', points: [[6, 133], [11, 1050]], color: 'orange', label: 'Supply', labelSide: 'right' },
    { kind: 'line', points: [[6, 500], [14, 500]], color: 'red', dashed: true, label: 'Ceiling €500', labelSide: 'above-left' },
    { kind: 'point', at: [8, 500], label: '8,000 let', labelSide: 'below-right', color: 'orange' },
    { kind: 'point', at: [12, 500], label: '12,000 wanted', labelSide: 'below-left', color: 'blue' },
    { kind: 'point', at: [9.8, 830], label: 'Clearing: €830', labelSide: 'right', color: 'purple' },
    { kind: 'point', at: [8, 1100], label: 'WTP €1,100', labelSide: 'above-right', color: 'blue' },
  ],
  caption: 'Lines drawn straight through the text\'s numbers. At the ceiling, landlords let 8,000 tenancies but 12,000 people want one: excess demand. Trade happens on the short side of the market.',
};

/** For questions: without saying which quantity is let and which is wanted. */
const RENT_QUESTION: Graph = {
  ...RENT_CEILING,
  elements: [
    { kind: 'line', points: [[6, 1400], [14, 200]], color: 'blue', label: 'Demand (after the rise)', labelSide: 'above-right', labelAt: 0.15 },
    { kind: 'line', points: [[6, 133], [11, 1050]], color: 'orange', label: 'Supply', labelSide: 'right' },
    { kind: 'line', points: [[6, 500], [14, 500]], color: 'red', dashed: true, label: 'Ceiling €500', labelSide: 'above-left' },
    { kind: 'point', at: [8, 500], label: '8,000', labelSide: 'below-right', color: 'orange' },
    { kind: 'point', at: [12, 500], label: '12,000', labelSide: 'below-left', color: 'blue' },
  ],
};

export const w5: WeekContent = {
  topic: {
    id: 'w5-supply-demand',
    week: 4,
    title: 'Supply and demand',
    summary:
      'Markets with many buyers and sellers of identical goods: demand and supply curves, the market-clearing price, competitive equilibrium and price-taking, firms\' supply curves, gains from trade, supply and demand shocks, short-run and long-run equilibria, cartels, taxes and price controls.',
    keyPoints: [
      'Demand comes from buyers\' willingness to pay (WTP), supply from sellers\' willingness to accept (reservation prices). The market-clearing price equalises quantity demanded and supplied.',
      'Above the market-clearing price there is excess supply, below it excess demand; only at the equilibrium price is there no tendency to change.',
      'With many buyers and sellers of identical goods, everyone is a price-taker in equilibrium: a competitive equilibrium, which is also a Nash equilibrium.',
      'A price-taking firm produces where price = marginal cost, so its marginal cost curve is its supply curve; the market supply curve is the marginal cost curve of the whole market.',
      'Competitive equilibrium maximises total surplus (no deadweight loss) and is Pareto efficient, but only with price-taking, no external effects and complete contracts. Efficiency says nothing about fairness.',
      'A shift in demand or supply (an exogenous shock) changes the equilibrium; rent-seeking by buyers and sellers moves the market to the new equilibrium. In the long run, entry and investment remove economic profits.',
      'Cartels can sustain high prices when there are few firms; extra competitors can turn the game into a prisoners\' dilemma that destroys the cartel.',
      'Taxes and price controls create deadweight losses but may serve other aims: raising revenue, reducing harmful consumption or fairness.',
    ],
    sections: [
      {
        heading: 'Prices as messages',
        paragraphs: [
          'When the US Navy blockaded the Confederate ports in 1861, exports of raw cotton to the English mills almost stopped. The sudden fall in supply created excess demand, and cotton prices rose to about six times their pre-war level. Mill owners turned to Indian cotton, Indian (and Brazilian and Egyptian) farmers switched to cotton, and new machinery was developed to process it, setting off an investment boom.',
          'Nobody ordered these responses: millions of strangers reacted to a change in prices. Prices act as messages about scarcity ("find other sources"), and in some conditions they measure scarcity accurately, so self-interested responses also save society\'s resources. In planned economies or inside large firms, such messages are sent deliberately by planners and managers; in markets they emerge from anonymous interaction.',
        ],
      },
      {
        heading: 'Demand, supply and the market-clearing price',
        paragraphs: [
          'Take a market for second-hand copies of a textbook. Buyers differ in their willingness to pay (WTP); lining them up from highest to lowest WTP gives a downward-sloping demand curve. Sellers differ in their willingness to accept (WTA), or reservation price: the lowest price at which they would sell. Lining them up from lowest to highest gives an upward-sloping supply curve: at a higher price, more students are willing to sell.',
          'The market-clearing price is where the curves cross: here P* = $8 and Q* = 24. Exactly 24 buyers will pay $8 or more and 24 sellers will accept $8 or less. Above $8 there would be excess supply (sellers without buyers would cut prices); below $8 excess demand (buyers would offer more, sellers would ask more). Only at $8 is there no tendency to change: it is the equilibrium price.',
        ],
        graphs: [
          BOOKS_MARKET,
        ],
      },
      {
        heading: 'Competitive equilibrium and price-taking',
        paragraphs: [
          'With many buyers and sellers of identical goods, each trades only a small share of the market, and anyone unhappy with a deal can find another trading partner. So no one can benefit from trading at a different price: everyone is a price-taker. A market in this state is in competitive equilibrium. It is a Nash equilibrium: given that everyone else trades at the equilibrium price, no one can do better by doing something else. Competition removes bargaining power on both sides of the market.',
          'This contrasts with Unit 7: the seller of a differentiated product is a price-setter, although its buyers are price-takers. Experiments support the model for identical goods with well-informed traders: in a classic market experiment with 11 buyers and 11 sellers, trading started below the predicted price of $2 but converged to about $2 and the predicted six trades within a few rounds, as participants learned.',
        ],
      },
      {
        heading: 'Firms in competitive equilibrium',
        paragraphs: [
          'A small bakery selling baguettes identical to those of its neighbours cannot charge more than the going price of €2.35 (no one would buy), but can sell as many as it likes at that price: its demand curve is a horizontal line at the market price. It can bake up to 120 loaves at a marginal cost of €1.50, and 60 more overnight at €2.60. Each loaf up to 120 adds €0.85 to profit; beyond 120 each loses €0.25. So it produces 120 loaves, with a producer surplus of 0.85 × 120 = €102; its profit is that minus its fixed costs.',
          'If the price fell below €1.50 it would stop baking; between €1.50 and €2.60 it would bake 120; above €2.60, 180. So a price-taking firm produces where price equals marginal cost, and its marginal cost curve is its supply curve. Adding up what all bakeries supply at each price gives the market supply curve, which is the marginal cost curve for all bread produced in the city. In the example, demand and market supply cross at €2 and 5,000 loaves: there, the WTP of the last buyer and the MC of the last loaf both equal the price.',
        ],
        graphs: [
          BAKERY,
        ],
      },
      {
        heading: 'Gains from trade, efficiency and distribution',
        paragraphs: [
          'At the bread equilibrium, a buyer with a WTP of €3.25 gets a surplus of €1.25; the producer of the 1,000th loaf, with an MC of €1.11, gets €0.89. Consumer plus producer surplus is the total surplus. For every loaf up to 5,000 some buyer values it above its marginal cost; producing more would add loaves that cost more than anyone will pay. So the competitive equilibrium exhausts all gains from trade: total surplus is maximised and there is no deadweight loss, unlike the differentiated-goods firm of Unit 7, which prices above MC.',
          'This makes the allocation Pareto efficient, but only if there are many buyers and sellers of identical goods, all are price-takers, trade has no external effects (such as pollution), and contracts are complete. In reality most goods are somewhat differentiated, price-taking is hard to observe, many goods have external effects such as carbon emissions, and contracts are often incomplete (a used car buyer cannot be sure it is reliable). Efficiency also says nothing about fairness. How the surplus is divided depends on the relative elasticities of demand and supply: the less elastic side gets the larger share.',
        ],
        graphs: [
          BREAD,
        ],
      },
      {
        heading: 'Shifts in supply and demand',
        paragraphs: [
          'When hats become more fashionable, demand rises at every price: the demand curve shifts right. At the old price of $8 there is excess demand, so sellers raise prices and produce more, until a new equilibrium at about $10 with more hats sold. The supply curve has not shifted: quantity supplied rises along it, at higher marginal cost. The steeper (less elastic) the supply curve, the more the price rises and the less the quantity.',
          'A new baking technique lowers marginal costs, shifting the supply curve down (or, equivalently, to the right). At the old price there is excess supply, so the price falls and more bread is sold, a movement along the unchanged demand curve. Such shifts are called exogenous shocks: the model takes them as given and shows their consequences, not their causes. Rising world demand for quinoa, for example, trebled its price and nearly doubled production in ten years.',
          'How does the market adjust? When there is excess demand, a seller with empty shelves realises she can charge more and becomes a price-maker, earning a disequilibrium rent. Buyers can do the same when there is excess supply. This rent-seeking moves prices until the market clears again, after which everyone is a price-taker until the next shock.',
        ],
        graphs: [
          HATS,
        ],
      },
      {
        heading: 'Short run and long run',
        paragraphs: [
          'Short run and long run are not periods of time: in the short run some things (such as the number of firms and their capacity) are held fixed; in the long run they can change. A bakery selling 120 loaves at €2 with an average cost of €1.75 (including the opportunity cost of capital) earns an economic profit of €0.25 per loaf. It invests to raise capacity to 200 loaves, which lowers its average cost to €1.71.',
          'If other bakeries also expand and new ones enter, market supply shifts right and the price falls, say to €1.74: the bakery now earns just €0.03 per loaf, but would have made a loss had it not expanded. In long-run equilibrium, competition removes both the less efficient firms and the rents: the remaining firms make normal profits (zero economic profit). Because capacity can adjust, supply is more elastic in the long run than in the short run.',
        ],
      },
      {
        heading: 'Oil, cartels and competition',
        paragraphs: [
          'In the short run, both supply and demand for oil are inelastic: extraction capacity and the machines and vehicles that use oil take time to change. In the 1970s the OPEC countries acted as a cartel, a group of firms (here governments) colluding to raise joint profits: by restricting their supply they shifted the world supply curve left and raised the price sharply. High prices later encouraged substitutes (shale oil, renewables, electric vehicles), weakening the cartel.',
          'A game shows how competition can break a cartel. Two firms sell an identical good costing $1. If both charge $4 they share 60 sales (profit $90 each); if both charge $2 they share 72 sales ($36 each); a firm that undercuts alone sells all 72 ($72). Since $72 < $90, neither gains from undercutting: this is a coordination game, and the cartel can be sustained. With a third firm, cartel profit falls to $60 each, below the $72 from undercutting: the game becomes a prisoners\' dilemma with low prices as the dominant strategy, and the cartel collapses, to the benefit of consumers. Lowering barriers to entry can therefore help competition.',
        ],
      },
      {
        heading: 'Is this a good model?',
        paragraphs: [
          'In competitive equilibrium, all trades happen at the same price (the Law of One Price), the market clears and everyone is a price-taker. The conditions are: many buyers and sellers acting independently, identical goods, everyone aware of the prices others trade at, and everyone seeking the best price. A market meeting them is called perfectly competitive. These are idealised conditions that rarely hold: even online, the same board game sold at prices ranging from about £21 to £37.',
          'Still, competitive equilibrium is a useful benchmark, because it gives the maximum total surplus, and the model works as an approximation where goods are close to identical and traders have little power over the price: agricultural products like wheat, coffee or quinoa, or everyday goods sold by many small shops. Evidence also shows its limits: at a large New York fish market, Asian buyers paid about 7% less than white buyers for similar fish, which the competitive model cannot explain.',
          'Information matters. In Kerala, India, fishermen used to sell where they happened to land, so some markets had excess supply (catches thrown away) while nearby ones had unmet demand. Once fishermen had mobile phones and could call ahead, price differences between markets fell to a quarter of their earlier level, no catches were dumped, fishermen\'s profits rose by 8% and consumer prices fell by 4%.',
        ],
      },
      {
        heading: 'Taxes',
        paragraphs: [
          'Taxes on goods raise revenue or discourage consumption (tobacco, carbon). Suppose a 30% sales tax on salt is paid by suppliers: their effective marginal cost rises, so the supply curve shifts up. In the new equilibrium, less salt is sold, consumers pay more (but less than 30% more than before) and suppliers receive less. Tax incidence (who bears the tax) falls on both sides, whoever formally pays it.',
          'Consumer and producer surplus both fall; part of the loss becomes tax revenue, but the rest is a deadweight loss: ½ × (fall in quantity) × (tax per unit). To raise a lot of revenue with little deadweight loss, a government should tax goods with inelastic demand, but then consumers bear most of the burden (historic salt taxes provoked fierce resistance). If the aim is to cut consumption of something harmful, a tax works better when demand is elastic.',
        ],
        graphs: [
          SALT_TAX,
        ],
      },
      {
        heading: 'Price controls',
        paragraphs: [
          'Governments may set prices for reasons such as fairness. A city rental market is in equilibrium with 8,000 tenancies at €500. Demand rises; because the supply of rental housing is inelastic in the short run, the market-clearing rent would jump to €830. The city imposes a rent ceiling of €500. Landlords still supply 8,000 tenancies, but 12,000 people want one: excess demand.',
          'When a controlled price does not clear the market, trade happens on the short side of the market (here the suppliers): the quantity traded is the smaller of supply and demand. Tenancies do not necessarily go to those with the highest WTP: 8,000 people would pay €1,100 or more. Scarcity creates a potential economic rent (a tenant subletting at €1,100 would gain €600), although this is usually illegal. Rent control puts fairness and affordability for existing tenants ahead of Pareto efficiency; in the long run, encouraging housebuilding shifts supply out.',
        ],
        graphs: [
          RENT_CEILING,
        ],
      },
    ],
    keyTerms: [
      { term: 'Willingness to accept (WTA)', definition: 'The lowest price a seller would accept for a unit: their reservation price.' },
      { term: 'Supply curve', definition: 'The quantity sellers supply at each price; for firms it is the marginal cost curve.' },
      { term: 'Market-clearing (equilibrium) price', definition: 'The price at which quantity demanded equals quantity supplied.' },
      { term: 'Excess demand / excess supply', definition: 'Quantity demanded exceeds quantity supplied at the current price / the reverse.' },
      { term: 'Equilibrium', definition: 'A self-perpetuating outcome that changes only if something outside the model changes.' },
      { term: 'Price-taker', definition: 'Someone who cannot benefit from trading at any price other than the market price.' },
      { term: 'Competitive equilibrium', definition: 'Supply equals demand and all buyers and sellers are price-takers.' },
      { term: 'Gains from trade', definition: 'What each party gains from a transaction compared with not trading.' },
      { term: 'External effect (externality)', definition: 'A cost or benefit of an action for others that the person acting does not take into account.' },
      { term: 'Complete contract', definition: 'A contract covering everything the parties care about, enforceable at almost no cost.' },
      { term: 'Exogenous shock', definition: 'A change in something the model takes as given, such as a shift in demand or supply.' },
      { term: 'Disequilibrium rent', definition: 'Economic rent earned while a market is out of equilibrium.' },
      { term: 'Short run / long run', definition: 'Some variables (e.g. capacity, number of firms) held fixed / allowed to adjust.' },
      { term: 'Costs of entry', definition: 'Start-up costs of entering a market, such as premises, equipment and patents.' },
      { term: 'Normal profits', definition: 'The return equal to the opportunity cost of capital: zero economic profit.' },
      { term: 'Cartel', definition: 'A group of firms colluding on output or prices to raise their joint profits.' },
      { term: 'Barriers to entry', definition: 'Anything that makes it hard for new firms to enter a market.' },
      { term: 'Law of One Price', definition: 'In equilibrium, identical goods trade at the same price.' },
      { term: 'Perfect competition', definition: 'Many buyers and sellers of identical goods, in equilibrium, all acting as price-takers.' },
      { term: 'Tax incidence', definition: 'The effect of a tax on the surplus of buyers, sellers or both.' },
      { term: 'Rent ceiling', definition: 'The maximum legal rent a landlord may charge.' },
      { term: 'Short side of the market', definition: 'The side (buyers or sellers) wanting to trade the smaller quantity at a controlled price.' },
    ],
    readings: ['The CORE Econ Team (2023). The Economy 2.0: Microeconomics, Unit 8: Supply and demand: Markets with many buyers and sellers.'],
  },

  basics: {
    id: 'w5-basics',
    title: 'Supply and demand',
    description: 'Week 4 · Equilibrium, price-taking, shocks and policy',
    lessons: [
      {
        id: 'w5-b1',
        title: 'Supply, demand and equilibrium',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5b1-01',
            type: 'choice',
            prompt: 'What is a seller\'s reservation price?',
            options: [
              'The lowest price at which they are willing to sell',
              'The highest price any buyer has offered them',
              'The price at which the whole market clears',
              'The price they paid when they bought the good',
            ],
            answer: 0,
          },
          {
            id: 'w5b1-02',
            type: 'choice',
            prompt: 'Supply and demand for second-hand textbooks cross at $8 and 24 books. What happens if sellers ask $10?',
            options: [
              'Excess supply: some sellers cannot find buyers',
              'Excess demand: some buyers cannot find sellers',
              'The market clears with more books sold',
              'Nothing changes: $10 is also an equilibrium',
            ],
            answer: 0,
          },
          {
            id: 'w5b1-03',
            type: 'truefalse',
            statement: 'At a price below the market-clearing price there is excess demand.',
            answer: true,
          },
          {
            id: 'w5b1-04',
            type: 'fill',
            text: 'The price at which the quantity demanded equals the quantity supplied is the ___ price.',
            options: ['market-clearing', 'reservation', 'marginal', 'reference'],
            answer: 'market-clearing',
          },
          {
            id: 'w5b1-05',
            type: 'choice',
            prompt: 'Why does the supply curve for second-hand books slope upward?',
            options: [
              'At higher prices, more sellers have a WTA below the price',
              'Sellers buy more books themselves when prices are high',
              'Books become more costly to make as they get older',
              'Buyers are willing to pay more for each extra book',
            ],
            answer: 0,
          },
          {
            id: 'w5b1-06',
            type: 'choice',
            prompt: 'What makes a buyer or seller a price-taker?',
            options: [
              'They cannot benefit from trading at any other price',
              'They are legally required to accept the posted price',
              'They are the only seller of a differentiated good',
              'They set the price that maximises the total surplus',
            ],
            answer: 0,
          },
          {
            id: 'w5b1-07',
            type: 'truefalse',
            statement: 'A competitive equilibrium is also a Nash equilibrium.',
            answer: true,
            explanation: 'Given that everyone else trades at the equilibrium price, no one can do better by trading at another price.',
          },
          {
            id: 'w5b1-08',
            type: 'match',
            prompt: 'Match the term to its meaning',
            pairs: [
              ['Willingness to pay', 'Highest price a buyer would pay'],
              ['Willingness to accept', 'Lowest price a seller would accept'],
              ['Excess demand', 'More is demanded than supplied'],
              ['Excess supply', 'More is supplied than demanded'],
            ],
          },
        ],
      },
      {
        id: 'w5-b2',
        title: 'Firms as price-takers',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5b2-01',
            type: 'choice',
            prompt: 'A bakery can sell any number of loaves at €2.35. It can bake up to 120 at a marginal cost of €1.50 and 60 more at €2.60. How many does it bake?',
            options: ['120', '180', '60', '0'],
            answer: 0,
            explanation: 'Each loaf up to 120 adds €0.85 to profit; each loaf beyond 120 loses €0.25.',
          },
          {
            id: 'w5b2-02',
            type: 'choice',
            context: 'A bakery can sell any number of loaves at €2.35. It can bake up to 120 loaves at a marginal cost of €1.50 each and 60 more at €2.60 each. It bakes 120.',
            graph: BAKERY_QUESTION,
            prompt: 'What is its producer surplus at that quantity?',
            options: ['€102', '€85', '€282', '€153'],
            answer: 0,
            explanation: '(2.35 − 1.50) × 120 = €102. Profit is this minus fixed costs.',
          },
          {
            id: 'w5b2-03',
            type: 'choice',
            context: 'A bakery can sell any number of loaves at €2.35. It can bake up to 120 loaves at a marginal cost of €1.50 each and 60 more at €2.60 each.',
            graph: BAKERY_QUESTION,
            prompt: 'If the market price rose to €2.80, how many loaves would it bake?',
            options: ['180', '120', '60', '240'],
            answer: 0,
          },
          {
            id: 'w5b2-04',
            type: 'choice',
            context: 'A bakery can sell any number of loaves at €2.35. It can bake up to 120 loaves at a marginal cost of €1.50 each and 60 more at €2.60 each.',
            graph: BAKERY_QUESTION,
            prompt: 'Below which price would the bakery stop baking altogether?',
            options: ['€1.50', '€2.35', '€2.60', '€1.00'],
            answer: 0,
          },
          {
            id: 'w5b2-05',
            type: 'truefalse',
            statement: 'For a price-taking firm, the market demand curve determines how many units it can sell at each price.',
            answer: false,
            explanation: 'What matters is the price its competitors charge: its own demand curve is horizontal at the market price.',
          },
          {
            id: 'w5b2-06',
            type: 'choice',
            prompt: 'What is a price-taking firm\'s supply curve?',
            options: ['Its marginal cost curve', 'Its average cost curve', 'The market demand curve', 'Its total revenue curve'],
            answer: 0,
          },
          {
            id: 'w5b2-07',
            type: 'choice',
            prompt: 'How is the market supply curve built?',
            options: [
              'Adding up all firms\' output at each price',
              'Averaging the prices that all firms charge',
              'Taking the supply of the largest firm only',
              'Subtracting demand from total production',
            ],
            answer: 0,
          },
          {
            id: 'w5b2-08',
            type: 'fill',
            text: 'In competitive equilibrium, each firm produces where the price equals its ___.',
            options: ['marginal cost', 'average cost', 'fixed cost', 'total cost'],
            answer: 'marginal cost',
          },
        ],
      },
      {
        id: 'w5-b3',
        title: 'Gains from trade and shocks',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5b3-01',
            type: 'choice',
            prompt: 'Bread sells for €2. What surplus does a buyer with a WTP of €3.25 get?',
            options: ['€1.25', '€3.25', '€2.00', '€5.25'],
            answer: 0,
          },
          {
            id: 'w5b3-02',
            type: 'choice',
            prompt: 'The 1,000th loaf costs €1.11 to make and sells for €2. What is the producer surplus on it?',
            options: ['€0.89', '€1.11', '€2.00', '€3.11'],
            answer: 0,
          },
          {
            id: 'w5b3-03',
            type: 'truefalse',
            statement: 'A competitive equilibrium allocation maximises the total surplus in the market.',
            answer: true,
            explanation: 'Every unit with WTP above MC is traded, and no unit with MC above WTP is produced.',
          },
          {
            id: 'w5b3-04',
            type: 'multi',
            prompt: 'Which conditions are needed for a competitive equilibrium to be Pareto efficient?',
            options: [
              'Many buyers and sellers of identical goods',
              'All participants act as price-takers',
              'Trade has no external effects',
              'Contracts between buyers and sellers are complete',
              'The gains from trade are shared fairly',
              'The government sets the price',
            ],
            answers: [0, 1, 2, 3],
          },
          {
            id: 'w5b3-05',
            type: 'choice',
            prompt: 'Hats become more fashionable. What happens in the hat market?',
            options: [
              'Demand shifts right; price and quantity rise',
              'Supply shifts right; price falls, quantity rises',
              'Demand shifts right; price rises, quantity falls',
              'Supply shifts left; price and quantity both fall',
            ],
            answer: 0,
          },
          {
            id: 'w5b3-06',
            type: 'choice',
            prompt: 'Bakeries find a faster way to make bread. What happens in the bread market?',
            options: [
              'Supply shifts right; price falls, quantity rises',
              'Demand shifts right; price and quantity rise',
              'Supply shifts left; price rises, quantity falls',
              'Demand shifts left; price and quantity both fall',
            ],
            answer: 0,
          },
          {
            id: 'w5b3-07',
            type: 'truefalse',
            statement: 'When demand for hats rises, the supply curve shifts to the right because sellers produce more.',
            answer: false,
            explanation: 'Quantity supplied rises along the unchanged supply curve. The curve shifts only if marginal costs or capacity change.',
          },
          {
            id: 'w5b3-08',
            type: 'match',
            prompt: 'Match the term to its meaning',
            pairs: [
              ['Exogenous shock', 'A change in something the model takes as given'],
              ['Disequilibrium rent', 'Rent earned while the market does not clear'],
              ['Law of One Price', 'Identical goods trade at the same price'],
            ],
          },
        ],
      },
      {
        id: 'w5-b4',
        title: 'Taxes, price controls and real markets',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5b4-01',
            type: 'choice',
            prompt: 'A tax on salt is paid by the suppliers. Who bears its burden?',
            options: [
              'Partly consumers and partly producers',
              'Only the producers who pay the tax',
              'Only consumers, through higher prices',
              'Neither: the government bears the cost',
            ],
            answer: 0,
          },
          {
            id: 'w5b4-02',
            type: 'truefalse',
            statement: 'After a 30% tax on suppliers, the price consumers pay rises by the full 30%.',
            answer: false,
            explanation: 'Consumers buy less, so less is produced at lower marginal cost. The consumer price is 30% above what suppliers receive, not 30% above the old price.',
          },
          {
            id: 'w5b4-03',
            type: 'choice',
            prompt: 'To raise a lot of revenue with a small deadweight loss, which good should a government tax?',
            options: [
              'A good with inelastic demand',
              'A good with elastic demand',
              'A good with many substitutes',
              'A good that few people buy',
            ],
            answer: 0,
          },
          {
            id: 'w5b4-04',
            type: 'choice',
            prompt: 'A government taxes cigarettes to cut smoking. When does the tax work best?',
            options: ['When demand is elastic', 'When demand is inelastic', 'When supply is fixed', 'When the tax is very small'],
            answer: 0,
          },
          {
            id: 'w5b4-05',
            type: 'choice',
            prompt: 'A rent ceiling is set below the market-clearing rent. What follows?',
            options: [
              'Excess demand, with landlords on the short side',
              'Excess supply, with tenants on the short side',
              'The market clears at a lower number of flats',
              'Landlords build more flats straight away',
            ],
            answer: 0,
          },
          {
            id: 'w5b4-06',
            type: 'fill',
            text: 'When a controlled price does not clear the market, the quantity traded is set by the ___ side of the market.',
            options: ['short', 'long', 'upper', 'outer'],
            answer: 'short',
          },
          {
            id: 'w5b4-07',
            type: 'multi',
            prompt: 'Which are conditions for a market to be perfectly competitive?',
            options: [
              'Many buyers and sellers acting independently',
              'Identical (homogeneous) goods',
              'Everyone knows the prices others trade at',
              'Everyone seeks the best price available',
              'A single firm sets the market price',
              'Firms sell differentiated products',
            ],
            answers: [0, 1, 2, 3],
          },
          {
            id: 'w5b4-08',
            type: 'choice',
            prompt: 'What happened after fishermen in Kerala started using mobile phones?',
            options: [
              'Price gaps between markets shrank and less fish was wasted',
              'Fish dealers gained more bargaining power over prices',
              'Consumer prices rose as the fishermen earned more',
              'Fishermen stopped selling at the beach markets',
            ],
            answer: 0,
            explanation: 'Price differences fell to a quarter, no catches were dumped, profits rose 8% and consumer prices fell 4%.',
          },
        ],
      },
      {
        id: 'w5-b5',
        title: 'Graphs: markets in action',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5b5-01',
            type: 'choice',
            graph: BOOKS_AT_10,
            prompt: 'What happens if the price is $10?',
            options: ['Excess supply: more sellers than buyers', 'Excess demand: more buyers than sellers', 'The market clears at $10', 'Sellers raise their prices further'],
            answer: 0,
            explanation: 'At $10 more students want to sell than to buy, so sellers without buyers cut their prices towards $8.',
          },
          {
            id: 'w5b5-02',
            type: 'choice',
            graph: BAKERY_QUESTION,
            prompt: 'Which line in the graph is the bakery\'s supply curve?',
            options: ['Its marginal cost curve', 'The horizontal price line', 'The market demand curve', 'The edge of the green area'],
            answer: 0,
            explanation: 'A price-taker produces where price equals marginal cost, so at each price its MC curve shows how much it supplies.',
          },
          {
            id: 'w5b5-03',
            type: 'truefalse',
            graph: BAKERY_QUESTION,
            statement: 'If the price rose to €2.80, the bakery would bake 180 loaves.',
            answer: true,
            explanation: 'At €2.80 the extra 60 loaves (MC €2.60) also add to profit.',
          },
          {
            id: 'w5b5-04',
            type: 'choice',
            graph: HATS_BEFORE,
            prompt: 'Hats become more fashionable. What moves in the graph?',
            options: ['Demand shifts; we move along supply', 'Supply shifts; we move along demand', 'Both curves shift by the same amount', 'Neither curve moves, only the price'],
            answer: 0,
          },
          {
            id: 'w5b5-05',
            type: 'choice',
            graph: SALT_TAX,
            prompt: 'Which area is the deadweight loss of the tax?',
            options: ['B', 'A', 'A and B', 'Neither'],
            answer: 0,
            explanation: 'A is the tax revenue, which goes to the government. B is surplus that nobody gets because less salt is traded.',
          },
          {
            id: 'w5b5-06',
            type: 'choice',
            graph: RENT_QUESTION,
            prompt: 'At the ceiling of €500, who decides how many tenancies are let?',
            options: ['Landlords: trade is on the short side', 'Tenants: 12,000 tenancies are let', 'The city, which also fixes the quantity', 'Nobody: the market clears at €500'],
            answer: 0,
          },
          {
            id: 'w5b5-07',
            type: 'choice',
            graph: BREAD_XY,
            prompt: 'Which area is consumer surplus?',
            options: ['X', 'Y', 'X and Y', 'Neither'],
            answer: 0,
            explanation: 'Consumer surplus lies between the demand curve (what buyers would pay) and the price they actually pay.',
          },
        ],
      },
    ],
  },

  advanced: {
    id: 'w5-advanced',
    title: 'Supply and demand: analysis',
    description: 'Week 4 · Adjustment, competition and policy',
    lessons: [
      {
        id: 'w5-a1',
        title: 'Shocks and adjustment',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5a1-01',
            type: 'choice',
            prompt: 'Demand for hats rises. Compared with a flat supply curve, a steep (inelastic) supply curve means:',
            options: [
              'The price rises more and quantity rises less',
              'The price rises less and quantity rises more',
              'Both price and quantity rise by more',
              'The price falls while quantity rises a lot',
            ],
            answer: 0,
          },
          {
            id: 'w5a1-02',
            type: 'choice',
            prompt: 'How does the hat market move from the old equilibrium to the new one?',
            options: [
              'Sellers facing queues raise prices, earning rents',
              'The government announces the new equilibrium price',
              'Buyers stop buying until sellers cut their prices',
              'Prices stay fixed and only the quantities adjust',
            ],
            answer: 0,
          },
          {
            id: 'w5a1-03',
            type: 'choice',
            prompt: 'Bakeries earn an economic profit of €0.25 per loaf at a price of €2. Why is the price likely to fall in the long run?',
            options: [
              'Rents attract investment and entry, raising supply',
              'Consumers will grow tired of buying so much bread',
              'Bakeries will raise their prices to earn more rent',
              'Marginal costs will rise as the bakeries get older',
            ],
            answer: 0,
          },
          {
            id: 'w5a1-04',
            type: 'choice',
            prompt: 'In a long-run competitive equilibrium, the remaining firms earn:',
            options: [
              'Normal profits (zero economic profit)',
              'Large economic rents from market power',
              'Losses that are covered by fixed costs',
              'Profits equal to their fixed costs',
            ],
            answer: 0,
          },
          {
            id: 'w5a1-05',
            type: 'truefalse',
            statement: 'Supply is usually more elastic in the long run than in the short run.',
            answer: true,
            explanation: 'In the long run firms can change capacity and enter or leave the market.',
          },
          {
            id: 'w5a1-06',
            type: 'order',
            prompt: 'Put the effects of the 1861 blockade of US cotton exports in order',
            items: [
              'US cotton exports to England almost stop',
              'Excess demand drives cotton prices up',
              'Mills turn to cotton from India',
              'New machinery is built to process Indian cotton',
            ],
          },
          {
            id: 'w5a1-07',
            type: 'choice',
            prompt: 'OPEC had market power in the 1970s. Why can the supply and demand model still explain the oil price?',
            options: [
              'The price was set where demand met the restricted supply',
              'OPEC members acted independently as price-takers',
              'Demand for oil was perfectly elastic at the time',
              'There were no substitutes for oil, even in the long run',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w5-a2',
        title: 'Cartels, evidence and policy',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5a2-01',
            type: 'choice',
            prompt: 'Two firms sell an identical good costing $1. If both charge $4, each sells 30; if both charge $2, each sells 36. What does each earn if both charge $4?',
            options: ['$90', '$120', '$72', '$36'],
            answer: 0,
            explanation: '($4 − $1) × 30 = $90.',
          },
          {
            id: 'w5a2-02',
            type: 'choice',
            context: 'Two firms sell an identical good that costs $1 to make. If both charge $4, each sells 30 and earns $90; if both charge $2, each sells 36.',
            prompt: 'A firm that charges $2 while the other charges $4 sells all 72 units. Should a member leave this two-firm cartel?',
            options: [
              'No: it would earn $72, less than $90',
              'Yes: it would earn $72, more than $36',
              'Yes: it would earn $144 by selling more',
              'No: it would sell nothing at all',
            ],
            answer: 0,
          },
          {
            id: 'w5a2-03',
            type: 'choice',
            context: 'The good costs $1 to make. A firm that charges $2 while the others charge $4 sells all 72 units.',
            prompt: 'With three firms, cartel members earn $60 each (20 units at $3 profit). Why does the cartel collapse?',
            options: [
              'Undercutting earns $72, more than $60',
              'Undercutting earns $24, less than $60',
              'The third firm refuses to charge $4',
              'Consumers stop buying at high prices',
            ],
            answer: 0,
          },
          {
            id: 'w5a2-04',
            type: 'choice',
            context: 'In the cartel model, two firms can keep up a high price, but with three firms undercutting pays more than sticking to the cartel price, and the cartel collapses.',
            prompt: 'What policy does this model suggest against cartels?',
            options: ['Reducing barriers to entry', 'Raising barriers to entry', 'Taxing low-price firms', 'Setting a minimum price'],
            answer: 0,
          },
          {
            id: 'w5a2-05',
            type: 'choice',
            prompt: 'At a large fish market, Asian buyers paid about 7% less than white buyers for similar fish. What does this suggest?',
            options: [
              'Prices were not set as the competitive model predicts',
              'The market was in perfect competitive equilibrium',
              'Asian buyers chose fish of lower quality',
              'Dealers acted as price-takers in every sale',
            ],
            answer: 0,
          },
          {
            id: 'w5a2-06',
            type: 'choice',
            prompt: 'A tax raises the consumer price from €10 to €11 and cuts the price sellers receive to €9; quantity falls from 1,000 to 800. Treating the curves as straight lines, what is the deadweight loss?',
            options: ['€200', '€400', '€1,600', '€100'],
            answer: 0,
            explanation: '½ × (1,000 − 800) × (11 − 9) = €200. Tax revenue is 800 × €2 = €1,600.',
          },
          {
            id: 'w5a2-07',
            type: 'multi',
            prompt: 'A city sets a rent ceiling below the market-clearing rent. Which problems can follow?',
            options: [
              'Tenancies may not go to those with the highest WTP',
              'Excess demand: some people cannot find a home',
              'Opportunities for illegal subletting at higher rents',
              'Landlords earn more than at the market-clearing rent',
              'Rents rise above the market-clearing level',
            ],
            answers: [0, 1, 2],
          },
        ],
      },
      {
        id: 'w5-a3',
        title: 'Think it through',
        topicId: 'w5-supply-demand',
        exercises: [
          {
            id: 'w5a3-01',
            type: 'open',
            prompt: 'Explain why a competitive equilibrium maximises total surplus, and why this does not by itself make it a good outcome.',
            modelAnswer:
              'The demand curve shows buyers\' WTP and the market supply curve shows the marginal cost of each unit. Up to the equilibrium quantity, every unit is valued by some buyer above its marginal cost, so trading it creates surplus; beyond it, units would cost more than anyone will pay. At the equilibrium the WTP of the last buyer equals the MC of the last unit, so all gains from trade are exhausted and there is no deadweight loss. Since all are price-takers, the allocation is Pareto efficient, but only if there are many buyers and sellers of identical goods, no external effects (such as pollution) and complete contracts. Even then, Pareto efficiency says nothing about fairness: the division of the surplus depends on the elasticities of demand and supply, and a sum of money surpluses ignores that a euro means more to a poor person. Real markets rarely meet the conditions, so the result is a benchmark, not a proof that markets are always best.',
            keyPoints: [
              'Demand = WTP, supply = marginal cost',
              'All units with WTP > MC are traded; none with MC > WTP',
              'Pareto efficient under conditions (price-taking, no externalities, complete contracts)',
              'Efficiency is not fairness; distribution depends on elasticities',
              'Conditions rarely hold: a benchmark',
            ],
          },
          {
            id: 'w5a3-02',
            type: 'open',
            prompt: 'Demand for rental housing in a city rises sharply. Compare letting rents rise with imposing a rent ceiling at the old rent.',
            modelAnswer:
              'With inelastic short-run supply, a rise in demand pushes the market-clearing rent up a lot (from €500 to €830 in the example) with little increase in the number of tenancies. Letting the market clear allocates tenancies to those with the highest WTP and signals that more housing is needed, encouraging investment, but it may price out lower-income tenants and essential workers, and landlords gain a large rent. A rent ceiling at €500 keeps housing affordable for those who have a tenancy, putting fairness ahead of efficiency, but creates excess demand (12,000 people for 8,000 tenancies). Trade happens on the short side, tenancies are not allocated by WTP (luck, queues or connections decide), and there are rents to be had from illegal subletting. Over the long run, the lasting solution is to increase supply, for example by encouraging housebuilding.',
            keyPoints: [
              'Inelastic short-run supply: large rent rise',
              'Market rent: allocation by WTP, signal for investment, but affordability problems',
              'Ceiling: excess demand, short side, non-price rationing',
              'Rent-seeking (subletting)',
              'Fairness vs efficiency; long-run supply response',
            ],
          },
          {
            id: 'w5a3-03',
            type: 'open',
            prompt: 'Explain how the entry of a third firm can turn a cartel\'s coordination game into a prisoners\' dilemma, and why this matters for policy.',
            modelAnswer:
              'With two firms selling an identical good (cost $1), both charging $4 gives each $90, both charging $2 gives each $36, and a firm undercutting alone sells the whole market for $72. Since $72 is less than $90, high pricing is a best response to high pricing, and low to low: a coordination game with two Nash equilibria, in which the firms can sustain a cartel. With three firms the cartel profit falls to $60 each, while undercutting still yields $72. Now low pricing is better whatever the others do: it is the dominant strategy, as in a prisoners\' dilemma, so the cartel unravels and all firms earn less. Consumers, whose gains are not counted in the firms\' pay-offs, benefit from lower prices. So policy that lowers barriers to entry, or prosecutes collusion, makes cartels harder to sustain.',
            keyPoints: [
              'Two firms: undercutting earns less than the cartel; two equilibria',
              'Three firms: cartel share falls below the undercutting pay-off',
              'Low price becomes dominant: prisoners\' dilemma',
              'Consumers gain',
              'Policy: lower barriers to entry, act against collusion',
            ],
          },
          {
            id: 'w5a3-04',
            type: 'choice',
            prompt: 'Extend the cartel model to four firms ($1 cost; 60 units sold in total at $4, 72 at $2). What does each earn in the cartel, and what does a firm earn by undercutting alone?',
            options: [
              '$45 in the cartel; $72 by undercutting',
              '$60 in the cartel; $72 by undercutting',
              '$45 in the cartel; $18 by undercutting',
              '$90 in the cartel; $72 by undercutting',
            ],
            answer: 0,
            explanation: 'In the cartel each sells 60/4 = 15 units at $3 profit = $45. Undercutting alone sells all 72 units at $1 profit = $72, so the cartel is even less stable.',
          },
          {
            id: 'w5a3-05',
            type: 'multi',
            prompt: 'A tax is imposed on a good with very inelastic demand. Which outcomes are likely?',
            options: [
              'The quantity sold falls only a little',
              'The tax raises a lot of revenue',
              'Consumers bear most of the tax',
              'The deadweight loss is very large',
              'Producers bear most of the tax',
            ],
            answers: [0, 1, 2],
            explanation: 'With inelastic demand quantity barely falls, so the deadweight loss is small and revenue large, but the incidence falls heavily on consumers.',
          },
        ],
      },
    ],
  },
};
