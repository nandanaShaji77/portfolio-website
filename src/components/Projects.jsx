import React from 'react';
import { Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'End to End E-commerce Project',
      date: 'Oct 2025 - Jan 2026',
      description: 'Provisioned scalable AWS infrastructure (VPC, EKS) using Terraform. Built end-to-end CI/CD pipelines achieving 40% faster releases with zero downtime using Docker, Kubernetes, Jenkins, and ArgoCD.',
      tags: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins', 'ArgoCD'],
      image: '/assets/ecommerce.png',
      link: 'https://github.com/nandanaShaji77/END-TO-END-DevOps-E-Commerce-Project.git'
    },
    {
      title: 'Library Management System',
      date: 'Jun 2025 - Jul 2025',
      description: 'C++ library system for automated book tracking and loan management. Optimized record accuracy using custom data structures (linked lists, stacks, queues) and sorting algorithms.',
      tags: ['C++', 'Data Structures', 'Algorithms'],
      image: '/assets/library.png',
      link: 'https://github.com/nandanaShaji77/Library-Tracker.git'
    },
    {
      title: 'Wedding Budget Tracker',
      date: 'Sep 2023 - Nov 2023',
      description: 'Interactive event planning and budget tracking web application. Streamlined expense monitoring and task organization with a fully responsive frontend.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      image: '/assets/wedding.png',
      link: 'https://github.com/nandanaShaji77/wedding-planner.git'
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div 
              className="project-card glass-card" 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2 }}
            >
              <div className="project-img">
                <img src={project.image} alt={project.title} style={{width: '100%', borderRadius: '8px', marginBottom: '16px'}} />
              </div>
              <div className="project-info">
                <div className="project-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem'}}>
                  <h3 style={{ margin: 0, lineHeight: '1.3', paddingBottom: '0.5rem' }}>{project.title}</h3>
                  <div className="project-links" style={{ paddingTop: '2px' }}>
                    <a href={project.link} target="_blank" rel="noreferrer" style={{color: 'var(--text-muted)', transition: 'color 0.3s'}} className="project-github-icon"><Github size={22} /></a>
                  </div>
                </div>
                <p className="project-date" style={{fontSize: '0.9rem', color: 'var(--accent-secondary)', margin: '0 0 12px 0'}}>{project.date}</p>
                <p className="project-desc">{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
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

export default Projects;
