import { PersonalInfo, ProjectItem, StackItem, MilestoneItem } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Shreeharsha N. L.',
  mark: 'Shreeharsha',
  role: 'Software engineer',
  institution: 'The National Institute of Engineering (NIE), Mysuru',
  degree: 'B.E. Information Science & Engineering',
  graduationYear: '2027',
  cgpa: '8.66',
  location: 'Mysuru, India',
  heroNote: 'I build full-stack web apps, applied AI tools, and edge backends.',
  availability: 'B.E. ISE at NIE Mysuru · Open to internships.',
  aboutStatement:
    'I’m Shreeharsha N. L., an Information Science student at NIE Mysuru. I design and build web applications, REST APIs, and applied AI tools end to end.',
  social: {
    github: 'https://github.com/ShreeharshaNL',
    linkedin: 'https://www.linkedin.com/in/shreeharsha-n-l-273101239',
    email: 'shreeharsha2027@gmail.com',
    resumeUrl: 'https://resume.shreeharsha.online',
    minecraftUrl: 'https://minecraft.shreeharsha.online',
  },
};

export const projectsData: ProjectItem[] = [
  {
    id: 'legallens',
    title: 'LegalLens',
    sector: 'AI legal assistant',
    subdomain: 'legallens.shreeharsha.online',
    description:
      'Maps natural-language legal queries in English, Hindi, and Kannada to relevant statutory sections using deterministic classification and cosine similarity.',
    technologies: ['Python', 'FastAPI', 'NLP', 'React'],
    projectUrl: 'https://legallens.shreeharsha.online',
    githubUrl: 'https://github.com/yogeshs1717/hybrid-ai-powered-legal-awareness-system',
    image: '/images/projects/legallens.png',
  },
  {
    id: 'labelwise',
    title: 'LabelWise',
    sector: 'Food OCR · NeoNexus 36.1 Winner',
    subdomain: 'labelwise.shreeharsha.online',
    description:
      'Extracts packaged food ingredient lists via Google Vision OCR and flags additives and allergens. Built with Team Code4Care at BITM Ballari.',
    technologies: ['Google Vision OCR', 'Python', 'React', 'Node.js'],
    projectUrl: 'https://labelwise.shreeharsha.online',
    githubUrl: 'https://github.com/ShreeharshaNL',
    image: '/images/projects/labelwise.png',
  },
  {
    id: 'scfp',
    title: 'SCFP',
    sector: 'Student freelance marketplace',
    subdomain: 'scfp.shreeharsha.online',
    description:
      'Campus marketplace connecting student developers with freelance work using JWT authentication and role-based access.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'JWT'],
    projectUrl: 'https://scfp.shreeharsha.online',
    githubUrl: 'https://github.com/ShreeharshaNL',
    image: '/images/projects/freelance.png',
  },
  {
    id: 'post-your-cat',
    title: 'Post Your Cat',
    sector: 'Community photo app',
    subdomain: 'post-your-cat.shreeharsha.online',
    description:
      'Photo sharing feed with client-side image preview, uploads, and category browsing.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    projectUrl: 'https://post-your-cat.shreeharsha.online',
    githubUrl: 'https://github.com/ShreeharshaNL',
    image: '/images/projects/post-your-cat.jpg',
  },
  {
    id: 'blog',
    title: 'Blog',
    sector: 'Engineering notes',
    subdomain: 'blog.shreeharsha.online',
    description:
      'Writing on full-stack architecture, Cloudflare edge infrastructure, and project retrospectives.',
    technologies: ['Markdown', 'Web Architecture'],
    projectUrl: 'https://blog.shreeharsha.online',
    githubUrl: 'https://github.com/ShreeharshaNL',
    image: '/images/projects/blog.jpg',
  },
];

export const stackItems: StackItem[] = [
  { name: 'React & TypeScript', detail: 'Frontend interfaces and state' },
  { name: 'Python & FastAPI', detail: 'APIs, OCR, and NLP services' },
  { name: 'Node.js & Express', detail: 'Backend services and auth' },
  { name: 'SQL & Cloudflare D1', detail: 'MySQL, MongoDB, edge SQLite' },
  { name: 'Java & Algorithms', detail: 'Data structures and systems' },
  { name: 'Git, Linux & Cloudflare', detail: 'Deployment and tooling' },
];

export const milestones: MilestoneItem[] = [
  { label: '2023 – 2027', title: 'B.E. Information Science, NIE Mysuru' },
  { label: 'Academic', title: '8.66 CGPA' },
  { label: '2026', title: '1st Place, NeoNexus 36.1 Hackathon' },
  { label: 'Now', title: 'Open to internships' },
];
