import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Zap } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Akshara Fruits Cart',
    subtitle: 'Online ordering and shop management',
    description: 'Built features for a paid freelance client, including server-enforced customer-specific pricing, same-day order merging into one bill, and a daily fruit-wise quantity list.',
    impact: 'Flexible delivery slots, instant delivery hours, and Cloudinary photo/video slideshow',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    cover: 'AK',
    github: null,
    demo: null,
    featured: true,
    category: 'Full Stack',
    image: null,
  },
  {
    id: 2,
    title: 'Parity Ledger',
    subtitle: 'Migration QA platform',
    description: 'Built a QA platform for a 170-page VB.NET-to-Django migration, with legacy-versus-migrated SQL comparison, API/database tracking, code review, and approvals.',
    impact: 'Helped uncover issues across 25+ pages before sign-off; its SQL extractor is now used by the team',
    tech: ['React', 'Flask', 'MongoDB', 'SQL'],
    cover: 'PL',
    github: null,
    demo: null,
    featured: true,
    category: 'Backend',
    image: null,
  },
  {
    id: 3,
    title: 'AI Story Analyzer',
    subtitle: 'NLP writing analysis tool',
    description: 'Independently built and shipped a tool that checks grammar, spelling, and vocabulary, detects AI-generated versus human-written text, and assesses grade-level authorship.',
    impact: 'Combines writing feedback, AI-text detection, and grade-level analysis',
    tech: ['Python', 'NLP'],
    cover: 'AI',
    github: null,
    demo: 'https://gentle-desert-085a3c800.4.azurestaticapps.net/',
    featured: true,
    category: 'AI / ML',
    image: '/ai.png',
  },
  {
    id: 4,
    title: 'SentinelAPI',
    subtitle: 'API monitoring and failure prediction',
    description: 'Built a monitoring platform with a Flask proxy layer for endpoint discovery, request monitoring, and latency tracking, plus machine-learning-based failure prediction.',
    impact: 'Connects endpoint discovery and request/latency monitoring with failure prediction',
    tech: ['React', 'TypeScript', 'Flask', 'Python', 'Machine Learning'],
    github: 'https://github.com/yashaswini-mn-26/api-failure-prediction-frontend.git',
    demo: 'https://api-failure-prediction-frontend.vercel.app/',
    featured: true,
    category: 'Backend',
    image: '/senapi.png',
  },
  {
    id: 5,
    title: 'E-Study',
    subtitle: 'Learning management platform',
    description: 'Built learning workflows, progress tracking, and analytics alongside real-time chat for an online learning platform.',
    impact: 'JWT, Google OAuth, and email-verified login',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    github: 'https://github.com/yashaswini-mn-26/E-Study',
    demo: 'https://e-studyy.vercel.app/',
    featured: true,
    category: 'Full Stack',
    image: '/dashboard.png',
  },
  {
    id: 6,
    title: 'FinFlow',
    subtitle: 'Finance Dashboard',
    description: 'Built a responsive financial dashboard with analytics, transaction tracking, and role-based UI. Implemented interactive visualizations and efficient state management for a seamless user experience.',
    impact: 'Role-based access control with interactive Recharts visualizations',
    tech: ['React', 'TypeScript', 'Recharts', 'TailwindCSS'],
    github: 'https://github.com/yashaswini-mn-26/Finance-FinFlow.git',
    demo: 'https://finance-fin-flow.vercel.app/',
    featured: true,
    category: 'Frontend',
    image: '/finflow.png',
  },
  {
    id: 7,
    title: 'Whisper',
    subtitle: 'Anonymous Social Platform',
    description: 'Developed a real-time anonymous social platform for secure content sharing and user interaction, with Firebase Authentication and Firestore updates.',
    impact: 'Real-time Firestore updates with an anonymous identity system',
    tech: ['React.js', 'Firebase Auth', 'Firestore', 'Real-time DB'],
    github: 'https://github.com/yashaswini-mn-26/Confession-App.git',
    demo: 'https://confession-app-livid.vercel.app/',
    featured: false,
    category: 'Full Stack',
    image: '/whisper.png',
  },
  {
    id: 8,
    title: 'Plant Disease Prediction',
    subtitle: 'Deep Learning CNN System',
    description: 'Trained CNN-based models on 17,000+ leaf images for multi-class disease classification and deployed a real-time inference pipeline.',
    impact: '97.3% classification accuracy across 17,000+ training images',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'CNN', 'OpenCV'],
    github: 'https://github.com/yashaswini-mn-26/Plant-Disease-Prediction.git',
    demo: '#',
    featured: false,
    category: 'ML / AI',
    image: '/plant.png',
  },
  {
    id: 9,
    title: 'Thought Process Corporate Website',
    subtitle: 'Corporate Website',
    description: 'Built a responsive corporate website with a modern interface and analytics integration.',
    impact: 'Live production corporate site',
    tech: ['HTML', 'Tailwind CSS', 'Bootstrap', 'JavaScript'],
    github: '#',
    demo: 'https://www.thoughtprocess.co.in/',
    featured: false,
    category: 'Frontend',
    image: '/tps.png',
  },
  {
    id: 10,
    title: 'Swapnodaya Website',
    subtitle: 'NGO Production Platform',
    description: 'Developed a responsive production website for an NGO, focusing on performance, accessibility, and SEO.',
    impact: 'Live production website',
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    github: '#',
    demo: 'https://swapnodaya.com/',
    featured: false,
    category: 'Frontend',
    image: '/swap.png',
  },
  {
    id: 11,
    title: 'Exskilence Platform',
    subtitle: 'Corporate Upskilling Website',
    description: 'Built a responsive corporate platform for upskilling programs with analytics integration.',
    impact: 'Live production corporate site',
    tech: ['HTML', 'Tailwind CSS', 'Bootstrap', 'JavaScript'],
    github: '#',
    demo: 'https://www.exskilence.com/',
    featured: false,
    category: 'Frontend',
    image: '/exs.png',
  },
  {
    id: 12,
    title: 'Gesture Volume Control',
    subtitle: 'Computer Vision Input System',
    description: 'Built a real-time hand-gesture recognition system that maps MediaPipe landmarks to system audio controls.',
    impact: 'Real-time gesture recognition using MediaPipe hand landmarks',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    github: 'https://github.com/yashaswini-mn/gesture-volume-control',
    demo: '#',
    featured: false,
    category: 'ML / AI',
    image: '/gesture.jpg',
  },
  {
    id: 13,
    title: 'Bookstore App',
    subtitle: 'Full CRUD MERN Application',
    description: 'Built a full CRUD bookstore inventory application using the MERN stack.',
    impact: 'Inventory management backed by REST APIs and MongoDB',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/yashaswini-mn/BookStore',
    demo: '#',
    featured: false,
    category: 'Full Stack',
    image: '/book.png',
  },
  {
    id: 14,
    title: 'Event Management System',
    subtitle: 'Java EE Web Application',
    description: 'Built an event creation and registration system with a Java EE backend and MySQL database.',
    impact: 'Database integration using JDBC and Java Servlets',
    tech: ['Java', 'JSP', 'MySQL', 'Servlets', 'JDBC'],
    github: 'https://github.com/yashaswini-mn/EventManagement',
    demo: '#',
    featured: false,
    category: 'Full Stack',
    image: '/event.png',
  },
  {
    id: 15,
    title: 'EStudy LMS Prototype',
    subtitle: 'UI/UX Figma Design System',
    description: 'Designed an LMS prototype with analytics, video tracking, user flows, and a complete design system.',
    impact: 'End-to-end learning platform prototype',
    tech: ['Figma', 'UI/UX', 'Design System', 'Prototyping'],
    github: 'https://www.figma.com/proto/wfE3NyjnAilnqfetkk17gl/E-study',
    demo: '#',
    featured: false,
    category: 'Design',
    image: '/dashboard.png',
  },
];

