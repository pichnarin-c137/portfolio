/**
 * All site content lives here.
 *
 * Every string rendered anywhere on the portfolio comes from this file, so you
 * can rewrite copy, add a project, or reorder experience without opening a
 * single component. Facts are transcribed from Narin_Pich_Resume.pdf.
 */

// Imported rather than referenced from public/ so Vite fingerprints the file
// and rewrites the URL correctly under the relative `base` used for subpath
// deploys (e.g. GitHub Pages).
import portraitUrl from '../assets/portrait.jpg'

export const profile = {
  name: 'Narin Pich',
  wordmark: 'NARIN PICH',
  portrait: portraitUrl,
  portraitAlt: 'Narin Pich',
  role: 'Full Stack Developer',
  location: 'Phnom Penh, Cambodia',
  headline: 'I build the systems teams run their day on.',
  standfirst:
    'Full stack developer in Phnom Penh working across Laravel, Vue, Node, and Spring Boot. Computer Science at CADT. Currently open to full-stack roles.',
}

export const nav = {
  links: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
  ],
  cta: { label: 'Contact', href: '#contact' },
}

export const about = {
  label: '01 / About',
  paragraphs: [
    "I'm Narin Pich, a full stack developer based in Phnom Penh and a Computer Science student at the Cambodia Academy of Digital Technology. I started out teaching basic programming to high school students who had never written a line of code, and found that explaining a system clearly and building one well demand the same thing: understanding it end to end. That instinct pulled me across the stack rather than into one half of it.",
    "Since then I've shipped attendance platforms, booking systems with live payment integration, and internal onboarding tooling — work that runs from the database schema through the REST API to the screen a person actually uses. I'm at home in Laravel and Vue, Node and Express, Spring Boot and Java, and I care most about the unglamorous parts: clean data models, APIs that behave predictably, and interfaces that don't make people think.",
    "I'm currently open to full-stack roles.",
  ],
}

export const experience = {
  label: '02 / Experience',
  roles: [
    {
      title: 'Full Stack Developer',
      organisation: 'Asia L&E (Checkinme)',
      location: 'Phnom Penh',
      period: 'Jan 2026 — May 2026',
      bullets: [
        'Built full-stack features for Checkinme, an attendance and check-in platform, taking work from internal tooling through to staging and client release.',
        'Developed an AI agent chatbot used internally, then prepared and staged it for release to client users.',
        'Worked across frontend and backend to ship features used by real client teams.',
      ],
    },
    {
      title: 'Full Stack Developer',
      organisation: 'Ang Soeng Languages School',
      location: 'Phnom Penh',
      period: 'May 2024 — Jul 2024',
      bullets: [
        'Built a mobile application for teachers and parents to record attendance and track student progress.',
        'Developed the backend with Node.js, Express, and PostgreSQL to support attendance and student tracking features.',
        'Integrated the mobile app with the backend through REST APIs to keep teacher and parent data in sync.',
      ],
    },
    {
      title: 'ICT Trainer (Volunteer)',
      organisation: 'Coding Hero — Hun Sen Mongkol Borey High School',
      location: 'Banteay Meanchey',
      period: 'Aug 2023 — Sep 2023',
      bullets: [
        'Taught basic coding from scratch to grade 7–12 high school students.',
        'Broke down programming concepts into beginner-friendly lessons for students with no prior experience.',
      ],
    },
  ],
  education: {
    heading: 'Education',
    institution: 'Cambodia Academy of Digital Technology (CADT)',
    qualification: 'Bachelor of Computer Science, Specialization in Software Engineering',
    location: 'Phnom Penh',
    period: '2023 — 2027',
  },
}

/**
 * `year` is intentionally blank — the resume dates no project, and guessing
 * would put a claim on the page that nothing backs. Fill one in and it replaces
 * the index number at the top of that project's panel.
 */
