import portfolioCommerce from '../assets/portfolio-commerce.jpg'
import portfolioFintech from '../assets/portfolio-fintech.jpg'
import portfolioAdvisory from '../assets/portfolio-advisory.jpg'
import portfolioArchitecture from '../assets/portfolio-architecture.jpg'
import portfolioCloud from '../assets/portfolio-cloud.jpg'
import portfolioSystem from '../assets/portfolio-system.jpg'

export interface ServiceItem {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  timeline: string
  iconName: 'blocks' | 'layers' | 'shopping' | 'gauge' | 'code' | 'shield'
}

export interface PortfolioProject {
  slug: string
  title: string
  client: string
  category: 'WordPress' | 'WooCommerce' | 'SaaS & Web Apps' | 'Design Systems'
  year: string
  image: string
  imageAlt: string
  summary: string
  challenge: string
  solution: string
  wpStack: string[]
  metrics: { label: string; value: string }[]
  liveUrlLabel: string
  featured: boolean
}

export interface TestimonialItem {
  id: string
  quote: string
  author: string
  role: string
  company: string
  projectType: string
  impactMetric: string
}

export interface ProcessStep {
  step: string
  title: string
  duration: string
  description: string
  artifacts: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export const STUDIO_STATS = [
  { value: '99/100', label: 'Avg. Lighthouse Performance' },
  { value: '140+', label: 'WordPress Launches' },
  { value: '+48%', label: 'Avg. Conversion Lift' },
  { value: '0.7s', label: 'Median LCP Speed' },
]

export const CAPABILITY_MARQUEE = [
  'Custom Gutenberg Blocks',
  'Elementor Pro Architecture',
  'High-Scale WooCommerce',
  'Core Web Vitals 99+',
  'Technical Schema & SEO',
  'Headless WP + React',
  'ACF & Custom Post Types',
  'WCAG AA Accessibility',
  'Enterprise Security Hardening',
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-wordpress',
    number: '01',
    title: 'Custom WordPress & Block Themes',
    tagline: 'Zero bloated templates—engineered from the ground up.',
    description:
      'Bespoke Full-Site Editing (FSE) themes and custom Gutenberg blocks built with clean PHP, ACF Pro, and modular design tokens so your marketing team publishes fast without breaking layouts.',
    deliverables: [
      'Custom Gutenberg Block Library',
      'ACF Pro & Custom Post Types',
      'Editorial Publishing Workflow',
      'Clean Semantic Markup',
    ],
    timeline: '4–6 weeks',
    iconName: 'blocks',
  },
  {
    id: 'elementor-systems',
    number: '02',
    title: 'Elementor Pro Design Systems',
    tagline: 'Pixel-accurate visual control without performance compromises.',
    description:
      'Global design kits, Flexbox/Grid container templates, and custom Elementor widgets tailored for rapid campaign landing pages while maintaining strict Core Web Vitals budgets.',
    deliverables: [
      'Global Typography & Color Tokens',
      'Reusable Section Templates',
      'Custom Dynamic Widgets',
      'Team Training & Loom Docs',
    ],
    timeline: '3–5 weeks',
    iconName: 'layers',
  },
  {
    id: 'woocommerce',
    number: '03',
    title: 'High-Converting WooCommerce',
    tagline: 'Frictionless product discovery and bespoke checkout flows.',
    description:
      'Conversion-focused WooCommerce storefronts featuring instant AJAX filtering, custom product configurators, subscription logic, and Stripe/Apple Pay checkout optimization.',
    deliverables: [
      'Custom PDP & Cart Drawers',
      'Checkout Conversion Audits',
      'ERP / CRM API Sync',
      'Subscription & Multi-Currency',
    ],
    timeline: '6–8 weeks',
    iconName: 'shopping',
  },
  {
    id: 'speed-seo',
    number: '04',
    title: 'Core Web Vitals & Technical SEO',
    tagline: 'Sub-second load times engineered to rank and convert.',
    description:
      'Deep performance refactoring, critical CSS extraction, asset offloading, clean URL architecture, and structured JSON-LD schema to capture high-intent organic search traffic.',
    deliverables: [
      '95+ Mobile Lighthouse Guarantee',
      'JSON-LD Schema Implementation',
      'Database & Asset Optimization',
      'Cloudflare Edge Caching',
    ],
    timeline: '2–3 weeks',
    iconName: 'gauge',
  },
  {
    id: 'headless-react',
    number: '05',
    title: 'Headless WordPress + React',
    tagline: 'Editorial CMS power paired with app-grade frontend speed.',
    description:
      'Decoupled architectures pairing WordPress GraphQL/REST content management with modern React and Vite/Next.js frontends for ultra-fast interactive product experiences.',
    deliverables: [
      'WPGraphQL Content Modeling',
      'React Interactive Frontend',
      'Incremental Static Rebuilds',
      'Edge CDN Deployment',
    ],
    timeline: '6–10 weeks',
    iconName: 'code',
  },
  {
    id: 'care-retainers',
    number: '06',
    title: 'WP Care, Security & Retainers',
    tagline: 'Proactive senior engineering on standby every month.',
    description:
      'Continuous uptime monitoring, staged plugin/core updates with visual regression checks, daily encrypted backups, and dedicated design-dev sprint hours for growing teams.',
    deliverables: [
      'Staging-First Update Pipeline',
      '24/7 Uptime & Malware Shield',
      'Monthly CRO Iterations',
      'Priority Slack Channel',
    ],
    timeline: 'Monthly',
    iconName: 'shield',
  },
]

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'aero-one-spatial-commerce',
    title: 'Aero One — Spatial Audio Flagship Store',
    client: 'Aero Acoustics',
    category: 'WooCommerce',
    year: '2026',
    image: portfolioCommerce,
    imageAlt: 'Aero One WooCommerce flagship storefront displayed on a laptop and tablet',
    summary:
      'A sleek black-and-white WooCommerce flagship featuring live finish switchers, spatial-audio previews, and a sub-second slide-out checkout.',
    challenge:
      'Aero Acoustics previously ran on a heavy multipurpose theme with a 4.6s mobile load time and a 68% cart abandonment rate during product drops.',
    solution:
      'We re-architected their store on a custom lightweight WooCommerce theme with native WebP asset pipelines, an interactive variant selector, and one-tap Apple Pay checkout.',
    wpStack: ['WooCommerce', 'Custom Block Theme', 'Stripe Express', 'Cloudflare APO'],
    metrics: [
      { label: 'Checkout Conversion', value: '+62%' },
      { label: 'Mobile LCP', value: '0.8s' },
      { label: 'Lighthouse Score', value: '99/100' },
    ],
    liveUrlLabel: 'aeroacoustics.example',
    featured: true,
  },
  {
    slug: 'velox-fintech-platform',
    title: 'Velox AI — Predictive Revenue Platform',
    client: 'Velox Financial',
    category: 'SaaS & Web Apps',
    year: '2026',
    image: portfolioFintech,
    imageAlt: 'Velox AI dark-mode analytics dashboard interface on glass tablet display',
    summary:
      'Headless WordPress marketing hub and interactive ROI forecasting portal designed for institutional finance teams.',
    challenge:
      'Velox needed a marketing engine where content editors could publish gated research daily while showcasing real-time interactive product telemetry.',
    solution:
      'We paired a structured WordPress editorial backend with custom React micro-apps, HubSpot lead routing, and electric-blue data visualization modules.',
    wpStack: ['Headless WordPress', 'React + TypeScript', 'WPGraphQL', 'HubSpot API'],
    metrics: [
      { label: 'Qualified Demos', value: '+94%' },
      { label: 'Organic Traffic', value: '3.2x' },
      { label: 'Time to Interactive', value: '0.9s' },
    ],
    liveUrlLabel: 'velox.finance.example',
    featured: true,
  },
  {
    slug: 'vale-advisory-corporate',
    title: 'Vale Advisory — Enterprise Consulting Hub',
    client: 'Vale Partners LLP',
    category: 'WordPress',
    year: '2025',
    image: portfolioAdvisory,
    imageAlt: 'Vale Advisory editorial WordPress website shown on an iMac workstation',
    summary:
      'An authoritative, editorial-first WordPress website built with custom Gutenberg blocks, case study filters, and frictionless partner booking.',
    challenge:
      'Vale’s partners struggled to publish insight briefs without developer intervention, and their legacy site lacked clear conversion paths for enterprise RFPs.',
    solution:
      'We crafted an Elementor Pro & ACF editorial system with 18 bespoke layout patterns, automated schema markup, and an integrated appointment scheduler.',
    wpStack: ['WordPress FSE', 'ACF Pro', 'Technical Schema', 'Calendly Embed'],
    metrics: [
      { label: 'RFP Inquiries', value: '+54%' },
      { label: 'Publishing Speed', value: '4x faster' },
      { label: 'SEO Visibility', value: '+118%' },
    ],
    liveUrlLabel: 'valeadvisory.example',
    featured: true,
  },
  {
    slug: 'studio-kern-architecture',
    title: 'Studio Kern — Architectural Portfolio',
    client: 'Studio Kern Berlin',
    category: 'WordPress',
    year: '2025',
    image: portfolioArchitecture,
    imageAlt: 'Studio Kern minimalist architectural website displayed on a MacBook Pro',
    summary:
      'Minimalist typographic showcase engineered for high-resolution architectural photography without sacrificing instant page transitions.',
    challenge:
      'Image-heavy architecture portfolios often crawl on mobile networks. Kern needed museum-grade imagery at blazing desktop and mobile speeds.',
    solution:
      'Implemented progressive AVIF/WebP image sets, custom CPT project taxonomies, and smooth view transitions inside a bespoke WordPress theme.',
    wpStack: ['Custom WP Theme', 'Custom Post Types', 'AVIF Pipeline', 'GSAP Motion'],
    metrics: [
      { label: 'Page Weight Cut', value: '-74%' },
      { label: 'Avg. Session Time', value: '4m 12s' },
      { label: 'Lighthouse Score', value: '98/100' },
    ],
    liveUrlLabel: 'studiokern.example',
    featured: false,
  },
  {
    slug: 'stratos-cloud-telemetry',
    title: 'Stratos — Edge Cloud Infrastructure',
    client: 'Stratos Systems',
    category: 'SaaS & Web Apps',
    year: '2026',
    image: portfolioCloud,
    imageAlt: 'Stratos edge telemetry monitoring web interface on dark studio display',
    summary:
      'Developer-focused WordPress documentation portal, pricing calculator, and interactive network latency explorer.',
    challenge:
      'Stratos needed to unify fragmented product docs, changelog releases, and enterprise pricing into one cohesive web presence.',
    solution:
      'Built a custom WordPress knowledge base with instant Algolia search, dynamic pricing calculators, and dark-mode technical UI components.',
    wpStack: ['WordPress Multisite', 'Algolia Search', 'REST API', 'Tailwind CSS'],
    metrics: [
      { label: 'Doc Search Success', value: '96%' },
      { label: 'Enterprise Signups', value: '+41%' },
      { label: 'Global TTFB', value: '48ms' },
    ],
    liveUrlLabel: 'stratos.cloud.example',
    featured: false,
  },
  {
    slug: 'nimbus-enterprise-design-system',
    title: 'Nimbus — Multi-Brand WordPress System',
    client: 'Nimbus Holdings',
    category: 'Design Systems',
    year: '2025',
    image: portfolioSystem,
    imageAlt: 'Nimbus enterprise design system tokens and component studio screen',
    summary:
      'A unified token-driven Figma and WordPress block library powering 11 regional marketing sites from one centralized design system.',
    challenge:
      'Managing 11 separate regional WordPress sites created visual drift, duplicated engineering work, and inconsistent accessibility compliance.',
    solution:
      'Engineered a WordPress Multisite block system synced to Figma design tokens, cutting new campaign microsite launches from 6 weeks to 4 days.',
    wpStack: ['WP Multisite', 'Design Tokens', 'Gutenberg SDK', 'WCAG AA Audit'],
    metrics: [
      { label: 'Launch Velocity', value: '8x faster' },
      { label: 'Component Reuse', value: '92%' },
      { label: 'Accessibility', value: '100/100' },
    ],
    liveUrlLabel: 'nimbus.design.example',
    featured: false,
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'WebNest Studio completely transformed how our marketing team operates in WordPress. We went from waiting two weeks on developers for a landing page to shipping high-converting campaigns in an afternoon—and our mobile Lighthouse score jumped from 51 to 99.',
    author: 'Elena Rostova',
    role: 'VP of Brand & Digital',
    company: 'Aero Acoustics',
    projectType: 'WooCommerce Flagship',
    impactMetric: '+62% Checkout Lift',
  },
  {
    id: 't2',
    quote:
      'Most agencies hand over a fragile Elementor site stacked with 30 plugins. WebNest engineered a clean, custom block architecture with sharp electric-blue UI discipline and technical SEO baked right into the foundation.',
    author: 'Marcus Vance',
    role: 'Co-Founder & CEO',
    company: 'Velox Financial',
    projectType: 'Headless WP + React',
    impactMetric: '3.2x Organic Growth',
  },
  {
    id: 't3',
    quote:
      'Their senior design sensibility shows in every pixel—from typographic hierarchy to subtle hover micro-interactions. Within 60 days of launching our new WordPress platform, inbound enterprise RFP requests rose by 54%.',
    author: 'Claire Beaumont',
    role: 'Managing Partner',
    company: 'Vale Partners LLP',
    projectType: 'Custom Block Theme',
    impactMetric: '+54% Enterprise Leads',
  },
  {
    id: 't4',
    quote:
      'Working with WebNest felt like adding two principal product designers and a staff WordPress engineer to our team. Communication was crisp, deadlines were met early, and post-launch support has been spotless.',
    author: 'Jonas Lindqvist',
    role: 'Principal Architect',
    company: 'Studio Kern Berlin',
    projectType: 'Editorial Portfolio',
    impactMetric: '98/100 Speed Score',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Audit, Strategy & Information Architecture',
    duration: 'Week 1',
    description:
      'We benchmark your existing site’s conversion leaks, Core Web Vitals, and search footprint, then map a crystal-clear sitemap and conversion funnel.',
    artifacts: ['Technical SEO & Speed Audit', 'Conversion Sitemap', 'Content Model Spec'],
  },
  {
    step: '02',
    title: 'Design System & Interactive Prototyping',
    duration: 'Weeks 2–3',
    description:
      'We craft a bespoke black, white, and brand-accent visual language in Figma—complete with responsive breakpoints, hover states, and modular block rules.',
    artifacts: ['Figma Component Library', 'Desktop & Mobile Prototypes', 'Motion Guidelines'],
  },
  {
    step: '03',
    title: 'Senior WordPress & Block Engineering',
    duration: 'Weeks 4–5',
    description:
      'Clean, plugin-light WordPress development using custom Gutenberg blocks, Elementor Pro containers, or headless React—with zero unused bloat.',
    artifacts: ['Staging Environment', 'Custom Blocks & ACF Fields', 'Accessible Semantic HTML'],
  },
  {
    step: '04',
    title: 'QA, Core Web Vitals Tuning & Launch',
    duration: 'Week 6',
    description:
      'Cross-device testing, 301 redirect mapping, JSON-LD schema verification, Cloudflare edge caching, and hands-on video training for your team.',
    artifacts: ['95+ Lighthouse Verification', '301 & Schema Checklist', 'Loom Editorial Handover'],
  },
]

