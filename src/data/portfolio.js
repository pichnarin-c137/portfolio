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
  // The name in katakana, as the owner writes it. Sits under the Latin wordmark
  // in the hero masthead. Note that Japanese convention usually separates a
  // foreign given and family name with a middle dot — ナリン・ピッチ — rather
  // than a space; kept as written here because it is his name to spell.
  wordmarkJa: 'ナリン ピッチ',
  portrait: portraitUrl,
  portraitAlt: 'Narin Pich',
  role: 'Full Stack Developer',
  location: 'Phnom Penh, Cambodia',
  headline: 'I build the systems teams run their day on.',
  // The vertical mark beside the hero: 仕事 (shigoto) — "work".
  heroMark: '仕事',
  /**
   * What the hanko stamps. Katakana is the correct script for a non-Japanese
   * name, so this is a real transliteration rather than decoration.
   *
   * ナリン is the given name — the 落款 (rakkan) convention, an artist's seal on
   * their own work. A Japanese 認印, the everyday personal seal, would instead
   * carry the surname: ピッチ. Either is defensible here; swap the string and
   * SealMark re-sizes itself around whatever it gets.
   */
  seal: 'ナリン',
}

/**
 * Section markers, per DESIGN.md's "Language" rule: kanji is a typographic
 * device on markers only, always paired with its English equivalent, and never
 * carrying information a reader would lose by not reading it.
 *
 *   概要 gaiyō — overview      経歴 keireki — career history
 *   制作 seisaku — works       技術 gijutsu — skills
 *   連絡 renraku — contact     目次 mokuji — table of contents
 */
export const nav = {
  // Drives the fixed index rail on desktop and the footer index on mobile.
  // `en` is the accessible name; `kanji` is only ever the visible mark.
  index: { kanji: '目次', en: 'Index' },
  links: [
    { num: '一', kanji: '概要', en: 'About', href: '#about' },
    { num: '二', kanji: '経歴', en: 'Experience', href: '#experience' },
    { num: '三', kanji: '制作', en: 'Works', href: '#projects' },
    { num: '四', kanji: '技術', en: 'Skills', href: '#skills' },
    { num: '五', kanji: '連絡', en: 'Contact', href: '#contact' },
  ],
}

export const about = {
  label: { num: '一', kanji: '概要', en: 'About' },
  /**
   * Three rules hold this copy down.
   *
   * 1. Say nothing the page already says. The name is the hero masthead; role,
   *    city, degree and stack are the hero standfirst; the work has its own
   *    section; "open to roles" is the Contact heading.
   * 2. Claim nothing that did not happen. No "shipped", no "launched", no "used
   *    by" — the Checkinme role is the only work that reached real users, and it
   *    says so itself under Experience. This section stays on outlook, which is
   *    always true, rather than on outcomes, which have to be earned.
   * 3. No jargon. Not "data models", "APIs", "end to end" or "the stack" — a
   *    hiring manager reading twenty of these should catch the point in one pass.
   */
  paragraphs: [
    "I started out teaching code to students who'd never written a line. Explaining something clearly and building it well come down to the same thing understanding the whole of it. That's why I work both sides: the part people see and the part they don't.",
    'I care most about the boring parts: work that behaves the same way every time, and screens nobody has to figure out.',
  ],
}

export const experience = {
  label: { num: '二', kanji: '経歴', en: 'Experience' },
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
  label: { num: '三', kanji: '制作', en: 'Selected Works' },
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
      // Set `status` on any project to stamp a vermilion tag on its panel.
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
 * so none are invented here. Fill any `level` in and the vermilion tag appears
 * on that row automatically.
 */
export const skills = {
  label: { num: '四', kanji: '技術', en: 'Skills' },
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
        { name: 'Flutter', level: ''},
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

/**
 * The closing block: a compose panel, a status column, and the page's sign-off.
 *
 * Nothing here is submitted anywhere. `send` assembles a `mailto:` link and
 * hands it to the reader's own mail client, so no message ever passes through a
 * server and there is no form endpoint to maintain or secure.
 */
export const contact = {
  label: { num: '五', kanji: '連絡', en: 'Contact' },
  address: 'pichnarin893@gmail.com',
  subjectPlaceholder: 'what this is about',
  messagePlaceholder: 'say hello',
  sendHint: 'opens in your own mail client',
  // The square beside this goes vermilion while `available` is true.
  status: { available: true, label: 'open to work' },
  // An IANA zone, not a fixed offset — the clock stays correct through any DST
  // change wherever this is pointed.
  timezone: 'Asia/Phnom_Penh',
  place: 'Phnom Penh',
  ja: 'お気軽にご連絡ください',
  /**
   * Any entry with an empty `href` is skipped at render, so an unfilled slot
   * costs nothing and shows nothing. Drop your URLs in to switch them on.
   */
  links: [
    { label: 'email', href: 'mailto:pichnarin893@gmail.com' },
    { label: 'github', href: 'https://github.com/pichnarin-c137' },
    { label: 'telegram', href: '' },
    { label: 'linkedin', href: '' },
  ],
}

export const footer = {
  // Outbound links moved into `contact.links` when the footer was folded into
  // the closing block; there is one list now rather than two that drifted apart.
  copyright: `© ${new Date().getFullYear()} Narin Pich`,
}
