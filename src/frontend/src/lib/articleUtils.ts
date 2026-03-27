export function getArticleImage(
  id: bigint,
  width: number,
  height: number,
): string {
  const seed = Number(id % 100n) + 10;
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

export function formatDate(publishedAt: bigint): string {
  // Backend stores nanoseconds
  const ms = Number(publishedAt) / 1_000_000;
  const date = new Date(ms > 0 ? ms : Date.now());
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export const SAMPLE_ARTICLES = [
  {
    id: 1n,
    title:
      "G20 Summit Reaches Landmark Climate Agreement After Marathon Negotiations",
    excerpt:
      "World leaders have agreed to accelerate the transition to renewable energy, pledging a 40% reduction in carbon emissions by 2035 in a historic accord.",
    body: "In a watershed moment for global climate diplomacy, G20 leaders emerged from marathon 36-hour negotiations to announce a landmark climate agreement that environmental groups are calling the most ambitious global commitment ever made.\n\nThe accord, which requires all major economies to achieve a 40% reduction in carbon emissions by 2035 compared to 2010 levels, was signed by representatives from all 20 member nations — a first in the summit's history.\n\nKey provisions include a $500 billion green transition fund for developing nations, mandatory carbon pricing mechanisms, and a binding pledge to phase out coal-fired power plants by 2032. The agreement also establishes an independent verification body to monitor compliance and enforce penalties for nations that miss their targets.\n\n'This is the moment history demanded of us,' said the summit chair. 'Our children and grandchildren will judge us by what we do today.' Environmental advocates praised the deal while urging swift national implementation.",
    category: "World",
    author: "Marcus Chen",
    publishedAt: BigInt(Date.now() * 1_000_000),
    readTime: 5n,
    imageUrl: "",
    viewCount: 18420n,
    featured: true,
  },
  {
    id: 2n,
    title:
      "Senate Passes Sweeping Infrastructure Bill in Bipartisan 68-32 Vote",
    excerpt:
      "The $1.2 trillion infrastructure package allocates funds for roads, bridges, broadband expansion, and clean water systems across all 50 states.",
    body: "The United States Senate passed a sweeping $1.2 trillion infrastructure bill in a rare bipartisan vote of 68-32, sending the legislation to the House amid optimism about its prospects for final passage.\n\nThe bill allocates $550 billion in new spending over five years, targeting crumbling roads and bridges, expanding high-speed broadband to underserved communities, replacing lead water pipes, and upgrading the national electrical grid.\n\nSenate Majority Leader praised the vote as 'proof that democracy can still deliver for the American people.' The measure includes $110 billion for roads and bridges, $66 billion for rail, $65 billion for broadband, and $55 billion for water infrastructure.\n\nCritics argue the bill does not go far enough on green transportation, while supporters emphasize the historic nature of the investment — the largest federal infrastructure commitment since the Interstate Highway System.",
    category: "Politics",
    author: "Sarah Mitchell",
    publishedAt: BigInt((Date.now() - 3600000) * 1_000_000),
    readTime: 4n,
    imageUrl: "",
    viewCount: 12350n,
    featured: false,
  },
  {
    id: 3n,
    title:
      "Researchers Achieve Quantum Computing Breakthrough in Room-Temperature Superconductivity",
    excerpt:
      "A team at MIT has demonstrated stable quantum coherence at room temperature, potentially eliminating the need for expensive cryogenic systems.",
    body: "Scientists at MIT's Quantum Engineering Lab have announced a major breakthrough that could democratize quantum computing: stable quantum coherence at room temperature, achieved through a novel class of topological materials.\n\nThe discovery, published today in Nature Physics, eliminates the need for supercooling systems that currently require temperatures near absolute zero (-273°C). Current quantum computers need expensive cryogenic infrastructure costing millions of dollars to maintain.\n\nThe team used a newly synthesized bismuth-selenium compound with a unique crystal lattice structure that protects quantum states from environmental interference — the principal challenge in building practical quantum computers.\n\n'We've essentially given qubits a protective shield against thermal noise,' explained the lead researcher. 'This fundamentally changes the economics and accessibility of quantum computing.' Industry analysts predict the breakthrough could bring quantum capabilities to commercial applications within five to eight years.",
    category: "Science",
    author: "Dr. Priya Sharma",
    publishedAt: BigInt((Date.now() - 7200000) * 1_000_000),
    readTime: 6n,
    imageUrl: "",
    viewCount: 9870n,
    featured: false,
  },
  {
    id: 4n,
    title:
      "Manchester City Clinch Premier League Title with Stunning Last-Minute Winner",
    excerpt:
      "Erling Haaland's 94th-minute header secured a dramatic 2-1 victory over Arsenal, giving City their sixth Premier League title in eight seasons.",
    body: "In one of the most dramatic title deciders in Premier League history, Manchester City claimed their sixth league championship in eight years with a stunning last-minute winner against Arsenal at the Etihad Stadium.\n\nWith the title race going to the final day and both teams level on points, Erling Haaland rose highest in the 94th minute to head home a cross from Kevin De Bruyne, sending the stadium into euphoric delirium.\n\nArsenal had taken the lead through a superb Bukayo Saka strike, and it looked as though the Gunners — chasing their first title since 2004 — would finally end their wait. But Rodri equalised before Haaland's dramatic intervention.\n\nCity manager Pep Guardiola praised his squad's resilience: 'This team never gives up. This is why they are champions.' For Arsenal, the heartbreak was palpable, though the young squad's performance over the season gave their supporters reasons for optimism heading into next year.",
    category: "Sports",
    author: "James O'Sullivan",
    publishedAt: BigInt((Date.now() - 10800000) * 1_000_000),
    readTime: 3n,
    imageUrl: "",
    viewCount: 22100n,
    featured: false,
  },
  {
    id: 5n,
    title:
      "Apple Unveils Vision Pro 2 with Neural Interface and All-Day Battery",
    excerpt:
      "The second-generation spatial computing headset features direct neural input, a new M4 Ultra chip, and a 14-hour battery life at a starting price of $2,499.",
    body: "Apple on Monday unveiled the Vision Pro 2, the successor to its groundbreaking spatial computing headset, featuring a revolutionary neural interface system, all-day battery life, and a significantly more approachable price point.\n\nThe new headset, powered by the M4 Ultra chip with 32-core CPU and 64-core GPU, introduces EyeNeural technology — a non-invasive neural reading system that allows users to navigate interfaces through a combination of gaze, hand gestures, and subtle neural signals detected via sensors embedded in the headband.\n\nBattery life has been extended to 14 hours on a single charge, addressing the most common complaint about the original model. The display resolution has been upgraded to 8K per eye, offering a 60% improvement in pixel density.\n\nApple CEO Tim Cook called it 'the most personal device we've ever made.' Starting at $2,499 — $1,000 less than its predecessor — the Vision Pro 2 will be available next month in Apple Stores worldwide.",
    category: "Tech",
    author: "Aisha Nakamura",
    publishedAt: BigInt((Date.now() - 14400000) * 1_000_000),
    readTime: 5n,
    imageUrl: "",
    viewCount: 31560n,
    featured: false,
  },
  {
    id: 6n,
    title:
      "Federal Reserve Holds Rates Steady, Signals Two Cuts Before Year End",
    excerpt:
      "Fed Chair Jerome Powell cited easing inflation and a resilient labor market as key factors in the decision to maintain current interest rates.",
    body: "The Federal Reserve held its benchmark interest rate steady at 4.25-4.5% on Wednesday but signaled it expects to cut rates twice before the end of the year as inflation continues its gradual retreat toward the central bank's 2% target.\n\nFed Chair Jerome Powell told reporters the decision reflected a 'carefully calibrated' approach to balancing the twin mandates of price stability and maximum employment. Core PCE inflation has fallen to 2.4%, down from a peak of 5.6% in 2022.\n\nThe labor market remains 'remarkably resilient,' Powell noted, with unemployment holding at 3.9% and job gains averaging 175,000 per month over the past quarter.\n\nMarkets reacted positively: the S&P 500 rose 0.8% following the announcement, and the 10-year Treasury yield fell four basis points. Most economists now expect the first cut to come in September, with a second reduction in December.",
    category: "Analysis",
    author: "Robert Kessler",
    publishedAt: BigInt((Date.now() - 18000000) * 1_000_000),
    readTime: 4n,
    imageUrl: "",
    viewCount: 8900n,
    featured: false,
  },
];
