import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, FaPython, FaDocker, FaAws, FaJenkins, FaGitlab, 
  FaHtml5, FaCss3Alt, FaJs, FaChartBar, FaCodeBranch, FaInfinity, FaLinux, FaBrain, FaChartPie
} from 'react-icons/fa';
import { 
  SiC, SiCplusplus, SiKubernetes, SiTerraform, SiArgo, SiGithubactions,
  SiNumpy, SiPandas, SiApachemaven, SiGnubash
} from 'react-icons/si';

const Skills = () => {
  const skillsData = [
    {
      category: 'Languages',
      items: [
        { name: 'C', icon: <SiC /> },
        { name: 'C++', icon: <SiCplusplus /> },
        { name: 'Java', icon: <FaJava /> },
        { name: 'Python', icon: <FaPython /> },
        { name: 'JavaScript', icon: <FaJs /> },
        { name: 'HTML/CSS', icon: <FaHtml5 /> }
      ]
    },
    {
      category: 'Technologies & Frameworks',
      items: [
        { name: 'Docker', icon: <FaDocker /> },
        { name: 'Kubernetes', icon: <SiKubernetes /> },
        { name: 'AWS', icon: <FaAws /> },
        { name: 'Terraform', icon: <SiTerraform /> },
        { name: 'Jenkins', icon: <FaJenkins /> },
        { name: 'ArgoCD', icon: <SiArgo /> },
        { name: 'GitHub Actions', icon: <SiGithubactions /> },
        { name: 'GitLab', icon: <FaGitlab /> },
        { name: 'NumPy', icon: <SiNumpy /> },
        { name: 'Pandas', icon: <SiPandas /> },
        { name: 'Matplotlib', icon: <FaChartBar /> },
        { name: 'Seaborn', icon: <FaChartPie /> },
        { name: 'Maven', icon: <SiApachemaven /> }
      ]
    },
    {
      category: 'Domain Skills',
      items: [
        { name: 'Data Structures & Algorithms', icon: <FaCodeBranch /> },
        { name: 'DevOps CI/CD', icon: <FaInfinity /> },
        { name: 'Bash Scripting', icon: <SiGnubash /> },
        { name: 'Linux Administration', icon: <FaLinux /> },
        { name: 'Problem Solving', icon: <FaBrain /> }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical Skills
        </motion.h2>
        <div className="skills-grid">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index} 
              className="skill-category glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <h3>{skillGroup.category}</h3>
              <div className="tags">
                {skillGroup.items.map((item, i) => (
                  <span key={i} className="tag">
                    <span className="tag-icon">{item.icon}</span>
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
