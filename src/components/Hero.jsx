import React from 'react';
import { Github, Linkedin, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="greeting">Hi, my name is</p>
          <h1 className="name-title">Nandana S.</h1>
          <h2 className="role-title">I build <span className="gradient-text">scalable software</span> and <span className="gradient-text">cloud-native pipelines.</span></h2>
          <p className="bio">
            A passionate Computer Science Engineering student specializing in DevOps automation, and CI/CD workflows. I enjoy solving complex problems through elegant code.
          </p>
          <div className="hero-cta" style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn-primary">View My Work</a>
              <a href="/assets/resume.pdf" target="_blank" rel="noreferrer" className="btn-primary" style={{
                background: 'rgba(0,144,128,0.1)',
                borderColor: 'var(--accent-secondary)'
              }}>
                <FileText size={18} style={{marginRight: '8px'}} /> CV
              </a>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://github.com/nandanaShaji77" target="_blank" rel="noreferrer" className="btn-icon">
                <Github />
              </a>
              <a href="https://www.linkedin.com/in/nandanashaji" target="_blank" rel="noreferrer" className="btn-icon">
                <Linkedin />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            padding: '8px',
            background: 'linear-gradient(135deg, var(--accent-secondary), var(--accent-primary))',
            boxShadow: '0 10px 40px rgba(0, 208, 255, 0.4)'
          }}>
            <div style={{
              width: '100%', 
              height: '100%', 
              borderRadius: '50%',
              border: '4px solid var(--bg-color-main)',
              overflow: 'hidden'
            }}>
              <img 
                src="/assets/profile2.jpeg?v=2" 
                alt="Nandana S" 
                style={{
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  borderRadius: '50%',
                  border: '4px solid var(--bg-color-main)'
                }}
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
