import type { Graph, GraphElement, WeekContent } from '../../types';

// Teaching week 5 - Market successes and failures; the firm and its employees
// Sources: The Economy 2.0: Microeconomics (CORE Econ 2023), Unit 10 and Unit 6 (sections 6.1-6.3
// and 6.6, as set in the syllabus). No lecture slides yet. Calculus extensions are left out.
// The Min's Music demand curve (WTP $15 for the first listener, $0 at 10,000) is derived from the
// book's figures: the 4,000th listener's WTP of $9 and a total benefit of $75,000.

// Graphs used in the study material and the exercises. The pollution graphs draw MPC and MSC as
// straight lines through the model's numbers (MPC $295 and MSC $400 at 38,000 tons; MPC $400 and
// MSC $675 at 80,000 tons); the book's curves are not straight, so they are labelled sketches.

const BANANA_AXES = {
  x: { label: 'Bananas (thousand tons)', max: 100, ticks: [0, 20, 38, 60, 80, 100] },
  y: { label: '$ per ton', max: 900, ticks: [0, 200, 295, 400, 675, 800], prefix: '$' },
};

const BANANA_LINES: GraphElement[] = [
  { kind: 'line', points: [[0, 400], [100, 400]], color: 'blue', label: 'Price $400', labelSide: 'below-right', labelAt: 0.02 },
  { kind: 'line', points: [[20, 250], [100, 450]], color: 'orange', label: 'MPC', labelSide: 'above-left' },
  { kind: 'line', points: [[20, 282.1], [100, 806]], color: 'red', label: 'MSC = MPC + MEC', labelSide: 'above-left' },
];

/** For questions: without what MSC is made of. */
const BANANA_LINES_QUESTION: GraphElement[] = [
  ...BANANA_LINES.slice(0, 2),
  { kind: 'line', points: [[20, 282.1], [100, 806]], color: 'red', label: 'MSC', labelSide: 'above-left' },
];

const POLLUTION: Graph = {
  type: 'plot',
  title: 'Bananas and pollution (sketch)',
  ...BANANA_AXES,
  elements: [
    { kind: 'area', points: [[38, 400], [80, 400], [80, 675]], color: 'red', label: 'DWL', labelAt: [74, 500] },
    ...BANANA_LINES,
    { kind: 'arrow', from: [80, 410], to: [80, 665], color: 'purple', label: 'MEC $275', labelSide: 'right' },
    { kind: 'point', at: [80, 400], color: 'orange' },
    { kind: 'text', at: [82, 300], text: 'Growers: 80,000', color: 'orange' },
    { kind: 'point', at: [38, 400], label: 'Efficient: 38,000', labelSide: 'above-left', color: 'red' },
  ],
  caption:
    'Sketch: straight lines through the model\'s numbers. Growers produce where price = MPC (80,000 tons); the efficient output is where price = MSC (38,000 tons). The triangle is the deadweight loss of producing too much.',
};

const POLLUTION_PQ: Graph = {
  type: 'plot',
  title: 'Bananas and pollution (sketch)',
  ...BANANA_AXES,
  elements: [
    ...BANANA_LINES_QUESTION,
    { kind: 'point', at: [80, 400], label: 'P', labelSide: 'below', color: 'purple' },
    { kind: 'point', at: [38, 400], label: 'Q', labelSide: 'above-left', color: 'purple' },
  ],
};

const PIGOU_TAX: Graph = {
  type: 'plot',
  title: 'A Pigouvian tax of $105 a ton (sketch)',
  ...BANANA_AXES,
  elements: [
    ...BANANA_LINES,
    { kind: 'line', points: [[24, 365], [100, 555]], color: 'orange', dashed: true, label: 'MPC + tax', labelSide: 'above-left' },
    { kind: 'arrow', from: [38, 300], to: [38, 394], color: 'purple' },
    { kind: 'text', at: [39, 215], text: 'Tax $105', color: 'purple' },
    { kind: 'point', at: [38, 400], label: 'Growers: 38,000', labelSide: 'above-left', color: 'purple' },
  ],
  caption:
    'Sketch. The tax equals the marginal external cost at the efficient output ($400 − $295). Growers now face MPC + tax and choose 38,000 tons.',
};

const PIGOU_QUESTION: Graph = {
  ...PIGOU_TAX,
  elements: [
    ...BANANA_LINES_QUESTION,
    { kind: 'line', points: [[24, 365], [100, 555]], color: 'orange', dashed: true, label: 'MPC + tax', labelSide: 'above-left' },
    { kind: 'point', at: [38, 400], label: '38,000 t', labelSide: 'above-left', color: 'purple' },
  ],
};

const RADIO_AXES = {
  x: { label: 'Listeners (thousands)', max: 10.5, ticks: [0, 2, 4, 6, 8, 10] },
  y: { label: 'Willingness to pay ($)', max: 16, ticks: [0, 3, 6, 9, 12, 15], prefix: '$' },
};

