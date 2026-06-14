import { Project, Experience, Skill, Education } from '../types';

export const personalInfo = {
  name: 'Aditi Choudhary',
  title: 'Frontend Software Engineer',
  subtitle: 'React | TypeScript | Redux | Modern Web Development',
  location: 'Liverpool L1 6DZ, United Kingdom',
  email: 'choudharyaditi409@gmail.com',
  phone: '+44 7741890485',
  linkedin: 'linkedin.com/in/aditi-choudhary-699513190',
  github: 'github.com/Aditi9898',
  summary: `Frontend Software Engineer with 3.5 years of commercial experience developing enterprise web applications using React, JavaScript, Redux and REST APIs at Amdocs. Recently completed MSc Advanced Computer Science in the UK. Experienced in Agile development, debugging, application modernization and cross-functional collaboration. Seeking Frontend Engineer or Software Engineer roles across the UK.`,
};

export const stats = [
  { label: 'Years Experience', value: 3.5, suffix: '+' },
  { label: 'Production Issues Resolved', value: 100, suffix: '+' },
  { label: 'Users Impacted', value: 50, suffix: 'K+' },
  { label: 'Page Load Improvement', value: 30, suffix: '%' },
];

export const skills: Skill[] = [
  { name: 'React.js', level: 95, category: 'Frontend' },
  { name: 'JavaScript (ES6)', level: 95, category: 'Languages' },
  { name: 'TypeScript', level: 90, category: 'Languages' },
  { name: 'Redux', level: 90, category: 'Frontend' },
  { name: 'HTML5/CSS3', level: 95, category: 'Frontend' },
  { name: 'Responsive Design', level: 90, category: 'Frontend' },
  { name: 'SCSS/CSS', level: 85, category: 'Frontend' },
  { name: 'Node.js', level: 75, category: 'Backend' },
  { name: 'REST APIs', level: 90, category: 'Backend' },
  { name: 'SQL', level: 80, category: 'Database' },
  { name: 'MongoDB', level: 70, category: 'Database' },
  { name: 'Jest/Mocha', level: 85, category: 'Testing' },
  { name: 'AWS', level: 65, category: 'Cloud' },
  { name: 'Docker', level: 70, category: 'DevOps' },
  { name: 'Git/GitHub', level: 90, category: 'Tools' },
  { name: 'Webpack', level: 80, category: 'Tools' },
  { name: 'Agile/Scrum', level: 90, category: 'Process' },
  { name: 'CI/CD', level: 75, category: 'Process' },
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Software Developer',
    company: 'Amdocs',
    location: 'India',
    duration: 'Aug 2021 – Nov 2024',
    type: 'Full-time',
    achievements: [
      'Developed and maintained enterprise-level applications using JavaScript, React, Redux, HTML, and CSS',
      'Collaborated with Agile teams across the full software development lifecycle',
      'Improved legacy application functionality by debugging and modernizing codebases',
      'Resolved 100+ production issues and application defects, improving system stability',
      'Developed React-based customer management modules used by 50,000+ telecom users',
      'Reduced page load times by 30% through component optimization and state management improvements',
      'Participated in code reviews, testing, and troubleshooting to improve software reliability',
    ],
    technologies: ['React', 'Redux', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'REST APIs', 'Jest', 'Agile', 'cypress','CI/CD', 'Jenkins', 'Deployment'],
  },
  {
    id: 2,
    role: 'Customer Service Associate',
    company: 'Soho Coffee Co.',
    location: 'Liverpool, UK',
    duration: 'May 2025 – March 2026',
    type: 'Part-time',
    achievements: [
      'Delivered high-quality customer service in a fast-paced environment',
      'Managed POS transactions and customer interactions efficiently under pressure',
      'Strengthened communication, teamwork, and problem-solving abilities',
    ],
    technologies: ['Customer Service', 'POS Systems', 'Team Collaboration'],
  },
  {
    id: 3,
    role: 'AI-Assisted Frontend Development Practicum',
    company: 'Mayerfeld Consulting',
    location: 'Remote',
    duration: 'June 2026 – Present',
    type: 'Professional Development',
    achievements: [
      'Building modern web applications using AI-assisted development workflows',
      'Utilizing tools including Cursor, Claude, and v0 to accelerate development',
      'Applying modern frontend engineering practices to real-world projects',
      'Gaining practical experience in deployment, hosting, and production workflows',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'AI Tools', 'Deployment'],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Project Spaceship',
    description: 'An interactive web application featuring reusable component architecture, responsive design for desktop and mobile, and modern frontend practices for optimal maintainability and user experience.',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
    githubUrl: 'https://github.com/Aditi9898/Project-Spaceship',
    category: 'Frontend',
  },
  {
    id: 2,
    title: 'Accessible Banking Application For Elderly',
    description: 'React-based customer management system serving 50,000+ telecom users with optimized state management, component architecture, and 30% improved page load performance.',
    technologies: ['React', 'Redux', 'JavaScript', 'REST APIs', 'Agile'],
    githubUrl: 'https://github.com/Aditi9898/Accessible-Banking-App',
    category: 'Web Application',
  },
];

export const education: Education[] = [
  {
    degree: 'MSc Advanced Computer Science',
    school: 'University of Chester',
    duration: '2025 – 2026',
    details: 'Specialized in modern software engineering practices and advanced computing concepts',
  },
  {
    degree: 'Bachelor of Technology',
    school: 'Guru Gobind Singh Indraprastha University',
    duration: '2017 – 2021',
    details: 'Computer Science and Engineering fundamentals',
  },
];

export const certifications = [
  'DeepLearning.AI Course Certificate',
  'C++ Programming Certificate – DUCAT',
];

export const achievements = [
  'Earned coding and problem-solving badges on HackerRank',
  'Contributed to debugging and software optimization initiatives',
  'Recognized for strong technical and collaborative performance',
];

export const navItems = [
  { label: 'About', target: 'about' },
  { label: 'Experience', target: 'experience' },
  { label: 'Projects', target: 'projects' },
  { label: 'Skills', target: 'skills' },
  { label: 'Education', target: 'education' },
  { label: 'Contact', target: 'contact' },
];
