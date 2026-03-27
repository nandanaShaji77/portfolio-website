import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      institution: 'Lovely Professional University',
      degree: 'B.Tech - Computer Science and Engineering',
      details: 'Phagwara, Punjab | 2023 - Present',
      score: 'CGPA: 5.87'
    },
    {
      institution: 'Infant Jesus English Medium ISC School',
      degree: '12th Grade (ISC)',
      details: 'Mavelikkara, Kerala | 2022 - 2023',
      score: 'Percentage: 83.25%'
    },
    {
      institution: 'Infant Jesus English Medium ISC School',
      degree: '10th Grade (ICSE)',
      details: 'Mavelikkara, Kerala | 2020 - 2021',
      score: 'Percentage: 89.75%'
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education
        </motion.h2>
        <div className="education-grid">
          {educationData.map((edu, idx) => (
            <motion.div 
              className="edu-card glass-card" 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2 }}
            >
              <h3>{edu.institution}</h3>
              <p className="edu-degree" style={{color: 'var(--accent-secondary)'}}>{edu.degree}</p>
              <p className="edu-details">{edu.details}</p>
              <p className="edu-score" style={{fontWeight: 600, marginTop: '8px'}}>{edu.score}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
