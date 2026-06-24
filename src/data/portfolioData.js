// ── Project images ──────────────────────────────────────────────────────────
import nlSqlImg      from '../assets/project-images/nl-sql.png'
import jobPortalImg  from '../assets/project-images/job-portal.png'
import notesImg      from '../assets/project-images/notes-manager.png'
import ngoImg        from '../assets/project-images/ngo-website.png'
import techverseImg  from '../assets/project-images/techverse.png'

// ── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: 'Kammara Bhavitha',
  firstName: 'Bhavitha',
  roles: [
    'Software Developer',
    'Full Stack Web Developer',
    'Java & Spring Boot Dev',
    'React.js Developer',
    'AI Enthusiast',
  ],
  tagline: 'Software Developer & Full Stack Web Developer',
  location: 'Rajampet, Andhra Pradesh, India',
  email: 'kammarabhavi63@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kammara-bhavitha-6452a8360/',
  github: 'https://github.com/bhavitha-111',
  resume: '/resume.pdf',
  heroDescription:
    'I am a Computer Science and Engineering undergraduate specializing in Artificial Intelligence with strong interest in Full Stack Web Development. I enjoy building responsive web applications, REST APIs, and database-driven systems using Java, Spring Boot, JavaScript, and modern web technologies.',
  aboutDescription: [
    'I am a Computer Science and Engineering student with a CGPA of 9.0. My primary interest is Full Stack Web Development. I have built multiple web applications including job portals, note management systems, NGO platforms, and AI-powered analytics tools.',
    'I enjoy learning new technologies and creating applications that provide real-world value — from REST API-driven backends with Spring Boot to modern React frontends and database-driven systems.',
  ],
  stats: [
    { value: '5+', label: 'Projects Built' },
    { value: '9.0', label: 'CGPA' },
    { value: '1', label: 'Hackathon Win' },
  ],
}

// ── Skills ───────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    id: 'programming',
    icon: '💻',
    name: 'Programming',
    skills: ['Java', 'Python', 'SQL', 'JavaScript'],
  },
  {
    id: 'frontend',
    icon: '🎨',
    name: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'],
  },
  {
    id: 'backend',
    icon: '⚙️',
    name: 'Backend',
    skills: ['Spring Boot', 'REST APIs', 'Spring Data JPA'],
  },
  {
    id: 'databases',
    icon: '🗄️',
    name: 'Databases',
    skills: ['MySQL', 'SQLite', 'Firebase'],
  },
  {
    id: 'tools',
    icon: '🛠️',
    name: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Netlify', 'Railway', 'Vercel'],
  },
]

// ── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    number: '01',
    title: 'NL-to-SQL Analytics Agent',
    description:
      'An AI-powered analytics platform that converts natural language questions into SQL queries, executes them safely, and visualizes results through interactive charts.',
    image: nlSqlImg,
    tech: ['Python', 'Streamlit', 'Gemini API', 'SQLite', 'Pandas', 'Plotly'],
    github: 'https://github.com/bhavitha-111/nl-to-sql-analytics-agent',
    demo: 'https://nl-to-sql-analytics.streamlit.app/',
  },
  {
    id: 2,
    number: '02',
    title: 'Job Portal Web Application',
    description:
      'A full-stack recruitment platform supporting user registration, authentication, job browsing, and application management with a clean, responsive interface.',
    image: jobPortalImg,
    tech: ['Java', 'Spring Boot', 'MySQL', 'HTML/CSS/JS', 'Railway', 'Netlify'],
    github: 'https://github.com/bhavitha-111/job-portal',
    demo: 'https://myjobportal-1.netlify.app/',
  },
  {
    id: 3,
    number: '03',
    title: 'Notes Manager Application',
    description:
      'A full-stack note management application supporting CRUD operations with a Spring Boot backend, MySQL database, and a REST API-driven frontend.',
    image: notesImg,
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'HTML/CSS/JS'],
    github: 'https://github.com/bhavitha-111/Notes_Manager',
    demo: 'https://notesmanager-1.netlify.app/',
  },
  {
    id: 4,
    number: '04',
    title: 'NGO Website',
    description:
      'A responsive NGO website featuring volunteer registration, project showcases, gallery management, and community engagement powered by React and Firebase.',
    image: ngoImg,
    tech: ['React.js', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/bhavitha-111/NGO-Website',
    demo: 'https://ngo-website-tau-weld.vercel.app',
  },
  {
    id: 5,
    number: '05',
    title: 'TechVerse 2026',
    description:
      'A futuristic techfest website featuring responsive layouts, interactive UI elements, and modern web design for an immersive event experience.',
    image: techverseImg,
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/bhavitha-111/Techverse',
    demo: 'https://techverse-alpha.vercel.app/',
  },
]

// ── Achievements ─────────────────────────────────────────────────────────────
export const achievement = {
  icon: '🏆',
  badge: '🎖️ Hackathon Winner',
  title: 'AIX Anantapur Police Hackathon',
  description:
    'Won first place with the Smart Bandobasth System — an intelligent solution for police force management and deployment planning.',
  project: 'Smart Bandobasth System',
}

export const certifications = [
  {
    id: 1,
    icon: '🤖',
    name: 'Mastering Generative AI and ChatGPT',
    issuer: 'GeeksforGeeks',
  },
  {
    id: 2,
    icon: '💼',
    name: 'Software Engineering Basics',
    issuer: 'IBM via edX',
  },
  {
    id: 3,
    icon: '🎓',
    name: 'Internship Certificate',
    issuer: 'Intern Certify',
  },
]

// ── Education ────────────────────────────────────────────────────────────────
export const education = {
  degree: 'B.Tech — Computer Science & Engineering (Artificial Intelligence)',
  college: 'Annamacharya Institute of Technology and Sciences, Rajampet',
  location: 'Rajampet, Andhra Pradesh, India',
  cgpa: '9.0 / 10.0',
  status: 'Pursuing',
}

// ── About highlights ─────────────────────────────────────────────────────────
export const highlights = [
  { icon: '🏆', label: 'Hackathon Winner', sub: 'AIX Anantapur Police' },
  { icon: '⚙️', label: 'Full Stack Dev',   sub: 'Java + React + Spring' },
  { icon: '🤖', label: 'AI Enthusiast',    sub: 'Gemini API, ML tools'  },
  { icon: '📚', label: '3 Certifications', sub: 'GfG, IBM, InternCertify' },
]
