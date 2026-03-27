import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Training = () => {
  const [selectedCertImage, setSelectedCertImage] = useState(null);

  const trainingData = [
    {
      title: 'Data Structures and Algorithm Using C++',
      subtitle: 'CipherSchools | Jul 2025 - Aug 2025',
      desc: 'Completed intensive training covering arrays, linked lists, stacks, queues, trees, and graphs. Applied advanced algorithms (recursion, dynamic programming, sorting) to solve structural programming challenges and optimize space-time complexity.',
      certImage: '/cipher-certificate.png'
    },
    {
      title: 'Certificate Course in Python',
      subtitle: 'LBS Center for Science and Technology | Jun 2024 - Aug 2024',
      desc: 'Certified in advanced Python programming constructs and application development.',
      certImage: '/python-certificate.png'
    },
    {
      title: 'Unrevealing Basic Python Towards AI/ML',
      subtitle: 'CSE Pathshala | Feb 2024 - Mar 2024',
      desc: 'Developed foundational Python skills focused on data handling and analysis concepts. Utilized libraries like NumPy, Pandas, Matplotlib, and Seaborn for workflow implementations and advanced data visualization.',
      certImage: '/aiml-certificate.png'
    }
  ];

  return (
    <section id="training" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Training & Certifications
        </motion.h2>
        <div className="timeline">
          {trainingData.map((item, idx) => (
            <motion.div 
              className="timeline-item" 
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-content">
                  <div className="text-content">
                    <h3>{item.title}</h3>
                    <p className="timeline-subtitle" style={{color: 'var(--accent-secondary)', margin: '4px 0 12px 0'}}>{item.subtitle}</p>
                    <p>{item.desc}</p>
                    
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" style={{
                        display: 'inline-block',
                        marginTop: '1rem',
                        color: 'var(--accent-secondary)',
                        textDecoration: 'none',
                        fontWeight: 'bold',
                        borderBottom: '1px solid var(--accent-secondary)'
                      }}>
                        View Details →
                      </a>
                    )}
                  </div>

                  {item.certImage && (
                    <div 
                      className="cert-thumbnail-wrapper"
                      onClick={() => setSelectedCertImage(item.certImage)}
                      title="Click to view full certificate"
                    >
                      <img 
                        src={item.certImage} 
                        alt={`${item.title} Certificate Thumbnail`} 
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCertImage && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertImage(null)}
          >
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedCertImage(null)}
              title="Close"
            >
              ×
            </button>
            <motion.img 
              src={selectedCertImage} 
              alt="Full Certificate" 
              className="modal-image"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Training;
