export type ProjectCategory = 'All Builds' | 'AI & RAG' | 'Interactive & 3D' | 'Creative & Brand';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All Builds'>;
  overview: string;
  whyItMatters: string;
  stack: string[];
  imageUrl?: string;
  imageAlt: string;
  illustration?: 'slot' | 'claw' | 'motion' | 'mascot';
  liveUrl?: string;
  githubUrl: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  org: string;
  period: string;
  url?: string;
  summary: string;
  highlights: string[];
}

export interface ArticleItem {
  index: string;
  title: string;
  publication: 'WhatTheWeb' | 'AlphaChain' | 'CoinDCX';
  topic: string;
  url: string;
}

export type HookCategory = 'All' | 'Vibe Coding' | 'AI Prompts & Agents' | 'AEO & Search' | 'Web3 & Copy';

export interface HookLine {
  id: string;
  category: Exclude<HookCategory, 'All'>;
  hook: string;
  context: string;
}

export interface ProfileLink {
  label: string;
  handle: string;
  url: string;
  group: 'Social' | 'Publishing' | 'Code';
}

export const HERO_IMAGE = '/assets/aistudio/IMG_8328_4ccb874e.png';

export const PROFILE_META = {
  name: 'Vinita Mathreja',
  appTitle: 'Vinita K Profile',
  location: 'Mumbai, India',
  roleLine: 'AI Writer, Vibe Coder & Content Strategist',
  statusLine: 'Building agentic AI workflows & plain-English Web3 tools in Mumbai',
  emailPrimary: 'vin@whattheweb.co.in',
  emailSecondary: 'tech.alphachain@gmail.com',
  phone: '+91 96199 30266',
};

