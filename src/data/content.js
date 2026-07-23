// All editable site content lives here — change text, links and lists in one place.

import freshcartImage from '../assets/freshcart.png'

export const profile = {
  name: 'Amit Gaire',
  role: 'Frontend Developer',
  stackLine: 'React · Next.js · Tailwind CSS',
  intro:
    'I build responsive, scalable and high-performance web applications with clean code and thoughtful, accessible UX.',
  location: 'Kathmandu, Nepal',
  email: 'amit.gaire01@gmail.com',
  phone: '+977 9807445723',
  education: 'BSc. CSIT',
  availability: 'Open to Work / Freelance',
  cvUrl: 'https://drive.google.com/file/d/1MX_1Nuu6J28Dgoc48fVzht_At6TdiQQJ/view?usp=sharing', // replace with a link to your CV / resume PDF
}

export const socials = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/amitgaire01' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/amitgaire01/' },
  { key: 'mail', label: 'Email', href: 'mailto:amit.gaire01@gmail.com' },
  // { key: 'code', label: 'Portfolio', href: '#' },
  // { key: 'x', label: 'X', href: 'https://x.com/amitgaire01' },
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

// icon keys map to react-icons in TechStack.jsx
export const techStack = [
  { name: 'HTML5', icon: 'html5', color: '#e34f26' },
  { name: 'CSS3', icon: 'css3', color: '#1572b6' },
  { name: 'JavaScript', icon: 'javascript', color: '#f7df1e' },
  { name: 'TypeScript', icon: 'typescript', color: '#3178c6' },
  { name: 'React', icon: 'react', color: '#61dafb' },
  { name: 'Next.js', icon: 'nextjs', color: '#000000' },
  { name: 'Tailwind CSS', icon: 'tailwind', color: '#06b6d4' },
  { name: 'Bootstrap', icon: 'bootstrap', color: '#7952b3' },
  { name: 'Git', icon: 'git', color: '#f05032' },
  { name: 'GitHub', icon: 'github', color: '#181717' },
  { name: 'Node.js', icon: 'node', color: '#5fa04e' },
  { name: 'MongoDB', icon: 'mongodb', color: '#47a248' },
]

export const services = [
  {
    icon: 'responsive',
    title: 'Responsive Websites',
    desc: 'Mobile-first, fully responsive interfaces that look right on every screen.',
  },
  {
    icon: 'react',
    title: 'React Applications',
    desc: 'Dynamic, scalable single-page apps with clean component architecture.',
  },
  {
    icon: 'api',
    title: 'API Integration',
    desc: 'REST APIs, authentication and real-time data wired in cleanly.',
  },
  {
    icon: 'performance',
    title: 'Performance',
    desc: 'Optimized for speed, SEO and best practices from the first render.',
  },
]

export const projectFilters = ['All', 'React', 'Other']

export const projects = [
  // {
  //   name: 'E-Shop',
  //   category: 'MERN',
  //   desc: 'MERN stack e-commerce platform with an admin panel.',
  //   tags: ['React', 'Node.js', 'MongoDB'],
  //   demo: '#',
  //   repo: '#',
  // },
  {
    name: 'FreshCart',
    category: 'React',
    desc: 'Grocery shopping web app with cart and authentication.',
    tags: ['React', 'Tailwind', 'Vite'],
    demo: 'https://github.com/hemanta-2002/Fresh-Cart',
    repo: 'https://github.com/hemanta-2002/Fresh-Cart',
    image: freshcartImage,
  },
  // {
  //   name: 'Portfolio Website',
  //   category: 'React',
  //   desc: 'Personal portfolio website built with React.',
  //   tags: ['React', 'Tailwind', 'Vite'],
  //   demo: '#',
  //   repo: '#',
  // },
  {
    name: 'Movie App',
    category: 'React',
    desc: 'Search movies, view details and ratings.',
    tags: ['React', 'CSS'],
    demo: '#',
    repo: '#',
  },
  {
    name: 'Weather App',
    category: 'Other',
    desc: 'Real-time weather app with location search.',
    tags: ['JavaScript', 'API', 'CSS'],
    demo: '#',
    repo: '',
  },
  // {
  //   name: 'Blog Website',
  //   category: 'MERN',
  //   desc: 'Full-stack blog platform with an admin panel.',
  //   tags: ['React', 'Node.js', 'MongoDB'],
  //   demo: '#',
  //   repo: '#',
  // },
  {
    name: 'ToDo App',
    category: 'Other',
    desc: 'Task manager with local storage persistence.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    demo: '#',
    repo: '#',
  },
  // {
  //   name: 'Notes App',
  //   category: 'React',
  //   desc: 'Create, edit and delete notes with ease.',
  //   tags: ['React', 'Tailwind', 'Vite'],
  //   demo: '#',
  //   repo: '#',
  // },
]

export const timeline = [
  {
    period: '2024',
    title: 'Frontend Development',
    desc: 'Samarjun Tech - completed a 3-month intensive training program with internship.',
    tone: 'brand',
  },
  {
    period: '2024 – Present',
    title: 'Frontend Developer (Freelance)',
    desc: 'Building web applications for clients across e-commerce, dashboards and marketing sites.',
    tone: 'brand-light',
  },

  {
    period: '2022 – Present',
    title: 'BSc. CSIT',
    desc: 'Lumbini College, Tilottama, Rupandehi.',
    tone: 'muted',
  },
]

export const certificates = [
  'Google Cybersecurity',
  'Frontend Development',
  'Networking Bootcamp',
  'Comptia Security+ (loading)',
  // 'Responsive Web Design',
  // 'JavaScript Algorithms',
]

export const testimonials = [
  {
    quote:
      'Amit is a dedicated developer who always delivers high-quality work on time. A pleasure to collaborate with.',
    name: 'Sanchhep Raj Shrestha',
    role: 'Product Owner, Studio.S',
  },
  {
    quote:
      'Great communication and strong problem-solving skills. Highly recommended for any frontend project.',
    name: 'Priya Sharma',
    role: 'Founder, BrightCart',
  },
  {
    quote:
      'He built a fast, responsive and modern website for my business exactly the way I imagined it.',
    name: 'Paras Pandey',
    role: 'Manager, Food Everest Katha',
  },
]
