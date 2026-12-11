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
    logo: '/logos/cloud-odyssey.png',
    current: true,
    placeFull: 'Salesforce Consulting Partner, Bengaluru',
    when: 'May 2025 – Present',
    role: 'Associate Software Engineer, SFCC',
    text: 'Building and supporting enterprise storefronts on Salesforce Commerce Cloud for beYon by Titan, C. Krishniah Chetty, Khazana, Pothys Swarna Mahal and Manyavar: a two-week storefront revamp, OCAPI Job Services and OMS integrations, store locator pages, 100+ responsive pages and 30+ Page Designer components.',
  },
  {
    place: 'BITS Pilani',
    logo: '/logos/bits-pilani.svg',
    placeFull: 'Birla Institute of Technology and Science, Pilani',
    when: 'Pursuing',
    role: 'M.Tech, Artificial Intelligence & Machine Learning',
    text: 'Postgraduate study in artificial intelligence and machine learning, alongside full-time work.',
  },
  {
    place: 'VVIT',
    logo: '/logos/vvit.svg',
    placeFull: 'Vasireddy Venkatadri International Technological University',
    when: '2021 – 2025',
    role: 'B.Tech, Information Technology',
    text: 'Foundations in programming, data structures, databases and web development.',
  },
]

// Live storefronts. `shots` are real screenshots of the live site: home, listing (PLP) and product (PDP).
// Live storefronts (work at Cloud Odyssey). `shots` are real screenshots of the live site:
// listing (PLP), product (PDP) and home. The first entry is shown as the large featured card.
export const projects = [
  {
    name: 'C. Krishniah Chetty',
    highlight: 'OCAPI-based Job Services, OMS integration, storefront development and production support.',
    domain: 'ckcjewellers.com',
    url: 'https://www.ckcjewellers.com',
    category: 'Fine jewellery',
    text: 'Development and production support: OCAPI-based Job Services and OMS integration, PDP and PLP enhancements, Page Designer components and storefront customisations on SFRA.',
    built: [
      'Custom Job Services built on OCAPI, mainly for OMS integrations and out-of-the-box requirements',
      'OMS integration, including integration support and troubleshooting',
      'PDP and PLP development and enhancements',
      'Static page components and Page Designer components',
      'Storefront customisations on SFRA, including OTP login, My Account and checkout',
      'Production issues, bug fixes and ongoing storefront maintenance',
    ],
    stack: ['SFCC', 'SFRA', 'OCAPI', 'OMS', 'Page Designer'],
    shots: ['ckc-pdp', 'ckc-plp', 'ckc-home'],
  },
  {
    name: 'beYon by Titan',
    highlight: 'A major storefront revamp completed in two weeks with AI-assisted development, without compromising code quality or security.',
    domain: 'beyon.co.in',
    url: 'https://www.beyon.co.in',
    category: 'Lab-grown diamonds',
    text: 'A major storefront revamp delivered in two weeks: PLP, PDP, cart, checkout, login and header, built with GitHub Copilot and Claude Code and verified by architects and tech leads.',
    built: [
      'Major storefront revamp completed within two weeks, on the committed timeline',
      'Revamped PLP, PDP, Cart, Checkout, Login and Header',
      'Used GitHub Copilot and Claude Code throughout development',
      'Maintained code quality and security standards with minimal bugs',
      'Implementation reviewed and verified by architects and technical leads',
    ],
    stack: ['SFCC', 'SFRA', 'ISML', 'GitHub Copilot', 'Claude Code'],
    shots: ['beyon-plp', 'beyon-pdp', 'beyon-home'],
  },
  {
    name: 'Khazana Jewellery',
    highlight: 'OMS integration, store-related functionality, PDP development, Click & Collect and production support.',
    domain: 'khazanajewellery.com',
    url: 'https://www.khazanajewellery.com',
    category: 'Gold jewellery',
    text: 'OMS connectivity and custom Job Services, store locator pages, Click & Collect, PDP features and fixes, plus 25+ static pages and 30+ Page Designer components.',
    built: [
      'OMS connectivity and integration functionality',
      'Custom Job Services for integration requirements',
      'Store Locator, Store Listing and Store Detail pages',
      'Click & Collect functionality and related fixes',
      'PDP features, plus fixes for mini-cart and price-mismatch issues',
      '25+ static pages and 30+ reusable Page Designer components',
    ],
    stack: ['SFCC', 'SFRA', 'OCAPI', 'OMS', 'Click & Collect'],
    shots: ['khazana-plp', 'khazana-home'],
  },
  {
    name: 'Pothys Swarna Mahal',
    highlight: 'Mega menu development and the store locator, listing and detail page implementations.',
    domain: 'pothysswarnamahal.com',
    url: 'https://www.pothysswarnamahal.com',
    category: 'Gold & diamond',
    text: 'Storefront enhancements: the L1 and L2 mega menu and the complete store experience across the Store Locator, Store Listing and Store Detail pages.',
    built: [
      'L1 and L2 mega menu development and enhancement',
      'Complete Store Locator functionality',
      'Store Locator, Store Listing and Store Detail pages',
      'Storefront bug fixes and UI enhancements',
    ],
    stack: ['SFCC', 'SFRA', 'ISML', 'JavaScript'],
    shots: ['pothys-plp', 'pothys-pdp', 'pothys-home'],
  },
  {
    name: 'Manyavar & Mohey',
    highlight: 'Production support: issue analysis and resolution, storefront bug fixes and maintenance.',
    domain: 'manyavar.com',
    url: 'https://www.manyavar.com',
    category: 'Ethnic wear',
    text: 'Production support for one of India’s largest ethnic-wear brands: issue analysis and resolution, storefront bug fixes and ongoing maintenance.',
    built: [
      'Production issue analysis and resolution',
      'Storefront bug fixes',
      'Ongoing maintenance based on business requirements',
    ],
    stack: ['SFCC', 'SFRA', 'Production support'],
    shots: ['manyavar-pdp', 'manyavar-plp', 'manyavar-home'],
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