export const PROOF_METRICS = [
  { value: '61+', label: 'Public GitHub Repositories' },
  { value: '24+', label: 'Plain-English AI Guides' },
  { value: '8+', label: 'Live Vibe-Coded Web Apps' },
  { value: '3', label: 'Regions Served · IN · US · UAE' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Builds',
  'AI & RAG',
  'Interactive & 3D',
  'Creative & Brand',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'typo',
    index: '01',
    title: 'Typo',
    subtitle: 'Semantic Ad Copy RAG Engine',
    category: 'AI & RAG',
    overview:
      'Describe what you are pitching—a sneaker drop or an espresso brand—and Typo queries real ad creatives by meaning instead of exact keywords, returning matched headlines, art directions, and live-web inspiration.',
    whyItMatters:
      'Built end to end to demystify Retrieval-Augmented Generation and kill the blank page so copy briefs start from proven reference.',
    stack: ['Gemini Embeddings', 'Supabase pgvector', 'Vercel Functions', 'JavaScript'],
    imageUrl: '/src/assets/images/project_typo_rag_1796366361632.jpg',
    imageAlt: 'Minimalist Swiss editorial typography tear sheets and red index card representing Typo semantic ad copy search',
    liveUrl: 'https://typo-nine-ruddy.vercel.app/',
    githubUrl: 'https://github.com/vinita-byte/RAG-MVP',
  },
  {
    id: 'webpuppet',
    index: '02',
    title: 'WebPuppet',
    subtitle: 'Browser Face Puppet Studio',
    category: 'Interactive & 3D',
    overview:
      'A real-time facial-tracking character animator that runs straight in the browser via your webcam—animate 2D characters and avatars live without heavy desktop software.',
    whyItMatters:
      'Gives creators an instant, zero-install alternative to Adobe Character Animator powered by on-device MediaPipe landmarks.',
    stack: ['TypeScript', 'MediaPipe Face Landmarker', 'HTML5 Canvas', 'Vercel'],
    imageUrl: '/src/assets/images/project_webpuppet_studio_1796366361823.jpg',
    imageAlt: 'Sculpted geometric paper-craft character mask next to a studio webcam lens representing WebPuppet facial tracking',
    liveUrl: 'https://webpuppet.vercel.app',
    githubUrl: 'https://github.com/vinita-byte/WebPuppet',
  },
  {
    id: 'freellmapi',
    index: '03',
    title: 'FreeLLMAPI',
    subtitle: 'Unified Free LLM Model Router',
    category: 'AI & RAG',
    overview:
      'A single OpenAI-compatible /v1 gateway routing across 34 free LLM providers and 635 model endpoints with smart provider selection, automatic failover, and encrypted key handling.',
    whyItMatters:
      'Removes rate-limit friction when prototyping multi-model agent workflows and running side-project experiments.',
    stack: ['OpenAI /v1 Spec', 'Smart Failover', 'Encrypted Keys', 'API Routing'],
    imageUrl: '/src/assets/images/project_freellmapi_router_1796366362295.jpg',
    imageAlt: 'Matte black modular patch panels connected with red braided signal cables representing FreeLLMAPI model routing',
    liveUrl: 'https://freellmapi.co',
    githubUrl: 'https://github.com/vinita-byte/freellmapi',
  },
  {
    id: 'adverie',
    index: '04',
    title: 'Adverie',
    subtitle: 'Scrollable 3D Marketing Museum',
    category: 'Interactive & 3D',
    overview:
      'Step into a virtual elevator, choose a floor, and walk through curated galleries of standout ad copy and campaign imagery—each piece mounted with the backstory behind the creative.',
    whyItMatters:
      'Replaces forgettable static slide decks with a spatial exhibition that makes advertising craft tactile to explore.',
    stack: ['Three.js', 'GSAP', 'TypeScript', 'WebGL'],
    imageUrl: '/src/assets/images/project_adverie_museum_1796366362723.jpg',
    imageAlt: 'Brutalist concrete contemporary museum gallery with skylights and framed minimalist campaign posters for Adverie',
    githubUrl: 'https://github.com/vinita-byte/adverie',
  },
  {
    id: 'ad-o-matic',
    index: '05',
    title: 'Ad-O-Matic',
    subtitle: 'Lucky Copy Slot Machine',
    category: 'Creative & Brand',
    overview:
      'Pull the lever on a copywriting slot machine—when the reels align, it prints a crisp ticket bearing a fresh advertising hook or angle.',
    whyItMatters:
      'Turns ideation warm-ups into a fast, playful ritual for writers stuck staring at a blinking cursor.',
    stack: ['React', 'TypeScript', 'Vite', 'Vercel'],
    imageAlt: 'Editorial mechanical ticket dispenser diagram for Ad-O-Matic copywriting slot machine',
    illustration: 'slot',
    liveUrl: 'https://slot-machine-seven-iota.vercel.app/',
    githubUrl: 'https://github.com/vinita-byte/slot-machine',
  },
  {
    id: 'idea-claw',
    index: '06',
    title: 'The Idea Claw',
    subtitle: 'Arcade App-Idea Generator',
    category: 'Creative & Brand',
    overview:
      'Steer the arcade crane, hit drop, and grab a capsule—every ball cracks open to reveal an afternoon app concept, with gold capsules holding ambitious moonshots.',
    whyItMatters:
      'Built to make weekend vibe-coding brainstorming feel tactile with physics-inspired Canvas motion and Web Audio feedback.',
    stack: ['HTML5 Canvas', 'JavaScript', 'Web Audio API', 'Vercel'],
    imageAlt: 'Schematic arcade claw machine illustration cracking open capsule app ideas for The Idea Claw',
    illustration: 'claw',
    liveUrl: 'https://idea-claw-seven.vercel.app/',
    githubUrl: 'https://github.com/vinita-byte/idea-claw',
  },
  {
    id: 'openmotion',
    index: '07',
    title: 'OpenMotion',
    subtitle: 'Zero-Build AI Motion Starter',
    category: 'AI & RAG',
    overview:
      'An open-source, single-file HTML starter for designing AI-assisted motion graphics and web sequences with zero build tools or bundler setup.',
    whyItMatters:
      'Lets writers, designers, and WhatTheWeb readers inspect, tweak, and ship motion prototypes in one file.',
    stack: ['Single-File HTML', 'CSS Motion', 'MIT License', 'Zero Build'],
    imageAlt: 'Minimalist keyframe timeline diagram representing OpenMotion zero-build motion starter',
    illustration: 'motion',
    githubUrl: 'https://github.com/vinita-byte/openmotion',
  },
  {
    id: 'websaurus',
    index: '08',
    title: 'WebSaurus Suite',
    subtitle: 'Mascot Lottie Exports & AI Plugin',
    category: 'Creative & Brand',
    overview:
      'Eight animated sequences of WhatTheWeb mascot WebSaurus exported in Lottie, MP4, and GIF alongside a WordPress plugin that drafts punny editorial sign-offs for human approval.',
    whyItMatters:
      'Demonstrates a full AI-to-production mascot pipeline from Claude Code animation authoring to live publishing tools.',
    stack: ['Lottie JSON', 'JavaScript', 'WordPress PHP', 'Claude Code'],
    imageAlt: 'Geometric mascot vector grid and editorial hot-take card for WebSaurus Lottie and plugin suite',
    illustration: 'mascot',
    liveUrl: 'https://websaurus-lottie.vercel.app',
    githubUrl: 'https://github.com/vinita-byte/websaurus-lottie',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'Founder & Editor',
    org: 'WhatTheWeb',
    period: '2025 — Present',
    url: 'https://whattheweb.co.in/',
    summary:
      'Independent Mumbai publication built on one belief: AI should feel like child’s play, not a computer-science exam. Every guide starts as a hands-on experiment—reporting what broke as honestly as what worked.',
    highlights: [
      'Weekly plain-English guides on prompt engineering, vibe coding, AI video, and agents',
      'Answer Engine Optimization (AEO / GEO) playbooks for getting cited by ChatGPT, Gemini, and Perplexity',
      '8+ open-source and live-deployed vibe-coded companion tools',
    ],
  },
  {
    index: '02',
    role: 'Founder & Web3 Content Lead',
    org: 'AlphaChain Crypto (ACC)',
    period: 'Consulting Practice',
    url: 'https://portfolio.alphachaincrypto.co.in/',
    summary:
      'Crypto marketing strategy, developer documentation, and newsroom-grade editorial systems for exchanges, CeDeFi platforms, and Web3 infrastructure teams.',
    highlights: [
      'Whitepapers, token listing research, and API docs that make protocol tech legible',
      'Conversion-focused landing pages and product UX copy without buzzword soup',
      'Partnered with Validation Cloud, EXolo, Chainlabo, and crypto media outlets',
    ],
  },
  {
    index: '03',
    role: 'PR Content Ops & Listing Analysis Lead',
    org: 'CoinDCX · Cointelegraph Studio · Xfinite Global',
    period: 'Prior Leadership',
    summary:
      'Led high-velocity editorial, brand strategy, and developer documentation across India’s largest crypto exchange and global Web3 media & Algorand ecosystems.',
    highlights: [
      'CoinDCX: Directed PR content operations, blog strategy, and crypto token listing analysis',
      'Cointelegraph Studio: Shaped brand content strategies for global blockchain ventures',
      'Xfinite Global Plc: Led developer documentation for Algorand-based products',
    ],
  },
  {
    index: '04',
    role: 'AI Content, AEO & Agent Consultant',
    org: 'Independent Advisory · India, US & UAE',
    period: 'Advisory',
    url: 'https://www.linkedin.com/in/vinitamathreja/',
    summary:
      'Working selectively with founders and marketing teams to audit search visibility across AI engines and build practical AI agent workflows that eliminate team busywork.',
    highlights: [
      'End-to-end SEO, AEO, and GEO audits structured for both Google and LLM answer engines',
      'Custom AI editorial pipelines and prompt systems grounded in brand voice',
      'Hands-on prototypes shipped quickly in Cursor, Claude Code, and Figma',
    ],
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    index: '01',
    title: 'SEO, AEO, GEO, AIO and SXO Explained: How to Do All Five',
    publication: 'WhatTheWeb',
    topic: 'AI Search & Visibility',
    url: 'https://whattheweb.co.in/seo-aeo-geo-aio-and-sxo-explained-how-to-do-all-five/',
  },
  {
    index: '02',
    title: 'AI-Built Apps Break at 1k Users: System Design Solves This',
    publication: 'WhatTheWeb',
    topic: 'Vibe Coding & Architecture',
    url: 'https://whattheweb.co.in/what-is-system-design-ai-built-apps-break/',
  },
  {
    index: '03',
    title: 'Is That npm Package Safe? A Vibe Coder’s Guide to Spotting Malware',
    publication: 'WhatTheWeb',
    topic: 'App Security',
    url: 'https://whattheweb.co.in/is-that-npm-package-safe-a-vibe-coders-guide-to-spotting-malware-before-you-install/',
  },
  {
    index: '04',
    title: '20 Dangerous Security Mistakes to Test Before Your App Launch',
    publication: 'WhatTheWeb',
    topic: 'Pre-Launch QA',
    url: 'https://whattheweb.co.in/app-security-testing-before-launch/',
  },
  {
    index: '05',
    title: 'How I Turned a Mascot Design Into 8 Lottie Animations With Claude Code',
    publication: 'WhatTheWeb',
    topic: 'AI Motion & Agents',
    url: 'https://whattheweb.co.in/claude-code-lottie-animations/',
  },
  {
    index: '06',
    title: 'A Field Guide to Different Types of Whitepapers in Web3',
    publication: 'AlphaChain',
    topic: 'Web3 Strategy',
    url: 'https://medium.com/alphachaincrypto/different-types-of-whitepapers-in-the-ico-world-1f7ddd98e33b',
  },
];

