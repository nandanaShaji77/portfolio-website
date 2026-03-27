import React from 'react';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-content">
        <h2 className="section-title">Let's Connect</h2>
        
        <div className="contact-wrapper" style={{display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center', marginBottom: '4rem'}}>
          
          <div className="contact-info" style={{flex: '1', minWidth: '300px', maxWidth: '400px', textAlign: 'left'}}>
            <h3 style={{fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)'}}>Get In Touch</h3>
            <p style={{marginBottom: '2rem', color: 'var(--text-muted)'}}>
              I am actively looking for opportunities in Software Development and Cloud Automation. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <a href="mailto:jitnanda7@gmail.com" className="contact-detail-link" style={{display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none'}}>
                <div className="icon-box"><Mail size={20} color="var(--accent-secondary)" /></div>
                jitnanda7@gmail.com
              </a>
              <a href="tel:+917994895304" className="contact-detail-link" style={{display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none'}}>
                <div className="icon-box"><Phone size={20} color="var(--accent-secondary)" /></div>
                +91 7994895304
              </a>
            </div>
          </div>

          <div className="contact-form-container" style={{flex: '1', minWidth: '300px', maxWidth: '500px'}}>
            <form action="https://formsubmit.co/jitnanda7@gmail.com" method="POST" className="contact-form glass-card">
              {/* Disable Captcha for better UX (optional, formsubmit feature) */}
              <input type="hidden" name="_captcha" value="false" />
              {/* Success Page Redirection (Optional, we'll just let it use default for now) */}
              <input type="hidden" name="_subject" value="New message from Portfolio!" />
              
              <div className="form-group">
                <input type="text" name="name" placeholder="Your Name" required className="form-input" />
              </div>
              <div className="form-group">
                <input type="email" name="email" placeholder="Your Email" required className="form-input" />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" required rows="5" className="form-input"></textarea>
              </div>
              <button type="submit" className="btn-submit">
                <Send size={18} style={{marginRight: '8px'}} /> Send Message
              </button>
            </form>
          </div>

        </div>

        <div className="social-links" style={{display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem'}}>
          <a href="https://github.com/nandanaShaji77" target="_blank" rel="noreferrer" className="btn-icon">
            <Github />
          </a>
          <a href="https://www.linkedin.com/in/nandanashaji" target="_blank" rel="noreferrer" className="btn-icon">
            <Linkedin />
          </a>
        </div>
        <div className="footer-bottom" style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>
          <p>&copy; 2026 Nandana S. Built with React and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
