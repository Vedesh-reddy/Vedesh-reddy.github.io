// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Vedesh Reddy',
  fullName: 'Vedesh Reddy Janga',
  role: 'Software Engineer',
  email: 'jangavedeshreddy@gmail.com',
  github: 'https://github.com/Vedesh-reddy',
  githubHandle: 'Vedesh-reddy',
  // Paste your LinkedIn profile URL here to show LinkedIn links across the site.
  linkedin: 'https://www.linkedin.com/in/vedeshreddyy/',
  resume: '/Vedesh-Reddy-Janga-Resume.pdf',
  photo: '/vedesh.webp',
}

export const certification = {
  issuer: 'Salesforce Certified',
  title: 'B2C Commerce Developer',
  badge: '/cert/b2c-commerce-developer.png',
  certificate: '/cert/Salesforce-B2C-Commerce-Developer-Certificate.pdf',
  issued: 'Nov 2026',
  credentialId: '8364213',
  verifyUrl: 'https://sforce.co/verifycerts',
}

// `id` must match a section id on the page (used for the active nav pill).
export const navLeft = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Service', id: 'services' },
]
export const navRight = [
  { label: 'Experience', id: 'experience' },
  { label: 'Work', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

export const aboutSkills = ['Salesforce Commerce Cloud', 'SFRA', 'Custom Cartridges', 'React.js', 'Node.js', 'JavaScript (ES6+)', 'REST / SOAP', 'OAuth 2.0']

export const marquee = ['Salesforce Commerce Cloud', 'SFRA Cartridges', 'React.js', 'Node.js', 'Page Designer', 'Claude Code', 'REST APIs', 'Checkout Flows', 'GitHub Copilot', 'Payment Gateways']

export const services = [
  {
    title: 'Commerce Storefronts',
    text: 'Responsive SFCC / SFRA storefronts with ISML templates and reusable Page Designer components.',
    mock: 'store',
  },
  {
    title: 'Full-Stack Web Apps',
    text: 'React frontends and Node.js / Express backends with auth, databases and clean APIs.',
    mock: 'code',
  },
  {
    title: 'APIs & Integrations',
    text: 'Payment gateways, OTP login, inventory sync and third-party services over REST, SOAP and OAuth 2.0.',
    mock: 'api',
  },
]

export const experience = [
  {
    place: 'Cloud Odyssey',
    current: true,
    placeFull: 'Salesforce Consulting Partner, Bengaluru',
    when: 'May 2025 – Present',
    role: 'Associate Software Engineer, SFCC',
    text: 'Building and supporting enterprise storefronts on Salesforce Commerce Cloud for brands like Manyavar, beYon, C. Krishniah Chetty, Pothys Swarna Mahal and Khazana: 100+ responsive pages, 30+ Page Designer components, checkout, payments and integrations.',
  },
  {
    place: 'BITS Pilani',
    placeFull: 'Birla Institute of Technology and Science, Pilani',
    when: 'Pursuing',
    role: 'M.Tech, Artificial Intelligence & Machine Learning',
    text: 'Postgraduate study in artificial intelligence and machine learning, alongside full-time work.',
  },
  {
    place: 'VVIT',
    placeFull: 'Vasireddy Venkatadri International Technological University',
    when: '2021 – 2025',
    role: 'B.Tech, Information Technology',
    text: 'Foundations in programming, data structures, databases and web development.',
  },
]

// Live storefronts. `shots` are real screenshots of the live site: home, listing (PLP) and product (PDP).
export const projects = [
  {
    name: 'C. Krishniah Chetty',
    built: [
      'Secure login with OTP-based authentication',
      'My Account modules and a customised checkout',
      'Abandoned-cart workflows',
      'Payment gateway and third-party integrations over REST, SOAP and OAuth 2.0',
      'Scheduled jobs for recurring commerce operations',
    ],
    domain: 'ckcjewellers.com',
    url: 'https://www.ckcjewellers.com',
    category: 'Fine jewellery',
    accent: '#111827',
    text: 'OTP sign-in, My Account, customised checkout and abandoned-cart workflows, plus payment and third-party integrations over REST, SOAP and OAuth 2.0.',
    stack: ['SFCC', 'SFRA', 'ISML', 'REST/SOAP', 'OAuth 2.0'],
    shots: ['ckc-pdp', 'ckc-plp', 'ckc-home'],
  },
  {
    name: 'Manyavar & Mohey',
    built: [
      'Storefront feature work on Salesforce Commerce Cloud (SFRA)',
      'Listing and product page development',
      'Page Designer content components',
      'Bug fixes and production support',
    ],
    domain: 'manyavar.com',
    url: 'https://www.manyavar.com',
    category: 'Ethnic wear',
    accent: '#c2410c',
    text: 'One of India’s largest ethnic-wear brands. SFCC development on the storefront across listing, product and checkout journeys.',
    stack: ['SFCC', 'SFRA', 'ISML', 'JavaScript', 'Page Designer'],
    shots: ['manyavar-pdp', 'manyavar-plp', 'manyavar-home'],
  },
  {
    name: 'beYon by Titan',
    built: [
      'Storefront feature work on Salesforce Commerce Cloud (SFRA)',
      'Product listing and product detail page work',
      'Fixes and production support',
    ],
    domain: 'beyon.co.in',
    url: 'https://www.beyon.co.in',
    category: 'Lab-grown diamonds',
    accent: '#b91c1c',
    text: 'Titan’s lab-grown diamond jewellery brand. Storefront features and fixes on SFCC, from product listing to product detail.',
    stack: ['SFCC', 'SFRA', 'ISML', 'JavaScript'],
    shots: ['beyon-plp', 'beyon-pdp', 'beyon-home'],
  },
  {
    name: 'Pothys Swarna Mahal',
    built: [
      'Responsive storefront templates and ISML components',
      'Page Designer modules',
      'Controllers, middleware and hooks for checkout and order processing',
      'Scheduled jobs, REST/SOAP integrations and payment workflows',
    ],
    domain: 'pothysswarnamahal.com',
    url: 'https://www.pothysswarnamahal.com',
    category: 'Gold & diamond',
    accent: '#7f1d1d',
    text: 'End to end: storefront templates, ISML components and Page Designer modules, plus controllers, hooks and jobs for checkout, orders and payments.',
    stack: ['SFCC', 'SFRA', 'Page Designer', 'Jobs', 'Payments'],
    shots: ['pothys-plp', 'pothys-pdp', 'pothys-home'],
  },
  {
    name: 'Khazana Jewellery',
    built: [
      '25+ responsive static pages',
      '30+ reusable Page Designer components',
      'Dynamic site pages and backend workflows',
      'Custom integrations and content-delivery performance tuning',
    ],
    domain: 'khazanajewellery.com',
    url: 'https://www.khazanajewellery.com',
    category: 'Gold jewellery',
    accent: '#991b1b',
    text: '25+ responsive static pages and 30+ reusable Page Designer components, dynamic pages, backend workflows and custom integrations.',
    stack: ['SFCC', 'SFRA', 'Page Designer', 'Business Manager'],
    shots: ['khazana-plp', 'khazana-home'],
  },
]

// Open-source SFCC/SFRA cartridges on GitHub (github.com/Vedesh-reddy).
export const cartridges = [
  { name: 'Smart Commerce', repo: 'sfcc-smart-commerce', icon: 'spark', text: 'Email-code login, price history, price-drop and back-in-stock alerts, compare, click & collect and price lock.' },
  { name: 'Seller Central', repo: 'sfcc-seller-central', icon: 'store', text: 'Marketplace: seller onboarding, offers with a buy box, “Sold by” in cart, commissions and settlements.' },
  { name: 'Smart Wallet', repo: 'sfcc-smart-wallet', icon: 'wallet', text: 'Stored-value wallet with split payments, holds, step-up codes and a double-entry ledger.' },
  { name: 'Prime Membership', repo: 'sfcc-prime-membership', icon: 'crown', text: 'Paid annual plans with prorated upgrades, member pricing, free shipping and early access.' },
  { name: 'Loyalty Program', repo: 'sfcc-loyalty-program', icon: 'star', text: 'Points on delivered orders, checkout redemption, Silver/Gold/Platinum tiers and FIFO expiry.' },
  { name: 'Storefront Analytics', repo: 'sfcc-storefront-analytics', icon: 'chart', text: 'Native beacons, checkout funnel, exactly-once order reconciliation and Business Manager reports.' },
  { name: 'Social Gifting', repo: 'sfcc-social-gifting', icon: 'gift', text: 'Event registries with double-gift protection, polls, collaborators and group gifts.' },
  { name: 'Rentals', repo: 'sfcc-rentals', icon: 'calendar', text: 'Rent pieces for 3, 5 or 7 days with unit calendars, cleaning buffers and deposits.' },
  { name: 'Lucky Draw', repo: 'sfcc-lucky-draw', icon: 'ticket', text: 'Verifiable draws with committed seeds, entry snapshots, winner checks and coupon prizes.' },
  { name: 'Affiliate & Referrals', repo: 'sfcc-affiliate-product', icon: 'link', text: 'Affiliate codes, share links, referral attribution and single-use reward vouchers.' },
  { name: 'Custom Wishlist', repo: 'sfcc-custom-wishlist', icon: 'heart', text: 'Scheduled price-drop checks, email alerts and a post-login wishlist popup.' },
  { name: 'Chat Widget', repo: 'sfcc-chat-widget', icon: 'chat', text: 'Shopping assistant for catalog, cart, account, checkout and order reviews in one widget.' },
  { name: 'Product Reviews', repo: 'sfcc-reviews-cartridge', icon: 'review', text: 'Ratings, authenticated submissions and Business Manager moderation.' },
  { name: 'SFRA Reference Store', repo: 'SFCC-RefArch', icon: 'layers', text: 'Full SFRA storefront wiring several of these cartridges together.' },
]

export const aiTools = [
  { logo: 'claude', name: 'Claude Code', text: 'Agentic coding in the terminal. I built and published sfcc-skills, a Claude Code plugin for B2C Commerce and the b2c CLI.', link: 'https://github.com/Vedesh-reddy/sfcc-skills', linkLabel: 'See sfcc-skills' },
  { logo: 'openai', name: 'OpenAI Codex', text: 'Delegating refactors, tests and code reviews to a cloud coding agent.' },
  { logo: 'copilot', name: 'GitHub Copilot', text: 'Inline completions and chat in VS Code for everyday JavaScript and ISML.' },
]

// Orbit rings around Salesforce Commerce Cloud: inner = core web stack, outer = data and tooling.
export const techOrbit = {
  inner: [
    { logo: 'javascript', name: 'JavaScript' },
    { logo: 'react', name: 'React' },
    { logo: 'node', name: 'Node.js' },
    { logo: 'express', name: 'Express' },
    { logo: 'html5', name: 'HTML5' },
    { logo: 'css', name: 'CSS3' },
  ],
  outer: [
    { logo: 'mongodb', name: 'MongoDB' },
    { logo: 'sass', name: 'SCSS' },
    { logo: 'mysql', name: 'MySQL' },
    { logo: 'jquery', name: 'jQuery' },
    { logo: 'git', name: 'Git' },
    { logo: 'bootstrap', name: 'Bootstrap' },
    { logo: 'github', name: 'GitHub' },
    { logo: 'mongoose', name: 'Mongoose' },
    { logo: 'postman', name: 'Postman' },
    { logo: 'java', name: 'Java' },
    { logo: 'vscode', name: 'VS Code' },
    { logo: 'bitbucket', name: 'Bitbucket' },
  ],
}

export const sfccSkills = ['SFRA', 'ISML', 'Controllers', 'Middleware', 'Hooks', 'Jobs', 'Custom Objects', 'OCAPI', 'SCAPI', 'Page Designer', 'Business Manager', 'Search Indexing']

export const highlights = [
  { icon: 'shield', text: 'Salesforce Certified B2C Commerce Developer' },
  { icon: 'store', text: '5 Live Storefronts' },
  { icon: 'code', text: '13 Open-Source Cartridges' },
]

export const whyStats = [
  { value: '5', label: 'Live Storefronts' },
  { value: '13', label: 'Custom Cartridges' },
  { value: '100+', label: 'Pages Delivered' },
]