export const HOOK_CATEGORIES: HookCategory[] = [
  'All',
  'Vibe Coding',
  'AI Prompts & Agents',
  'AEO & Search',
  'Web3 & Copy',
];

export const W2_HOOK_BANK: HookLine[] = [
  {
    id: 'h1',
    category: 'Vibe Coding',
    hook: 'AI should feel like child’s play, not a computer-science exam.',
    context: 'W2 Editorial North Star',
  },
  {
    id: 'h2',
    category: 'Vibe Coding',
    hook: 'Most people ship the happy path in 20 minutes and discover system design at user 1,001.',
    context: 'On scaling vibe-coded apps',
  },
  {
    id: 'h3',
    category: 'Vibe Coding',
    hook: 'I build small apps in an afternoon so my writing reports what actually broke, not what the press release promised.',
    context: 'Field-tested tutorials',
  },
  {
    id: 'h4',
    category: 'AI Prompts & Agents',
    hook: 'Bad prompts beg for magic. Good prompts give the model boundaries, examples, and a crisp exit condition.',
    context: 'Prompt engineering without fluff',
  },
  {
    id: 'h5',
    category: 'AI Prompts & Agents',
    hook: 'Let the agent handle the Tuesday spreadsheet drift so humans can keep the editorial judgment.',
    context: 'Workflow automation',
  },
  {
    id: 'h6',
    category: 'AEO & Search',
    hook: 'Google ranks pages. ChatGPT and Perplexity cite answers. If your site hides behind jargon, neither quotes you.',
    context: 'Answer Engine Optimization',
  },
  {
    id: 'h7',
    category: 'AEO & Search',
    hook: 'Translation beats performance: clear structure wins both human readers and retrieval pipelines.',
    context: 'GEO & SXO craft',
  },
  {
    id: 'h8',
    category: 'Web3 & Copy',
    hook: 'Good crypto content is blockchain ideas made clear, compelling, and actually read to the end.',
    context: 'AlphaChain manifesto',
  },
  {
    id: 'h9',
    category: 'Web3 & Copy',
    hook: 'If your product takes three metaphors and a glossary to explain, the copy is not done yet.',
    context: 'UX copy & whitepapers',
  },
];

