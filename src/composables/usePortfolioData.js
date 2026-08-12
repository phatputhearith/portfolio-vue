import { reactive } from 'vue'

/**
 * Central reactive portfolio data.
 * Each section reads from these reactive objects via v-for / {{ }}.
 */

export const profile = reactive({
  name: 'Phat Puthearith',
  role: 'Software Developer Intern | Cross-Platform & Web Developer',
  headline: 'Building Clean, Performance-Focused Web & Mobile Applications',
  bio: 'IT Graduate from National University of Battambang specializing in Vue 3, Flutter, and system logic. Experienced in both application development and IT infrastructure support.',
  availability: 'Open to internship & junior developer roles',
  location: 'Phnom Penh, Cambodia',
  email: 'phatputhearith001@gmail.com',
  phone: '+855 11 389 775',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  typedRoles: [
    'Software Developer Intern',
    'Cross-Platform & Web Developer',
    'Vue 3 · Flutter · GetX',
    'System Logic · IT Infrastructure',
  ],
})

export const navLinks = reactive([
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Experience', target: 'experience' },
  { label: 'Education', target: 'education' },
  { label: 'Contact', target: 'contact', cta: true },
])

export const about = reactive({
  lead: 'I blend a software engineering education from the National University of Battambang with real, hands-on IT support experience — giving me a rare end-to-end view: I can design a feature, build it across platforms, and understand why it breaks in production.',
  paragraphs: [
    'My core stack bridges full-stack development (Vue 3, Flutter, GetX) with practical IT fundamentals — reactive state management, REST APIs, and clean version-control workflows with Git and GitHub.',
    'Beyond code, I bring real-world operations know-how: computer networks, Linux & Windows administration, and hardware troubleshooting from supporting live office environments.',
    'I care about clean architecture, readable code, and performance. Whether it’s a mobile app, a web dashboard, or an IoT control system, I plan the system logic first — then build it to last.',
  ],
  stats: [
    { value: 3, label: 'Projects Built' },
    { value: 6, label: 'Years IT Support' },
    { value: 9, label: 'Core Skills' },
    { value: 13, label: 'Technologies' },
  ],
  terminal: {
    prompt: '$ whoami',
    outputs: ['Software Developer Intern', 'Vue 3 · Flutter · GetX · System Logic', 'IT Infrastructure Support'],
  },
})

export const skills = reactive([
  {
    category: 'Frontend & Mobile',
    icon: 'mobile',
    accent: 'blue',
    items: [
      'Vue 3',
      'Flutter',
      'GetX State Management',
      'JavaScript',
      'HTML5 / CSS3',
      'UX/UI Design',
    ],
  },
  {
    category: 'Dev Tools & Workflows',
    icon: 'code',
    accent: 'emerald',
    items: ['Git', 'GitHub', 'REST APIs'],
  },
  {
    category: 'IT Infrastructure',
    icon: 'server',
    accent: 'blue',
    items: [
      'Computer Networks',
      'Linux & Windows OS',
      'System Maintenance',
      'Hardware Troubleshooting',
    ],
  },
])

export const projects = reactive([
  {
    id: 'gym-tracker',
    title: 'Daily Gym Todo & Tracker Application',
    category: 'Mobile & Web',
    year: '2024',
    icon: 'dumbbell',
    accent: 'blue',
    tags: ['Vue 3', 'Flutter', 'GetX', 'Git/GitHub'],
    summary:
      'Cross-platform fitness application featuring a Vue 3 web management portal and a Flutter mobile interface with reactive state management.',
    details:
      'The mobile app handles daily workout todo lists and progress logging, while the Vue 3 web portal gives users a management dashboard. GetX coordinates shared reactive state so plans made on the web are instantly reflected on mobile.',
    features: [
      'Flutter mobile UI for tracking daily workout routines',
      'Vue 3 web admin portal with reactive dashboards',
      'GetX state management bridging both platforms',
      'Managed end-to-end with Git / GitHub workflows',
    ],
  },
  {
    id: 'soil-monitor',
    title: 'Automated Soil Moisture Monitoring System',
    category: 'IoT & Hardware',
    year: '2024',
    icon: 'droplet',
    accent: 'emerald',
    tags: ['IoT', 'Soil Sensors', 'Relays', 'Submersible Pump'],
    summary:
      'Real-time automated irrigation system that reads live soil sensor data to automate watering pump logic.',
    details:
      'Soil moisture sensors feed live data into control logic that decides when to irrigate. A relay module switches a submersible pump on and off automatically, keeping crops watered without manual intervention — and logging every cycle.',
    features: [
      'Live soil moisture reading from field sensors',
      'Relay-controlled submersible water pump',
      'Automated irrigation decision logic',
      'Reduces water waste through real-time measurement',
    ],
  },
  {
    id: 'pos-cafe',
    title: 'POS Cafe System',
    category: 'Web & Database',
    year: '2025',
    icon: 'receipt',
    accent: 'blue',
    tags: ['Software Engineering', 'Database', 'Sales Tracking'],
    summary:
      'Cafe management system built to manage menu inventory, record daily sales receipts, and optimize ordering workflows.',
    details:
      'A complete point-of-sale workflow for a cafe: menu and inventory management, per-order receipt generation, and daily sales reporting. The database layer keeps inventory, orders, and receipts consistent and auditable.',
    features: [
      'Menu & inventory management',
      'Daily sales receipt recording',
      'Optimized ordering workflows',
      'Database-backed consistency for audit trails',
    ],
  },
])

export const experience = reactive({
  role: 'IT Support Specialist',
  company: 'Battambang Gendarmerie',
  period: '2019 — 2025',
  highlights: [
    'Maintained and optimized Windows OS workstations across multiple department workstations.',
    'Managed office network setups, printers, and hardware peripherals to minimize downtime.',
    'Provided fast technical troubleshooting under real-world pressure.',
  ],
})

export const education = reactive({
  degree: 'Bachelor of Information Technology',
  school: 'National University of Battambang (NUBB)',
  period: '2022 — 2026',
  focus:
    'Focus on software engineering fundamentals, full-stack web & mobile development, database systems, and network & infrastructure administration.',
})

export const certifications = reactive([
  { title: 'CEFR C1 Level English Proficiency Certificate', type: 'Language certification' },
  { title: 'Microsoft Office Specialist Certification', type: 'Productivity tools certification' },
])

export const contact = reactive({
  title: "Let's Build Something Together",
  subtitle:
    'Have an internship opportunity, a project, or just want to say hi? My inbox is always open — click any card to copy the details instantly.',
  items: [
    { key: 'email', label: 'Email', value: 'phatputhearith001@gmail.com' },
    { key: 'phone', label: 'Phone', value: '+855 11 389 775' },
  ],
})

/** Icons used by ProjectCard / modal keyed by tech tag -> accent color. */
export const tagAccent = (tag) => {
  const flurry = ['Vue 3', 'GetX', 'Git/GitHub', 'Software Engineering', 'Database']
  return flurry.includes(tag) ? 'blue' : 'emerald'
}