export const projects = {
  label: '03 / Selected Projects',
  items: [
    {
      name: 'Customer Onboarding Management System',
      kind: 'Defense Thesis Project',
      year: '',
      summary:
        'An internal onboarding tool that takes over after a CRM deal closes, guiding salespeople and trainers through the steps to get each new customer set up and trained on the software.',
      detail:
        'Built both the API and the frontend, covering the full onboarding workflow from CRM handoff to completion, and centralized the process into one system so the team could track every customer’s setup and training progress in a single place.',
      stack: ['Laravel', 'Vue', 'PostgreSQL', 'Redis'],
    },
    {
      name: 'NatJoub',
      kind: 'Capstone Project',
      year: '',
      summary:
        'A café and meeting room booking platform with integrated ABA QR payment, handling end-to-end transactions inside the app.',
      detail:
        'Integrated a third-party payment provider into the booking flow and implemented booking, payment, and backend logic end to end behind REST APIs.',
      stack: ['Node.js', 'Express', 'PostgreSQL'],
    },
    {
      name: 'Payroll System',
      kind: 'Freelance Project',
      year: '',
      // Set `status` on any project to show a burgundy tag in its panel.
      status: 'In Progress',
      // Deliberately says only what is certain. Replace `summary` with what the
      // system actually handles (pay runs, deductions, payslips, tax reporting —
      // whichever apply) once you want the detail public.
      summary: 'A payroll system being built for a freelance client, currently in active development.',
      detail: 'Next.js on the front, a NestJS API behind it, and PostgreSQL holding the data.',
      stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    },
  ],
}

/**
 * `level` is intentionally blank. The original mockup printed proficiency tags
 * ("Expert", "Advanced") beside each skill; the resume claims no such levels,
 * so none are invented here. Fill any `level` in and the burgundy tag appears
 * on that row automatically.
 */
export const skills = {
  label: '04 / Technical Arsenal',
  groups: [
    {
      heading: 'Languages',
      items: [
        { name: 'JavaScript', level: '' },
        { name: 'PHP', level: '' },
        { name: 'Java', level: '' },
        { name: 'SQL', level: '' },
      ],
    },
    {
      heading: 'Backend',
      items: [
        { name: 'Express', level: '' },
        { name: 'Laravel', level: '' },
        { name: 'Spring Boot', level: '' },
        { name: 'PostgreSQL', level: '' },
        { name: 'MySQL', level: '' },
        { name: 'REST APIs', level: '' },
        { name: 'WebSocket', level: '' },
      ],
    },
    {
      heading: 'Frontend',
      items: [
        { name: 'Vue', level: '' },
        { name: 'Blade', level: '' },
      ],
    },
    {
      heading: 'Tools & Other',
      items: [
        { name: 'Git / GitHub', level: '' },
        { name: 'GitHub Actions', level: '' },
        { name: 'Docker', level: '' },
        { name: 'CI/CD', level: '' },
      ],
    },
  ],
}

export const contact = {
  label: '05 / Contact',
  heading: 'Open to full-stack roles.',
  blurb:
    'The fastest way to reach me is email. I read everything and reply to anything with a real question in it.',
  channels: [
    { label: 'Email', value: 'pichnarin893@gmail.com', href: 'mailto:[EMAIL_ADDRESS]' },
    { label: 'Phone', value: '096 811 0770', href: 'tel:+855968110770' },
    {
      label: 'GitHub',
      value: 'github.com/pichnarin-c137',
      href: 'https://github.com/pichnarin-c137',
    },
    { label: 'Location', value: 'Phnom Penh, Cambodia', href: null },
  ],
}

export const footer = {
  // Add { label: 'Résumé', href: './Narin_Pich_Resume.pdf' } once the PDF is
  // copied into the public/ folder.
  links: [
    { label: 'GitHub', href: 'https://github.com/pichnarin' },
    { label: 'Email', href: 'mailto:pichnarin893@gmail.com' },
  ],
  copyright: `© ${new Date().getFullYear()} Narin Pich`,
}