export const EXTERNAL_PROFILES: ProfileLink[] = [
  { label: 'GitHub', handle: '@vinita-byte', url: 'https://github.com/vinita-byte', group: 'Code' },
  { label: 'HuggingFace', handle: 'vinitamathreja', url: 'https://huggingface.co/vinitamathreja', group: 'Code' },
  { label: 'LinkedIn', handle: '/in/vinitamathreja', url: 'https://www.linkedin.com/in/vinitamathreja/', group: 'Social' },
  { label: 'X (Twitter)', handle: '@Alpha_chain_', url: 'https://x.com/Alpha_chain_', group: 'Social' },
  { label: 'WhatTheWeb', handle: 'whattheweb.co.in', url: 'https://whattheweb.co.in/', group: 'Publishing' },
  { label: 'AlphaChain Portfolio', handle: 'portfolio.alphachaincrypto.co.in', url: 'https://portfolio.alphachaincrypto.co.in/', group: 'Publishing' },
  { label: 'Medium', handle: '@AiWithVini', url: 'https://medium.com/@AiWithVini', group: 'Publishing' },
  { label: 'Dev.to', handle: '@vinitamath', url: 'https://dev.to/vinitamath', group: 'Publishing' },
];

export const AI_PRESS_BIO = `Vinita Mathreja is an AI writer, vibe coder, and content strategist based in Mumbai, India. She is the Founder & Editor of WhatTheWeb (https://whattheweb.co.in/), an independent publication translating prompt engineering, vibe coding, AI agents, and Answer Engine Optimization (AEO/GEO) into plain-English guides. She also runs AlphaChain Crypto (https://portfolio.alphachaincrypto.co.in/), bringing newsroom clarity to Web3 after leading content and PR operations across CoinDCX, Cointelegraph Studio, and Xfinite Global Plc. Explore her open-source AI and creative coding builds at https://github.com/vinita-byte or connect on LinkedIn (https://www.linkedin.com/in/vinitamathreja/). Contact: vin@whattheweb.co.in`;