const RADIO: Graph = {
  type: 'plot',
  title: "Min's Music at a price of $6",
  ...RADIO_AXES,
  elements: [
    { kind: 'area', points: [[0, 15], [0, 6], [6, 6]], color: 'green', label: 'Listeners', labelAt: [1.6, 8.4] },
    { kind: 'area', points: [[0, 6], [6, 6], [6, 0], [0, 0]], color: 'blue', label: 'Revenue' },
    { kind: 'area', points: [[6, 6], [6, 0], [10, 0]], color: 'red', label: 'DWL', labelAt: [7.2, 1.8] },
    { kind: 'line', points: [[0, 15], [10, 0]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.2 },
    { kind: 'point', at: [6, 6], label: '6,000 at $6', labelSide: 'above-right', color: 'blue' },
  ],
  caption:
    'Free, all 10,000 listen and their benefit is $75,000. At $6, 6,000 listen: revenue $36,000, listeners keep $27,000, and $12,000 is a deadweight loss.',
};

const RADIO_ABC: Graph = {
  type: 'plot',
  title: "Min's Music at a price of $6",
  ...RADIO_AXES,
  elements: [
    { kind: 'area', points: [[0, 15], [0, 6], [6, 6]], color: 'green', label: 'A', labelAt: [1.6, 8.4] },
    { kind: 'area', points: [[0, 6], [6, 6], [6, 0], [0, 0]], color: 'blue', label: 'B' },
    { kind: 'area', points: [[6, 6], [6, 0], [10, 0]], color: 'orange', label: 'C', labelAt: [7.2, 1.8] },
    { kind: 'line', points: [[0, 15], [10, 0]], color: 'blue', label: 'Demand', labelSide: 'above-right', labelAt: 0.2 },
  ],
};

export const w6: WeekContent = {
  topic: {
    id: 'w6-market-failure',
    week: 5,
    title: 'Market failures and the firm',
    summary:
      'When private decisions affect others: external costs and benefits, why they cause market failure, and remedies (bargaining, regulation, taxes, compensation); public goods, shared resources and excludability; hidden actions and hidden attributes; the limits of markets; and inside the firm: owners, managers, workers and incomplete contracts.',
    keyPoints: [
      'An external effect is a cost or benefit for others that the decision-maker does not take into account. Then private and social costs or benefits differ and the allocation is not Pareto efficient: a market failure.',
      'Pareto efficiency requires marginal social cost (MSC = MPC + MEC) to equal marginal social benefit. A polluter producing where price = MPC produces too much.',
      'Remedies: private (Coasean) bargaining once property rights are clear, which transaction costs often block; regulation (quotas, bans), Pigouvian taxes equal to the marginal external cost, tradable permits and enforced compensation. Each has different distributional effects.',
      'External benefits (training, R&D, vaccination) lead to too little of the activity; remedies include subsidies and patents.',
      'Public goods are non-rival: extra users cost nothing. Private provision fails: free-riding if non-excludable, a deadweight loss if a price excludes users. Open-access and common-pool resources are rival but hard to exclude, so they tend to be overused.',
      'Asymmetric information makes contracts incomplete. Hidden actions (moral hazard) and hidden attributes (adverse selection) cause market failure in labour, credit and insurance markets, and can make markets disappear.',
      'Some goods are kept out of markets: repugnant markets (organs, votes) and merit goods (basic schooling, healthcare).',
      'Inside firms, owners and managers direct workers by command. Employment contracts are incomplete, creating principal-agent problems between owners and managers and between managers and workers.',
    ],
    sections: [
      {
        heading: 'External effects and market failure',
        paragraphs: [
          'From 1972 to 1993, banana plantations in Guadeloupe and Martinique used the pesticide chlordecone. It was legal and profitable for the growers, but it washed into rivers and the sea, destroying prawn farms and fisheries and causing serious illness, including some of the world\'s highest prostate cancer rates. The growers weighed their private costs and benefits; they ignored the external costs imposed on others. The social cost (private plus external) was far higher than the benefit.',
          'An external effect (externality) is a cost or benefit an action imposes on others that the decision-maker does not take into account. When this happens the allocation is not Pareto efficient: there are alternatives that would be better for everyone involved. If market interactions produce a Pareto-inefficient allocation, we call it a market failure. Markets fail when prices send the wrong messages (fossil fuel prices exclude the cost of climate change) or when markets are missing (clean air cannot be bought).',
          'Problems can be diagnosed in several ways: prices that are too low, missing property rights (the fishermen had no right to clean water), or incomplete contracts and asymmetric information. Each diagnosis points to different treatments, and which works depends on practicalities and power as well as economics.',
        ],
      },
      {
        heading: 'A model of pollution',
        paragraphs: [
          'Imagine an island where a pesticide, Weevokil, is used to grow bananas and kills fish. The growers\' marginal private cost (MPC) rises as land is used more intensively. Each ton of bananas also causes a marginal external cost (MEC) to the fishermen, which grows with output. The marginal social cost is MSC = MPC + MEC.',
          'Bananas sell on a competitive world market at $400 a ton. The growers produce where MPC = $400: 80,000 tons. That is not Pareto efficient. Producing one ton less would cost the growers almost nothing (their revenue falls by $400 and their costs by nearly $400), while the fishermen would gain $275, the MEC of that ton. So a payment from the fishermen could make both better off. Such gains exist whenever MEC > P − MPC.',
          'The Pareto-efficient output is where price (the marginal social benefit) equals MSC: 38,000 tons. In general, production is Pareto efficient if and only if marginal social cost equals marginal social benefit. A single owner of both plantations and fisheries would choose 38,000 tons: joint ownership internalises the external effect. Left alone, polluters overuse the pollutant and overproduce the good.',
        ],
        graphs: [
          POLLUTION,
        ],
      },
      {
        heading: 'Private bargaining and property rights',
        paragraphs: [
          'One remedy is a private bargain (Coasean bargaining): the parties often know more about the costs than the government does. In a classic legal case, a confectioner\'s noisy machinery disturbed a neighbouring doctor, and a court gave the doctor the right to stop it. The two could still bargain: if the machinery was worth more to the confectioner than the cost it imposed on the doctor, he could pay the doctor to accept the noise; otherwise the room would stay quiet. Either way the outcome is Pareto efficient.',
          'In the banana case, if the growers have the right to pollute, the fishermen could pay them to cut output from 80,000 to 38,000 tons. The growers\' minimum acceptable offer is their lost profit; the most the fishermen would pay is their whole gain from less pollution. The net social gain between these is divided according to bargaining power.',
          'If bargaining exhausts all mutual gains, the outcome is efficient whoever holds the initial property rights, but the rights decide the distribution, because they set each side\'s reservation option. With a right to pollute, the fishermen must pay to reduce pollution; with a right to clean water, the growers must pay them.',
          'In practice, bargaining is often blocked by transaction costs: the costs of reaching and enforcing an agreement. Obstacles include collective action problems (many parties on each side), missing or asymmetric information about costs (each side may exaggerate), contracts that are hard to enforce, and limited funds for those harmed. When a chemical firm\'s water pollution was known only to the firm, neither side had established rights and bargaining was impossible; the harm was settled years later through lawsuits.',
        ],
      },
      {
        heading: 'Regulation, taxation and compensation',
        paragraphs: [
          'When bargaining is impractical, government can act on the "polluter pays" principle. Regulation could cap banana output at 38,000 tons (hard if plantations differ). A Pigouvian tax equal to the marginal external cost at the efficient output does the same through prices: at 38,000 tons MSC is $400 and MPC $295, so a tax of $105 per ton makes growers face the full social cost, and they choose 38,000 tons. Enforced compensation makes growers pay the fishermen MSC − MPC for each ton, which also leads them to 38,000 tons.',
          'All three reach the efficient output, but they are not Pareto improvements on the starting point: growers lose. They differ in distribution: under regulation growers lose the surplus on tons 38,000 to 80,000; with the tax they also pay tax to the government; with compensation the fishermen rather than the government receive the payments.',
          'The right target matters. With chlordecone, alternatives existed, so the problem was the pesticide, not bananas. Taxing or regulating the pesticide (or requiring compensation) would push growers to find other methods, which is better than cutting banana output. In fact chlordecone\'s social cost was so high that it was eventually banned. All these remedies are limited because marginal social costs are hard to measure and governments may favour the powerful.',
        ],
        graphs: [
          PIGOU_TAX,
        ],
      },
      {
        heading: 'More external effects and remedies',
        paragraphs: [
          'Negative external effects of production include aircraft noise, unsafe factories (the 2013 Rana Plaza collapse killed more than 1,100 garment workers) and deforestation. One diagnosis is missing markets: there is no market for quiet or biodiversity, so these inputs are treated as free. Consumption also has external effects: misuse of antibiotics breeds resistant bacteria, driving adds pollution and congestion, and plastic waste harms people and sea life.',
          'Remedies include liability and tort law (making people pay for damage they cause), regulation (bans, limits on harmful substances, noise rules), tradable permits (a cap on total pollution, with permits firms can buy and sell, as for salty discharges into an Australian river) and taxes (plastic bag taxes, landfill taxes). Congestion pricing is an example of a Pigouvian charge: a study comparing New York with similar cities found that a toll for entering central Manhattan raised traffic speeds there by about 15%, without pushing traffic into low-income areas.',
          'External benefits cause misallocation too, because people do too little of the activity: firms train too few workers who may leave, invest too little in R&D that rivals can copy, and individuals may not vaccinate enough. Remedies include subsidies, training levies and patents or copyrights, which reward innovators but also limit competition.',
        ],
      },
      {
        heading: 'Public goods',
        paragraphs: [
          'A public good is non-rival: if it is available to one person, it can be made available to everyone at no extra cost (weather forecasts, national defence, knowledge, a radio broadcast). Some economists also require it to be non-excludable. When a public good is costly for any individual to provide and benefits everyone, each has an incentive to free-ride, so it will not be provided efficiently by the market, if at all.',
          'Take a radio programme, Min\'s Music, with a fixed production cost C and zero marginal cost per listener. With a free broadcast, 10,000 people (everyone with a positive WTP) listen, which is Pareto efficient, and their total benefit is $75,000. If C = $40,000 the net social benefit is $35,000, but a private broadcaster gets no revenue. Solutions are public provision financed by taxes, or financing through advertising.',
          'If technology allows exclusion, a broadcaster can charge. At $6, only 6,000 listen: revenue is $36,000 but the listeners\' benefit falls to $27,000, a deadweight loss of $12,000 compared with free access. If C = $30,000 a price of $7.50 would maximise profit, so private supply happens, but with fewer listeners than is efficient; if C = $40,000 no price covers the cost. Excludability may make market provision possible, but never efficient.',
        ],
        graphs: [
          RADIO,
        ],
      },
      {
        heading: 'Club goods, public bads and shared resources',
        paragraphs: [
          'Non-rival goods that can be made excludable (copyrighted books, streaming, an uncrowded toll road) are excludable public goods, also called club goods or artificially scarce goods. Public bads are non-rival harms such as air pollution or atmospheric CO2.',
          'Open-access resources are rival (use by one reduces what is left for others) but non-excludable, such as ocean fish stocks: each boat ignores the cost of depletion it imposes on others, so they are overused, the "tragedy of the commons". Common-pool resources, such as common land, are shared by a community that can exclude outsiders; communities can often manage them sustainably through social norms and governance. Congestible public goods (roads, parks, pools) become rival when crowded; an entry fee equal to the congestion cost can improve efficiency.',
          'Goods can be classified by rivalry (rival, partially rival, non-rival) and excludability. Private goods (food, clothes) are rival and excludable and markets usually allocate them; pure public goods (defence, street lighting) are neither. For non-rival goods, a price equal to marginal cost (zero) needs subsidy; for non-excludable goods no price can be charged, so produced goods are not supplied privately and natural resources are overused.',
        ],
      },
      {
        heading: 'Hidden actions: moral hazard',
        paragraphs: [
          'Asymmetric information means something relevant is known by one party but not the other; if it is not observable by both and verifiable by a court, it cannot be written into a contract, so the contract is incomplete. In a principal-agent relationship, the principal wants the agent to take an action that is costly for the agent and cannot be specified in a contract: a hidden-action problem, or moral hazard. Examples: employer and worker (effort), owner and manager, bank and borrower (prudent use of a loan), landlord and tenant, insurer and insured (care), mechanic and car owner.',
          'Insurance and credit markets are especially affected because outcomes depend on both luck and the agent\'s care. A fully insured car owner may take less care; a borrower may take more risks when the bank bears the losses. Partial solutions give the agent something to lose: insurers use an excess (partial insurance), lenders require collateral or the borrower\'s own equity, and employers pay wages above the reservation wage.',
          'The result is still market failure: care has an external benefit for the principal, so too little is taken; prices (premiums, interest rates) rise; full insurance is unavailable and some good projects are not financed. It also deepens inequality: people without wealth may be excluded from credit or face higher interest rates, even with highly productive projects. Some insurance markets are missing altogether, such as private unemployment insurance.',
        ],
      },
      {
        heading: 'Hidden attributes: adverse selection',
        paragraphs: [
          'A hidden-attributes problem arises when one side knows a characteristic of the good that the other does not. The market for "lemons" (defective used cars) shows the consequence. Ten cars are worth $0, $1,000, ... up to $9,000 to their owners (average $4,500); owners will sell for more than half the value; buyers pay at most the expected value but cannot see quality.',
          'If buyers will pay $4,500, the owner of the $9,000 car withdraws (half its value is not enough). The nine cars sold average $4,000, so tomorrow buyers pay at most $4,000 and the $8,000 car is also withdrawn, and so on. The best cars leave first until only the worthless car remains. This is adverse selection: the price selects which goods stay in the market, and the market can disappear altogether (a missing market), although trade would benefit both sides if quality were known.',
          'Health insurance has the same problem: people who know they are likely to be ill buy more insurance, so premiums must rise, healthier people drop out, and premiums rise again. Many countries respond with compulsory enrolment or universal, tax-financed coverage.',
        ],
      },
      {
        heading: 'The limits of markets',
        paragraphs: [
          'Much allocation happens outside markets: within firms, families and governments. Firms exist because for some things producing "in-house" is cheaper than buying; the boundary between firm and market is set by the relative costs of "make it" and "buy it", and competition punishes firms that get it wrong.',
          'Many people also think some things should not be bought and sold. Repugnant markets, such as trading organs, babies or votes, may not be truly voluntary when poverty forces people into them, and putting a price on them may violate human dignity or crowd out social norms. Merit goods, such as basic schooling, emergency healthcare, legal representation and police protection, are seen as rights that everyone should have regardless of ability to pay.',
        ],
      },
      {
        heading: 'Inside the firm: owners, managers and workers',
        paragraphs: [
          'In 2000, Firestone recalled 6.5 million tyres after blowouts caused crashes that killed 271 people. Most faulty tyres came from one plant, where the company had imposed 12-hour rotating shifts and 30% pay cuts for new hires, provoking a strike and lasting bitterness. Surprisingly, the faulty tyres were not made by inexperienced replacement workers during the strike, but by experienced union workers before and after it: the evidence points to labour conflict. The owners could impose pay cuts, but could not ensure good work from angry employees.',
          'Within firms, owners decide long-term strategy, managers assign workers to tasks, and information flows imperfectly upwards: workers know things managers do not, and managers know things owners do not. Power is concentrated: an order in a firm is a command, while an order in a market is a request that can be refused. The firm has been likened to a small, privately owned planned economy that suppresses the price mechanism. A contract for a good transfers ownership permanently; an employment contract temporarily transfers authority over a worker\'s time. Employment relationships are long-term (in 2021, 42% of employees in 36 countries had been with their employer for 10 years or more) and incomplete.',
        ],
      },
      {
        heading: 'Separation of ownership and control',
        paragraphs: [
          'Owners are residual claimants: they receive what is left of revenue after paying workers, managers, suppliers, creditors and taxes. Managers and workers are not, so if they do their jobs well, the owners benefit unless pay rises. Large corporations are owned by many shareholders who leave decisions to professional managers: the separation of ownership and control. Managers may then pursue their own interests (perks, high salaries, empire-building) rather than profits.',
          'Owners can tie managers\' pay to the share price, and the board of directors can monitor and dismiss managers. But shareholders rarely use their power: they are many and dispersed and face a free-rider problem, though a large shareholder sometimes leads a revolt. Still, assuming firms maximise profits is a reasonable simplification, because owners care strongly about profits and competition punishes unprofitable firms.',
        ],
      },
      {
        heading: 'Principal-agent problems at work',
        paragraphs: [
          'Owners (or managers) want employees to work hard; employees prefer an easier life. Employment contracts are incomplete because they cannot cover every future situation, observing each worker\'s effort is too costly, a court could not verify effort in most jobs (imagine judging whether a waiter smiled enough), and they cannot forbid quitting. So effort cannot be enforced: a principal-agent problem, caused by asymmetric or non-verifiable information.',
          'Firms therefore use incentives. Piece rates (pay per unit produced) give strong incentives and were common in 19th-century manufacturing, but fewer than 5% of US manufacturing workers are paid this way today, because individual output is hard to measure in service and knowledge work. Team bonuses give only weak individual incentives. The common alternative is to create employment rents: paying more than the worker\'s next best option, so that losing the job is costly.',
        ],
      },
    ],
    keyTerms: [
      { term: 'External effect (externality)', definition: 'A cost or benefit for others of an action that the decision-maker does not take into account.' },
      { term: 'MPC, MEC and MSC', definition: 'Marginal private cost to the producer, marginal external cost to others, and their sum, the marginal social cost.' },
      { term: 'Marginal social benefit (MSB)', definition: 'Marginal private benefit plus marginal external benefit.' },
      { term: 'Market failure', definition: 'Market interactions lead to a Pareto-inefficient allocation.' },
      { term: 'Missing market', definition: 'No market exists for a potentially beneficial trade, often because information is asymmetric or unverifiable.' },
      { term: 'Coasean bargaining', definition: 'Private negotiation between the parties to resolve an external effect, given property rights.' },
      { term: 'Property rights', definition: 'Legal protection of ownership, including the right to exclude others and to benefit from or sell the thing owned.' },
      { term: 'Transaction costs', definition: 'Costs that impede bargaining or contracting, such as gathering information and enforcement.' },
      { term: 'Pigouvian tax / subsidy', definition: 'A tax (subsidy) on an activity with external costs (benefits), set to correct the market outcome.' },
      { term: 'Tradable permits', definition: 'Rights to emit a set amount of pollution under a total cap, which firms can buy and sell.' },
      { term: 'Public good', definition: 'A non-rival good: if available to one person, it can be made available to all at no extra cost.' },
      { term: 'Non-rival / excludable', definition: 'Extra users cost nothing / people can be prevented from using the good.' },
      { term: 'Free rider', definition: 'Someone who benefits from others\' contributions without contributing.' },
      { term: 'Club good (excludable public good)', definition: 'A non-rival good from which people can be excluded; also called artificially scarce.' },
      { term: 'Open-access resource', definition: 'A rival resource from which no one can be excluded, such as ocean fish stocks.' },
      { term: 'Common-pool resource', definition: 'A rival resource that a community of users shares and can exclude outsiders from.' },
      { term: 'Congestible public good', definition: 'A public good that becomes partly rival as more people use it.' },
      { term: 'Asymmetric information', definition: 'Relevant information known by some parties to an interaction but not others.' },
      { term: 'Verifiable information', definition: 'Information a court can verify and so use to enforce a contract.' },
      { term: 'Incomplete contract', definition: 'A contract that does not enforceably cover everything the parties care about.' },
      { term: 'Principal-agent relationship', definition: 'The principal wants the agent to act in a way that cannot be enforced by a contract.' },
      { term: 'Moral hazard (hidden action)', definition: 'An agent\'s action that affects the principal but cannot be controlled through a contract.' },
      { term: 'Adverse selection (hidden attributes)', definition: 'A hidden characteristic leads the terms of trade to drive better partners out of the market.' },
      { term: 'Collateral', definition: 'An asset a borrower pledges to the lender, who takes it if the loan is not repaid.' },
      { term: 'Merit good', definition: 'A good that should be available to everyone regardless of ability to pay.' },
      { term: 'Repugnant market', definition: 'A market seen as violating ethical norms or human dignity, such as trade in organs.' },
      { term: 'Residual claimant', definition: 'Whoever receives the income left over after all contractual costs: the owners.' },
      { term: 'Separation of ownership and control', definition: 'Managers who are not the owners run the firm.' },
      { term: 'Piece rate', definition: 'Pay of a fixed amount for each unit a worker produces.' },
    ],
    readings: [
      'The CORE Econ Team (2023). The Economy 2.0: Microeconomics, Unit 10: Market successes and failures: The societal effects of private decisions.',
      'The CORE Econ Team (2023). The Economy 2.0: Microeconomics, Unit 6: The firm and its employees, Sections 6.1-6.3 and 6.6.',
    ],
  },

  basics: {
    id: 'w6-basics',
    title: 'Market failures and the firm',
    description: 'Week 5 · Externalities, public goods, information, firms',
    lessons: [
      {
        id: 'w6-b1',
        title: 'External effects',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b1-01',
            type: 'choice',
            prompt: 'What is an external effect?',
            options: [
              'A cost or benefit for others that the decision-maker ignores',
              'A cost that a firm pays to a supplier in another country',
              'A benefit that consumers get when market prices fall',
              'A tax that a foreign government imposes on a firm',
            ],
            answer: 0,
          },
          {
            id: 'w6b1-02',
            type: 'match',
            prompt: 'Match the abbreviation to its meaning',
            pairs: [
              ['MPC', 'Marginal cost borne by the producer'],
              ['MEC', 'Marginal cost imposed on others'],
              ['MSC', 'The sum of MPC and MEC'],
            ],
          },
          {
            id: 'w6b1-03',
            type: 'choice',
            prompt: 'When is the level of production of a good Pareto efficient?',
            options: [
              'When marginal social cost equals marginal social benefit',
              'When marginal private cost equals the market price',
              'When the external cost has been reduced to zero',
              'When the total profit of producers is maximised',
            ],
            answer: 0,
          },
          {
            id: 'w6b1-04',
            type: 'truefalse',
            statement: 'A firm whose production pollutes, left to itself, produces more than the Pareto-efficient quantity.',
            answer: true,
            explanation: 'It produces where price = MPC, but MSC is higher than MPC.',
          },
          {
            id: 'w6b1-05',
            type: 'choice',
            prompt: 'What is a market failure?',
            options: [
              'Market interactions lead to a Pareto-inefficient allocation',
              'Firms in a market make losses for several years in a row',
              'Prices in a market change too quickly for buyers to follow',
              'The government decides to close down a whole market',
            ],
            answer: 0,
          },
          {
            id: 'w6b1-06',
            type: 'multi',
            prompt: 'Which are negative external effects?',
            options: [
              'Aircraft noise for people living near an airport',
              'Car exhaust that pollutes the air others breathe',
              'Overuse of antibiotics creating resistant bacteria',
              'A vaccination that protects others from disease',
              'A firm training a worker who later moves on',
            ],
            answers: [0, 1, 2],
            explanation: 'Vaccination and training have external benefits.',
          },
          {
            id: 'w6b1-07',
            type: 'choice',
            prompt: 'Why may firms provide too little training for their workers?',
            options: [
              'Trained workers may leave, taking the benefit elsewhere',
              'Training lowers the productivity of their workers',
              'Governments forbid firms from training their staff',
              'Trained workers always accept lower wages than others',
            ],
            answer: 0,
          },
          {
            id: 'w6b1-08',
            type: 'fill',
            text: 'If one company owned both the plantations and the fisheries, the external effect would be ___.',
            options: ['internalised', 'ignored', 'doubled', 'subsidised'],
            answer: 'internalised',
          },
        ],
      },
      {
        id: 'w6-b2',
        title: 'Bargaining, taxes and regulation',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b2-01',
            type: 'choice',
            prompt: 'What is Coasean bargaining?',
            options: [
              'Private negotiation between the parties over an external effect',
              'A government auction of the right to pollute a river',
              'A tax on pollution equal to the marginal external cost',
              'Bargaining between trade unions and firms over wages',
            ],
            answer: 0,
          },
          {
            id: 'w6b2-02',
            type: 'truefalse',
            statement: 'If bargaining exhausts all mutual gains, the outcome is Pareto efficient whichever party holds the initial property rights.',
            answer: true,
            explanation: 'But who holds the rights decides how the gains are distributed.',
          },
          {
            id: 'w6b2-03',
            type: 'choice',
            prompt: 'With successful bargaining, what does the allocation of property rights mainly affect?',
            options: ['How the gains are distributed', 'Whether the outcome is efficient', 'The size of the external cost', 'The world price of the good'],
            answer: 0,
          },
          {
            id: 'w6b2-04',
            type: 'multi',
            prompt: 'Which obstacles can stop private bargaining from solving an external effect?',
            options: [
              'Many parties who would need to act together',
              'Missing or asymmetric information about costs',
              'Agreements that cannot be enforced',
              'Those harmed lacking the funds to pay',
              'Clearly established property rights',
            ],
            answers: [0, 1, 2, 3],
          },
          {
            id: 'w6b2-05',
            type: 'choice',
            prompt: 'What is a Pigouvian tax?',
            options: [
              'A tax on an activity equal to its marginal external cost',
              'A tax on the profits of firms with market power',
              'A tax on incomes used to pay for public goods',
              'A tax on imports to protect home producers',
            ],
            answer: 0,
          },
          {
            id: 'w6b2-06',
            type: 'choice',
            graph: POLLUTION_PQ,
            prompt: 'Bananas sell for $400 a ton. At the Pareto-efficient output, the marginal private cost is $295. Which tax per ton leads growers to that output?',
            options: ['$105', '$295', '$400', '$695'],
            answer: 0,
            explanation: 'The tax equals MSC − MPC = $400 − $295, the marginal external cost at the efficient output.',
          },
          {
            id: 'w6b2-07',
            type: 'choice',
            prompt: 'Compared with a Pigouvian tax, what is different when polluters must compensate those harmed?',
            options: [
              'The victims, not the government, receive the payments',
              'The polluters produce more than they would with a tax',
              'The polluters can ignore the external cost entirely',
              'The government collects more revenue than with a tax',
            ],
            answer: 0,
          },
          {
            id: 'w6b2-08',
            type: 'choice',
            prompt: 'How do tradable pollution permits work?',
            options: [
              'Total pollution is capped and firms can trade the permits',
              'Each firm may pollute as much as it pays a fixed fee for',
              'Firms receive a subsidy for each unit of pollution cut',
              'Polluting firms are banned from trading their output',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w6-b3',
        title: 'Public goods and shared resources',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b3-01',
            type: 'choice',
            prompt: 'What is the primary characteristic of a public good?',
            options: [
              'Non-rivalry: extra users cost nothing',
              'It is always provided by the government',
              'It is produced by many competing firms',
              'It is rival but no one can be excluded',
            ],
            answer: 0,
          },
          {
            id: 'w6b3-02',
            type: 'match',
            prompt: 'Match the good to its type',
            pairs: [
              ['A loaf of bread', 'Private good'],
              ['National defence', 'Pure public good'],
              ['Ocean fish stocks', 'Open-access resource'],
              ['A film on a streaming service', 'Club good'],
            ],
          },
          {
            id: 'w6b3-03',
            type: 'choice',
            prompt: 'Why do private firms fail to provide non-excludable public goods?',
            options: [
              'They cannot charge users, so people free-ride',
              'The marginal cost of each extra user is high',
              'Demand for public goods is always very low',
              'Governments forbid firms from providing them',
            ],
            answer: 0,
          },
          {
            id: 'w6b3-04',
            type: 'truefalse',
            statement: 'Making a public good excludable and charging a price for it makes its allocation Pareto efficient.',
            answer: false,
            explanation: 'The price is above the marginal cost of zero, so some people who value the good are excluded: a deadweight loss.',
          },
          {
            id: 'w6b3-05',
            type: 'choice',
            prompt: 'What does the "tragedy of the commons" describe?',
            options: [
              'Open access leading to overuse of a shared resource',
              'Common land being taken from the people who used it',
              'Public goods being used too little by citizens',
              'Shared resources slowly turning into private ones',
            ],
            answer: 0,
          },
          {
            id: 'w6b3-06',
            type: 'choice',
            prompt: 'What is a common-pool resource?',
            options: [
              'Rival, shared by a community that can exclude outsiders',
              'Non-rival and freely available to everyone in the world',
              'Rival and owned in full by a single private company',
              'Non-rival, but excludable by charging a membership fee',
            ],
            answer: 0,
          },
          {
            id: 'w6b3-07',
            type: 'choice',
            prompt: 'A public swimming pool is often crowded. Why might an entry fee improve efficiency?',
            options: [
              'Each extra swimmer imposes congestion costs on others',
              'The pool is a pure public good with zero cost of use',
              'Entry fees always cover the full cost of the pool',
              'Swimmers enjoy the pool more when they pay for it',
            ],
            answer: 0,
          },
          {
            id: 'w6b3-08',
            type: 'choice',
            prompt: 'A radio programme costs nothing extra per listener; 10,000 people would listen if it were free. How many listeners would be Pareto efficient?',
            options: ['10,000', '6,000', '5,000', '4,000'],
            answer: 0,
            explanation: 'Everyone who values the programme should listen, since adding a listener costs nothing.',
          },
        ],
      },
      {
        id: 'w6-b4',
        title: 'Hidden actions and hidden attributes',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b4-01',
            type: 'match',
            prompt: 'Match the principal to the agent\'s hidden action',
            pairs: [
              ['Employer', 'How hard the employee works'],
              ['Bank', 'How carefully a loan is used'],
              ['Insurance company', 'How much care the insured takes'],
              ['Landlord', 'How the tenant treats the flat'],
            ],
          },
          {
            id: 'w6b4-02',
            type: 'choice',
            prompt: 'What is moral hazard?',
            options: [
              'An agent\'s hidden action that the principal cannot control',
              'A product whose quality is hidden from the buyer',
              'A market in which buyers act against their own ethics',
              'A rule that forbids risky trades in insurance markets',
            ],
            answer: 0,
          },
          {
            id: 'w6b4-03',
            type: 'choice',
            prompt: 'Why do insurers require the insured to pay an "excess" when making a claim?',
            options: [
              'To give the insured an incentive to take care',
              'To raise the premium paid by careful customers',
              'To make sure the insurance covers every loss',
              'To share the insurer\'s profits with its clients',
            ],
            answer: 0,
          },
          {
            id: 'w6b4-04',
            type: 'choice',
            prompt: 'Why do banks ask borrowers to provide collateral or invest their own wealth?',
            options: [
              'So borrowers have something to lose and act prudently',
              'So the bank can charge a higher rate of interest',
              'So borrowers can invest without using their own wealth',
              'So the bank need not check the borrower\'s project',
            ],
            answer: 0,
          },
          {
            id: 'w6b4-05',
            type: 'choice',
            prompt: 'What is adverse selection?',
            options: [
              'The terms offered drive the better partners out of the market',
              'Buyers choosing only the cheapest goods in the market',
              'Firms selecting the worst workers to keep costs down',
              'Insurers refusing to cover any customer who is risky',
            ],
            answer: 0,
          },
          {
            id: 'w6b4-06',
            type: 'order',
            prompt: 'Put the unravelling of a used car market with hidden quality in order',
            items: [
              'Buyers offer at most the average value of cars sold',
              'Owners of the best cars withdraw from the market',
              'The average quality of the cars for sale falls',
              'Buyers lower the price they are willing to pay',
            ],
          },
          {
            id: 'w6b4-07',
            type: 'truefalse',
            statement: 'In the lemons model, the market can unravel until only the worthless car is for sale.',
            answer: true,
            explanation: 'The market disappears: a missing market, although trades would benefit both sides if quality were known.',
          },
          {
            id: 'w6b4-08',
            type: 'choice',
            prompt: 'How have many countries responded to adverse selection in health insurance?',
            options: [
              'Compulsory insurance or tax-financed universal cover',
              'Allowing insurers to refuse every ill applicant',
              'Banning the sale of private health insurance',
              'Letting premiums rise until the market clears',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w6-b5',
        title: 'The firm and its employees',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b5-01',
            type: 'choice',
            prompt: 'Most faulty Firestone tyres came from one plant. When were most of them made?',
            options: [
              'Around the labour conflict, by experienced union workers',
              'During the strike, by inexperienced replacement workers',
              'Years after the conflict, by newly trained workers',
              'Before the plant made any changes to pay or shifts',
            ],
            answer: 0,
          },
          {
            id: 'w6b5-02',
            type: 'choice',
            prompt: 'How does an "order" inside a firm differ from an order in a market?',
            options: [
              'In a firm it is a command; in a market it can be refused',
              'In a firm it can be refused; in a market it is a command',
              'In both it is a request that can be freely refused',
              'In both it is a command enforced by the courts',
            ],
            answer: 0,
          },
          {
            id: 'w6b5-03',
            type: 'choice',
            prompt: 'What does an employment contract transfer?',
            options: [
              'Temporary authority over the worker\'s time at work',
              'Permanent ownership of the worker\'s output and time',
              'Ownership of the worker, like any good sold in a market',
              'The firm\'s profits from the owners to the workers',
            ],
            answer: 0,
          },
          {
            id: 'w6b5-04',
            type: 'multi',
            prompt: 'Why are employment contracts incomplete?',
            options: [
              'They cannot say what to do in every future situation',
              'Observing each worker\'s effort is too costly',
              'A court could not verify effort in most jobs',
              'They cannot forbid the worker from quitting',
              'Wages cannot be written into a contract',
              'Workers always know less than their employers',
            ],
            answers: [0, 1, 2, 3],
          },
          {
            id: 'w6b5-05',
            type: 'choice',
            prompt: 'Why are the owners of a firm called residual claimants?',
            options: [
              'They receive what is left after all contractual costs',
              'They receive a fixed salary set out in their contract',
              'They are paid before the workers and the suppliers',
              'They can claim any unsold output left in the firm',
            ],
            answer: 0,
          },
          {
            id: 'w6b5-06',
            type: 'choice',
            prompt: 'What problem does the separation of ownership and control create?',
            options: [
              'Managers may pursue their own interests, not the owners\'',
              'Owners can no longer sell their shares in the firm',
              'Workers become the residual claimants of profits',
              'Firms can no longer raise capital from the public',
            ],
            answer: 0,
          },
          {
            id: 'w6b5-07',
            type: 'multi',
            prompt: 'How can shareholders get managers to act in their interest?',
            options: [
              'Pay that depends on the share price',
              'A board of directors that monitors managers',
              'The power to dismiss managers',
              'Paying managers a fixed salary only',
              'Letting managers set their own pay',
            ],
            answers: [0, 1, 2],
          },
          {
            id: 'w6b5-08',
            type: 'choice',
            prompt: 'Why are piece rates rare in modern economies?',
            options: [
              'Individual output is hard to measure in most jobs',
              'They give workers too weak an incentive to work',
              'Most rich countries have made them illegal',
              'Workers like them, but firms find them too costly',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w6-b6',
        title: 'Graphs: externalities and public goods',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6b6-01',
            type: 'choice',
            graph: POLLUTION_PQ,
            prompt: 'Which point is Pareto efficient?',
            options: ['Q, where the price equals MSC', 'P, where the price equals MPC', 'Both, since the price is the same', 'Neither: output should be zero'],
            answer: 0,
            explanation: 'P is where the growers stop on their own (80,000 tons). Q (38,000 tons) also counts the cost to the fishermen.',
          },
          {
            id: 'w6b6-02',
            type: 'choice',
            graph: POLLUTION_PQ,
            prompt: 'What does the vertical gap between MSC and MPC show?',
            options: ['The marginal external cost', 'The growers\' profit per ton', 'The world price of bananas', 'The deadweight loss in total'],
            answer: 0,
            explanation: 'MSC = MPC + MEC, so the gap is the MEC: $275 a ton at P.',
          },
          {
            id: 'w6b6-03',
            type: 'choice',
            graph: PIGOU_QUESTION,
            prompt: 'Why does a tax of $105 a ton lead growers to 38,000 tons?',
            options: ['It equals the MEC at the efficient output', 'It equals the world price of bananas', 'It equals the growers\' fixed costs', 'It removes the external cost at any output'],
            answer: 0,
          },
          {
            id: 'w6b6-04',
            type: 'choice',
            graph: RADIO_ABC,
            prompt: 'Which area is the deadweight loss of charging $6?',
            options: ['C', 'A', 'B', 'B and C'],
            answer: 0,
            explanation: 'C is the benefit the 4,000 lost listeners would have had at no extra cost.',
          },
          {
            id: 'w6b6-05',
            type: 'choice',
            graph: RADIO_ABC,
            prompt: 'What is area B?',
            options: ['The broadcaster\'s revenue', 'The listeners\' remaining surplus', 'The cost of making the programme', 'The deadweight loss'],
            answer: 0,
            explanation: '6,000 listeners pay $6 each: $36,000.',
          },
          {
            id: 'w6b6-06',
            type: 'truefalse',
            graph: RADIO_ABC,
            statement: 'Because an extra listener costs nothing, letting all 10,000 listen for free is Pareto efficient.',
            answer: true,
            explanation: 'Every listener with a positive WTP gains and nobody loses; the question is how to pay the fixed cost.',
          },
        ],
      },
    ],
  },

  advanced: {
    id: 'w6-advanced',
    title: 'Market failures and the firm: analysis',
    description: 'Week 5 · Pollution, public goods and information',
    lessons: [
      {
        id: 'w6-a1',
        title: 'The pollution model',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6a1-01',
            type: 'choice',
            prompt: 'At the growers\' chosen output of 80,000 tons, price = MPC = $400 and the marginal external cost is $275. If output fell by one ton, what would the growers lose and the fishermen gain?',
            options: ['Almost nothing; $275', '$400; $275', '$275; almost nothing', '$125; $400'],
            answer: 0,
            explanation: 'Revenue falls by $400, but costs fall by almost $400 too, because MPC = $400 at that output.',
          },
          {
            id: 'w6a1-02',
            type: 'choice',
            context: 'At the growers\' chosen output of 80,000 tons, the price and their marginal private cost are both $400, and each ton causes a marginal external cost of $275 to the fishermen.',
            graph: POLLUTION_PQ,
            prompt: 'So at 80,000 tons, could the fishermen pay the growers to produce one ton less and make both better off?',
            options: [
              'Yes: a payment below $275 would suit both sides',
              'No: the growers would lose $400 on that ton',
              'No: the fishermen gain nothing from less output',
              'Only if the government sets the size of payment',
            ],
            answer: 0,
          },
          {
            id: 'w6a1-03',
            type: 'choice',
            context: 'In the model, the pesticide used to grow bananas kills fish: each ton of bananas causes a marginal external cost to the fishermen, on top of the growers\' marginal private cost.',
            prompt: 'Where is the Pareto-efficient output in the banana model?',
            options: [
              'Where price equals marginal social cost',
              'Where price equals marginal private cost',
              'Where the marginal external cost is zero',
              'Where banana production stops entirely',
            ],
            answer: 0,
          },
          {
            id: 'w6a1-04',
            type: 'choice',
            prompt: 'The growers have the right to pollute. What is the least they would accept to cut output from 80,000 to 38,000 tons?',
            options: [
              'Their lost profit on those tons',
              'The fishermen\'s entire gain',
              'The external cost at 38,000 tons',
              'Nothing: they must cut anyway',
            ],
            answer: 0,
            explanation: 'The most the fishermen would pay is their whole gain; the agreed payment lies in between, depending on bargaining power.',
          },
          {
            id: 'w6a1-05',
            type: 'choice',
            prompt: 'Alternatives to chlordecone existed. Why would taxing the pesticide be better than taxing bananas?',
            options: [
              'Growers could switch methods instead of cutting output',
              'A banana tax raises less revenue for the government',
              'Taxing the pesticide makes bananas cheaper to grow',
              'The fishermen would then pay part of the pesticide tax',
            ],
            answer: 0,
          },
          {
            id: 'w6a1-06',
            type: 'truefalse',
            statement: 'Moving from 80,000 to 38,000 tons with a Pigouvian tax is a Pareto improvement.',
            answer: false,
            explanation: 'The growers are worse off. The gains to fishermen and government exceed their loss, so the gainers could compensate them, but unless they do, it is not a Pareto improvement.',
          },
          {
            id: 'w6a1-07',
            type: 'choice',
            prompt: 'A study compared New York, after it began charging cars to enter central Manhattan, with similar cities without such a charge. What did it find?',
            options: [
              'Traffic speeds in the centre rose by about 15%',
              'Traffic shifted to the low-income neighbourhoods',
              'Speeds fell as drivers searched for other routes',
              'There was no measurable effect on the traffic',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w6-a2',
        title: 'Public goods and information',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6a2-01',
            type: 'choice',
            prompt: 'Demand for a radio programme is a straight line from a WTP of $15 (first listener) to $0 (10,000th listener). What is the total benefit to listeners if it is free?',
            options: ['$75,000', '$150,000', '$15,000', '$37,500'],
            answer: 0,
            explanation: 'The triangle under the demand curve: ½ × 10,000 × $15 = $75,000.',
          },
          {
            id: 'w6a2-02',
            type: 'choice',
            context: 'Demand for a radio programme is a straight line from a willingness to pay of $15 (first listener) to $0 (10,000th listener).',
            graph: RADIO_ABC,
            prompt: 'At a price of $6, 6,000 people listen. What are the broadcaster\'s revenue and the listeners\' benefit?',
            options: ['$36,000 and $27,000', '$60,000 and $15,000', '$36,000 and $75,000', '$27,000 and $36,000'],
            answer: 0,
            explanation: 'Revenue: $6 × 6,000 = $36,000. Listeners\' benefit: ½ × 6,000 × ($15 − $6) = $27,000.',
          },
          {
            id: 'w6a2-03',
            type: 'choice',
            context: 'Demand for a radio programme is a straight line from a willingness to pay of $15 (first listener) to $0 (10,000th listener). Free, it gives listeners $75,000 of benefit; at a price of $6, 6,000 people listen.',
            graph: RADIO_ABC,
            prompt: 'What is the deadweight loss of charging $6 instead of providing the programme free?',
            options: ['$12,000', '$48,000', '$39,000', '$36,000'],
            answer: 0,
            explanation: 'Social benefit at $6 is $27,000 + $36,000 = $63,000, against $75,000 when free.',
          },
          {
            id: 'w6a2-04',
            type: 'choice',
            prompt: 'The programme costs $30,000 to make. At $6, 6,000 listen; at $7.50, 5,000; at $10.50, 3,000. Which price maximises profit?',
            options: ['$7.50', '$6', '$10.50', 'None makes a profit'],
            answer: 0,
            explanation: 'Revenues are $36,000, $37,500 and $31,500, so profits are $6,000, $7,500 and $1,500.',
          },
          {
            id: 'w6a2-05',
            type: 'choice',
            prompt: 'Ten used cars are worth $0 to $9,000 to their owners (average $4,500). Owners sell only for more than half the value. Buyers will pay at most $4,500. Who refuses to sell?',
            options: ['The owner of the $9,000 car', 'The owner of the $0 car', 'No owner refuses to sell', 'Every owner above $4,500'],
            answer: 0,
            explanation: 'Half of $9,000 is $4,500, and the owner wants more than half. The $8,000 owner needs more than $4,000, so sells.',
          },
          {
            id: 'w6a2-06',
            type: 'choice',
            context: 'Ten used cars are worth $0 to $9,000 to their owners (average $4,500). Owners sell only for more than half the value.',
            prompt: 'The next day buyers pay at most $4,000. Which cars are now withheld?',
            options: ['The $8,000 and $9,000 cars', 'Only the $9,000 car', 'Every car above $4,000', 'No cars are withheld'],
            answer: 0,
            explanation: 'The $8,000 owner needs more than $4,000; the $7,000 owner needs more than $3,500, so still sells. The cars sold now average $3,500.',
          },
          {
            id: 'w6a2-07',
            type: 'choice',
            prompt: 'How can hidden-action problems in credit markets increase inequality?',
            options: [
              'People without wealth or collateral may be refused loans',
              'Rich borrowers are more likely to hide their actions',
              'Banks charge the poor lower interest rates than the rich',
              'Banks lend most to those with good projects but no wealth',
            ],
            answer: 0,
          },
        ],
      },
      {
        id: 'w6-a3',
        title: 'Think it through',
        topicId: 'w6-market-failure',
        exercises: [
          {
            id: 'w6a3-01',
            type: 'open',
            prompt: 'Compare private bargaining, regulation, a Pigouvian tax and enforced compensation as remedies for pollution from banana plantations.',
            modelAnswer:
              'Growers produce where price = MPC (80,000 tons), ignoring the marginal external cost to fishermen; efficiency requires price = MSC (38,000 tons). Private bargaining: once property rights are clear, the parties can negotiate to the efficient output, and the outcome is efficient whoever holds the rights; but the rights decide who pays (with a right to pollute, fishermen pay growers). Transaction costs, many parties, hidden information, enforcement problems and lack of funds often block it. Regulation (a quota of 38,000 tons) is simple but hard to set for different plantations and needs information. A Pigouvian tax equal to the MEC at the efficient output ($105) makes growers face the social cost; the government gains revenue. Enforced compensation does the same but pays the fishermen instead. None is a Pareto improvement on the status quo, since growers lose; all need hard-to-measure social costs and may be resisted by powerful growers. If alternatives exist, it is better to target the pesticide rather than banana output.',
            keyPoints: [
              'Private choice P = MPC vs efficient P = MSC',
              'Bargaining: efficient regardless of rights; rights affect distribution; transaction costs',
              'Regulation: quota, information problems',
              'Pigouvian tax = MEC at efficient output; revenue to government',
              'Compensation pays the victims; target the pollutant, not the product',
            ],
          },
          {
            id: 'w6a3-02',
            type: 'open',
            prompt: 'Explain why a private firm will not provide a public good efficiently, even if it can exclude people who do not pay.',
            modelAnswer:
              'A public good is non-rival: once it exists, an extra user costs nothing, so efficiency requires everyone who values it to use it, at a price of zero. If the good is non-excludable, a firm cannot charge, people free-ride, and it will not be supplied privately (or only through other means such as advertising). If exclusion is possible, a firm can charge a price above the zero marginal cost. Then users whose WTP is below the price are excluded, although serving them would cost nothing: a deadweight loss. In the radio example, a $6 price cuts listeners from 10,000 to 6,000 and total social benefit from $75,000 to $63,000. Whether the firm supplies at all depends on whether revenue covers the fixed cost: with a cost of $40,000, no price works even though the programme has a net social benefit of $35,000. So public provision, subsidies or advertising may be needed.',
            keyPoints: [
              'Non-rival: marginal cost of another user is zero',
              'Non-excludable: free-riding, no private supply',
              'Excludable: price above MC excludes users, deadweight loss',
              'May not cover fixed costs despite net social benefit',
              'Public provision or subsidy',
            ],
          },
          {
            id: 'w6a3-03',
            type: 'open',
            prompt: 'Explain how hidden information about health can make a private health insurance market unravel, and what governments can do about it.',
            modelAnswer:
              'People know more about their own health than insurers (a hidden attribute). With one premium based on average costs, those who expect to be ill find insurance most worthwhile, so buyers are less healthy than the population. The insurer must raise the premium to cover costs; at the higher price, healthier people drop out, raising average costs again. This adverse selection can continue until many are uninsured or the market disappears, a missing market, even though insurance would benefit both insurers and buyers if health information were symmetric. It is Pareto inefficient and hits those who cannot afford treatment hardest. Governments respond with compulsory enrolment in private insurance or universal tax-financed coverage, which keeps healthy people in the pool; mandatory information sharing is another, though privacy-sensitive, option.',
            keyPoints: [
              'Hidden attribute: own health status',
              'Sicker people more likely to buy',
              'Premium rises, healthier people leave: adverse selection',
              'Missing market; Pareto inefficient',
              'Compulsory insurance or universal coverage',
            ],
          },
          {
            id: 'w6a3-04',
            type: 'open',
            prompt: 'Explain the principal-agent problems inside a firm, between owners and managers and between managers and workers, and how firms try to address them.',
            modelAnswer:
              'Owners are residual claimants: they receive profits, while managers and workers are paid salaries and wages, so their interests differ. With separation of ownership and control, managers may pursue perks, high pay or empire-building rather than profits. Owners respond by linking pay to the share price and by boards that monitor and can dismiss managers, though dispersed shareholders face a free-rider problem in exercising control. Between managers and workers, employment contracts are incomplete: effort cannot be fully specified, observed cheaply or verified in court, and workers can quit. So employers use incentives: piece rates (rare now because output is hard to measure), team bonuses (weak incentives), and above all wages above the worker\'s next best option, which create an employment rent that the worker would lose if fired. The Firestone case shows that workers\' goodwill matters: pay cuts and conflict led to defective tyres.',
            keyPoints: [
              'Owners as residual claimants',
              'Separation of ownership and control; share-price pay, boards',
              'Incomplete employment contracts; effort not verifiable',
              'Incentives: piece rates, team pay, employment rents',
              'Worker morale matters (Firestone)',
            ],
          },
          {
            id: 'w6a3-05',
            type: 'choice',
            prompt: 'A Pigouvian tax of $105 per ton cuts banana output to 38,000 tons. How much tax revenue does the government collect?',
            options: ['$3,990,000', '$15,200,000', '$11,210,000', '$8,400,000'],
            answer: 0,
            explanation: '38,000 × $105 = $3,990,000.',
          },
          {
            id: 'w6a3-06',
            type: 'multi',
            prompt: 'Which are reasons why some goods and services are not allocated through markets?',
            options: [
              'Some trades are seen as repugnant, like selling organs',
              'Some goods are merit goods that all should have',
              'Some activities are cheaper to organise within firms',
              'Market prices are always below marginal cost',
              'Markets never reach an equilibrium',
            ],
            answers: [0, 1, 2],
          },
        ],
      },
    ],
  },
};