export const FAQS: FaqItem[] = [
  {
    question: 'Do you build with Gutenberg (Full-Site Editing), Elementor Pro, or custom code?',
    answer:
      'We recommend the architecture that best fits your internal team. For maximum speed and editorial longevity, we favor custom Gutenberg block themes with ACF Pro. For marketing teams that want visual drag-and-drop campaign control, we build ultra-clean Elementor Pro design systems without heavy third-party add-on packs.',
  },
  {
    question: 'How fast will our new WordPress website load?',
    answer:
      'Every WebNest Studio build targets 95–100 on Google Lighthouse for Performance, Accessibility, Best Practices, and SEO—with median Largest Contentful Paint (LCP) under 0.9 seconds on mobile.',
  },
  {
    question: 'Can we edit all pages, case studies, and blog posts ourselves after launch?',
    answer:
      'Yes. Every site ships with an intuitive WordPress editor experience, locked design tokens so content changes never break spacing or mobile layouts, and a custom library of Loom walkthrough videos.',
  },
  {
    question: 'What is the typical timeline and investment for a WebNest Studio build?',
    answer:
      'Custom marketing websites typically take 4–6 weeks from kickoff to launch, while custom WooCommerce stores and headless platforms range from 6–10 weeks. Most engagements start at $5,000 for focused redesigns and $12,000–$35,000+ for full custom systems.',
  },
  {
    question: 'Do you handle SEO migration so we do not lose existing Google rankings?',
    answer:
      'Absolutely. We audit all indexed URLs before launch, implement exact 301 redirect rules, preserve or improve semantic heading structures, and deploy structured JSON-LD schema so your organic visibility grows cleanly.',
  },
]