const categories = ['All', 'Full Stack', 'ML / AI', 'Frontend', 'Backend', 'Design'];

const categoryColor = {
  'Full Stack': 'blue',
  'ML / AI': 'purple',
  'Frontend': 'teal',
  'Backend': 'orange',
  'Design': 'pink',
};

const ProjectCard = ({ project, index }) => (
  <motion.div
    layout
    key={project.id}
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
    className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
  >
    <div className={`project-card__image ${project.image ? '' : 'project-card__image--placeholder'}`}>
      {project.image ? (
        <img src={project.image} alt={project.title} loading="lazy" />
      ) : (
        <div className="project-card__cover" aria-hidden="true">
          <span>{project.cover}</span>
          <strong>{project.title}</strong>
          <small>{project.subtitle}</small>
        </div>
      )}
      <div className="project-card__image-overlay" />
      <span className={`project-card__category project-card__category--${categoryColor[project.category] || 'blue'}`}>
        {project.category}
      </span>
    </div>

    <div className="project-card__body">
      <div className="project-card__header">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
      </div>

      <p className="project-card__desc">{project.description}</p>

      <div className="project-card__impact">
        <Zap size={12} />
        <span>{project.impact}</span>
      </div>

      <div className="project-card__tech">
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="mono-tag">{t}</span>
        ))}
        {project.tech.length > 4 && (
          <span className="mono-tag mono-tag--muted">+{project.tech.length - 4}</span>
        )}
      </div>

      <div className="project-card__links">
        {project.github && project.github !== '#' && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link">
            <Github size={14} /> Code
          </a>
        )}
        {project.demo && project.demo !== '#' && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--primary">
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="projects-section section-container" id="projects">
      <div className="projects-header">
        <div className="section-label">Portfolio</div>
        <h2 className="section-heading">Selected Projects</h2>
        <p className="section-subheading">
          A few recent builds—from client-facing commerce features and migration QA to monitoring and learning tools.
        </p>

        {/* Category Filter */}
        <div className="projects-filter">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`projects-filter__btn ${activeCategory === cat ? 'projects-filter__btn--active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;