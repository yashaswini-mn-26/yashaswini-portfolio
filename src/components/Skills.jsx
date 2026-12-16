import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Server, Database, GitMerge, Activity, Monitor } from 'lucide-react';
import { FaReact, FaNodeJs, FaPython, FaJava, FaDocker } from 'react-icons/fa';
import { SiTypescript, SiJavascript, SiDjango, SiPostgresql, SiMongodb, SiFlask } from 'react-icons/si';
import './Skills.css';

const skillGroups = [
  {
    label: 'Languages',
    icon: <Code2 size={18} />,
    color: 'blue',
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL'],
  },
  {
    label: 'Frontend',
    icon: <Globe size={18} />,
    color: 'teal',
    skills: ['React', 'TypeScript', 'HTML5', 'CSS3', 'Reusable components', 'Responsive UI'],
  },
  {
    label: 'Backend',
    icon: <Server size={18} />,
    color: 'purple',
    skills: ['Django', 'Django REST Framework', 'Flask', 'Node.js', 'Express', 'REST API design', 'JWT', 'API encryption'],
  },
  {
    label: 'Databases',
    icon: <Database size={18} />,
    color: 'orange',
    skills: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'Query optimization'],
  },
  {
    label: 'DevOps & Cloud',
    icon: <GitMerge size={18} />,
    color: 'green',
    skills: ['Azure Linux VMs', 'Load Balancer', 'VM Scale Sets', 'NSG', 'Docker', 'Jenkins CI/CD', 'Nginx', 'Kubernetes / K3s', 'Linux', 'Cloudinary'],
  },
  {
    label: 'Monitoring',
    icon: <Activity size={18} />,
    color: 'pink',
    skills: ['Prometheus', 'Grafana', 'Loki', 'Sentry', 'PagerDuty', 'k6'],
  },
  {
    label: 'CS Fundamentals',
    icon: <Monitor size={18} />,
    color: 'gray',
    skills: ['pytest', 'Postman', 'Jest', 'Data structures & algorithms', 'OOP', 'System design fundamentals'],
  },
];

const marqueeItems = [
  { icon: <FaReact />, name: 'React', color: '#61DAFB' },
  { icon: <SiJavascript />, name: 'JavaScript', color: '#F7DF1E' },
  { icon: <SiTypescript />, name: 'TypeScript', color: '#3178C6' },
  { icon: <FaPython />, name: 'Python', color: '#3776AB' },
  { icon: <SiDjango />, name: 'Django', color: '#197250' },
  { icon: <SiFlask />, name: 'Flask', color: 'currentColor' },
  { icon: <FaNodeJs />, name: 'Node.js', color: '#339933' },
  { icon: <FaJava />, name: 'Java', color: '#007396' },
  { icon: <SiPostgresql />, name: 'PostgreSQL', color: '#336791' },
  { icon: <SiMongodb />, name: 'MongoDB', color: '#47A248' },
  { icon: <FaDocker />, name: 'Docker', color: '#2496ED' },
];

const colorMap = {
  blue: 'var(--accent)',
  teal: '#2dd4bf',
  purple: '#a78bfa',
  orange: 'var(--orange)',
  green: 'var(--green)',
  pink: '#f472b6',
  gray: 'var(--text-tertiary)',
};

const bgMap = {
  blue: 'var(--accent-dim)',
  teal: 'rgba(45,212,191,0.08)',
  purple: 'rgba(167,139,250,0.08)',
  orange: 'rgba(251,146,60,0.08)',
  green: 'var(--green-dim)',
  pink: 'rgba(244,114,182,0.08)',
  gray: 'var(--bg-hover)',
};

const Skills = () => (
  <section className="skills-section section-container" id="skills" style={{margin:"auto"}}>
    {/* Header */}
    <div className="section-label">Expertise</div>
    <h2 className="section-heading">Technical Skills</h2>
    <p className="section-subheading">
      A practical full-stack toolkit spanning backend engineering, responsive React interfaces, databases, cloud deployment, monitoring, and testing.
    </p>

    {/* Marquee */}
    <div className="skills-marquee">
      <div className="skills-marquee__track">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <div key={i} className="skills-marquee__item">
            <span className="skills-marquee__icon" style={{ color: item.color }}>{item.icon}</span>
            <span className="skills-marquee__name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Grid */}
    <div className="skills-grid">
      {skillGroups.map((group, i) => (
        <motion.div
          key={group.label}
          className="skill-group"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="skill-group__header">
            <div
              className="skill-group__icon"
              style={{ color: colorMap[group.color], background: bgMap[group.color] }}
            >
              {group.icon}
            </div>
            <span className="skill-group__label">{group.label}</span>
          </div>

          <div className="skill-group__tags">
            {group.skills.map(skill => (
              <span key={skill} className="skill-tag" style={{ '--tag-color': colorMap[group.color] }}>
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Skills;