import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const educationData = [
    {
      institution: 'Lovely Professional University',
      degree: 'B.Tech - Computer Science and Engineering',
      details: 'Phagwara, Punjab | 2023 - Present',
      score: 'CGPA: 5.87',
      icon: 'fa-graduation-cap'
    },
    {
      institution: 'Infant Jesus English Medium ISC School',
      degree: '12th Grade (ISC)',
      details: 'Mavelikkara, Kerala | 2022 - 2023',
      score: '83.25%',
      icon: 'fa-school'
    },
    {
      institution: 'Infant Jesus English Medium ISC School',
      degree: '10th Grade (ICSE)',
      details: 'Mavelikkara, Kerala | 2020 - 2021',
      score: '89.75%',
      icon: 'fa-book-open'
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">

        <div className="about-split-layout">
          
          {/* LEFT: About Me */}
          <motion.div 
             className="about-left-col"
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
          >
             <h3 className="glowing-text" style={{ fontSize: '2rem', marginBottom: '2.5rem', color: 'var(--text-main)', textAlign: 'center' }}>
               About Me
             </h3>
             <div className="about-me-card">
               <h4 style={{ color: 'var(--accent-secondary)', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 500 }}>
                 Building scalable systems with a DevOps mindset
               </h4>
               
               <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                 <strong style={{ color: 'var(--text-main)', fontSize: '1.2rem' }}>DevOps Enthusiast & Builder</strong><br/><br/>
                 Passionate about automation, CI/CD pipelines, and cloud-native technologies. 
                 I focus on designing infrastructure that scales, exploring modern tools, and applying engineering principles to solve real-world problems.
               </p>

               <div className="about-tags">
                 <span className="tag"><i className="fa-solid fa-infinity"></i> DevOps</span>
                 <span className="tag"><i className="fa-solid fa-cloud"></i> Cloud</span>
                 <span className="tag"><i className="fa-solid fa-robot"></i> Automation</span>
               </div>
             </div>
          </motion.div>

          {/* RIGHT: Education */}
          <motion.div 
             id="education"
             className="about-right-col"
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
          >
             <h3 className="glowing-text" style={{ fontSize: '2rem', marginBottom: '2.5rem', color: 'var(--text-main)', textAlign: 'center' }}>
               Education
             </h3>
             <div className="edu-stacked-cards">
               {educationData.map((edu, idx) => (
                 <motion.div 
                    key={idx} 
                    className="edu-highlight-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                 >
                    <div className="edu-card-header">
                      <h4 className="edu-institution">{edu.institution}</h4>
                      <span className="edu-badge">{edu.score}</span>
                    </div>
                    <p className="edu-degree"><i className={`fa-solid ${edu.icon}`} style={{marginRight: '6px', fontSize: '0.9em', color: 'var(--text-main)'}}></i>{edu.degree}</p>
                    <p className="edu-details"><i className="fa-solid fa-location-dot" style={{marginRight: '6px', color: 'var(--accent-secondary)'}}></i> {edu.details}</p>
                 </motion.div>
               ))}
             </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
