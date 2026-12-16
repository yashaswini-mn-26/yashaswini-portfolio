import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    id: 1,
    role: 'Software Developer',
    company: 'Thought Process Systems LLP',
    companyUrl: 'https://www.thoughtprocess.co.in/',
    period: 'Apr 2025 – Present',
    location: 'Bengaluru, Karnataka',
    type: 'Full-time',
    active: true,
    icon: <Briefcase size={16} />,
    highlights: [
      'Rebuilt Kinetic Education’s legacy ASP.NET/VB platform in a two-person team using Django REST Framework, React/TypeScript, and SQL Server.',
      'Delivered the majority of the admin product (450+ APIs and 120+ pages) and the student product (50+ APIs and 30+ pages); development is complete and the admin product has finished testing ahead of go-live.',
      'Optimized 50+ APIs and 100+ SQL/Django ORM operations, reducing selected workflow response times from 30+ seconds to under 3 seconds by rewriting queries and resolving implicit data-type conversions.',
      'Implemented JWT authentication, salted and peppered password hashing, request/response encryption, and Redis caching with conditional invalidation for the student product.',
      'Deployed both products as Docker containers on Azure Linux VMs across staging and live environments, with Jenkins automation and Prometheus, Grafana, Loki, Sentry, and PagerDuty observability.',
      'Configured Nginx with HTTPS/TLS and hardened Linux/Azure infrastructure; implemented Azure Load Balancer and VM Scale Sets, and worked with Kubernetes/K3s.',
      'Load-tested APIs with Grafana Cloud k6 and tested with pytest, Postman, and Jest; currently designing automated disaster recovery.',
      'Built websites for Thought Process Systems, Exskilence, and Swapnodaya.',
    ],
    tech: ['Python', 'Django REST Framework', 'React', 'TypeScript', 'SQL Server', 'Redis', 'Azure', 'Docker', 'Jenkins'],
  },
];

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="experience-section section-container" id="experience">
      <div className="section-label">Career</div>
      <h2 className="section-heading">Professional Experience</h2>
      <p className="section-subheading">
        In a two-person team, delivered most of a large tutoring-platform rebuild and cut selected workflow times from 30+ seconds to under 3.
      </p>

      <div className="exp-timeline" ref={containerRef}>
        {/* Track */}
        <div className="exp-track">
          <div className="exp-track__bg" />
          <motion.div className="exp-track__fill" style={{ scaleY }} />
        </div>

        <div className="exp-items">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="exp-item"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Node */}
              <div className={`exp-node ${exp.active ? 'exp-node--active' : ''}`}>
                {exp.icon}
              </div>

              {/* Card */}
              <div className="exp-card">
                <div className="exp-card__header">
                  <div className="exp-card__left">
                    <div className="exp-card__title-row">
                      <h3 className="exp-card__role">{exp.role}</h3>
                      {exp.active && <span className="exp-badge exp-badge--active">Current</span>}
                      <span className={`exp-badge exp-badge--type`}>{exp.type}</span>
                    </div>
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-card__company"
                    >
                      {exp.company}
                      {exp.companyUrl !== '#' && <ArrowUpRight size={13} />}
                    </a>
                  </div>

                  <div className="exp-card__meta">
                    <span className="exp-card__meta-item">
                      <Calendar size={12} /> {exp.period}
                    </span>
                    <span className="exp-card__meta-item">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="exp-card__highlights">
                  {exp.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>

                <div className="exp-card__tech">
                  {exp.tech.map(t => (
                    <span key={t} className="mono-tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;