import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './SkillGapPage.css';

// Animation configs
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const skillStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const skillItem = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

export default function SkillGapPage() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const scoreRef = useRef(null);
  const section2Ref = useRef(null);
  const section2InView = useInView(section2Ref, { once: true, margin: "-100px" });

  useEffect(() => {
    // Score counter animation
    const controls = animate(0, 45, {
      duration: 2.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        setScore(Math.round(value));
      }
    });
    return () => controls.stop();
  }, []);

  const scrollToSection2 = () => {
    section2Ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const userSkills = ['Python', 'SQL', 'Data Visualization', 'Basic Statistics'];
  const requiredSkills = [
    'Python', 'Machine Learning', 'Deep Learning', 'SQL', 
    'Big Data Tools', 'Advanced Statistics', 'Data Visualization'
  ];
  const missingSkills = ['Machine Learning', 'Deep Learning', 'Big Data Tools', 'Advanced Statistics'];

  return (
    <div className="skill-gap-page">
      {/* ===== Navbar ===== */}
      <motion.nav
        className="navbar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ justifyContent: 'center' }}
      >
        <div className="nav-logo">
          <img src="/logo.png" alt="Digital Twin Logo" className="nav-logo-img" />
          <span className="nav-logo-text">Digital Twin</span>
        </div>
      </motion.nav>

      <div className="analyzer-container">
        {/* Section 1: Comparison & Readiness */}
        <motion.section 
          className="analyzer-section"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <motion.h1 className="analyzer-heading">
            Skill gap <span className="gradient-text-subtle">analyzer.</span>
          </motion.h1>

          <div className="readiness-card">
            <div className="score-wrapper">
              <motion.div 
                className="score-circle"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" className="circle-bg" />
                  <motion.circle 
                    cx="50" cy="50" r="40" 
                    className="circle-progress"
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset: 251.2 - (251.2 * score) / 100 }}
                    transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
                    stroke="#ffa23a"
                    strokeWidth="12"
                    fill="none"
                  />
                </svg>
                <div className="score-text">
                  <span className="number">{score}%</span>
                  <span className="label">Ready</span>
                </div>
              </motion.div>
            </div>

            <div className="readiness-info">
              <h2 className="comparison-statement">
                You are <span className="highlight-text">{score}%</span> ready for <br />
                <span className="role-name">Data Scientist</span>
              </h2>
              
              <div className="skills-comparison-grid">
                <div className="comparison-col">
                  <h3>Your Skills</h3>
                  <motion.div 
                    className="skills-list"
                    variants={skillStagger}
                    initial="hidden"
                    animate="visible"
                  >
                    {userSkills.map(skill => (
                      <motion.span key={skill} className="skill-chip current" variants={skillItem}>
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
                <div className="comparison-col">
                  <h3>Required Skills</h3>
                  <motion.div 
                    className="skills-list"
                    variants={skillStagger}
                    initial="hidden"
                    animate="visible"
                  >
                    {requiredSkills.map(skill => (
                      <motion.span key={skill} className="skill-chip required" variants={skillItem}>
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          <motion.button 
            className="scroll-down-btn"
            onClick={scrollToSection2}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span>Analyze Gaps</span>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </motion.button>
        </motion.section>

        {/* Section 2: Missing vs Required */}
        <motion.section 
          ref={section2Ref}
          className="analyzer-section second-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="gap-analysis-card">
            <h2 className="section-title">Critical Missing Links</h2>
            <div className="gap-grid">
              <div className="gap-col">
                <h3 className="col-title missing">Missing Skills</h3>
                <motion.div 
                  className="gap-list"
                  variants={skillStagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {missingSkills.map((skill, idx) => (
                    <motion.div key={skill} className="gap-item alert" variants={skillItem}>
                      <div className="gap-status">!</div>
                      <div className="gap-details">
                        <h4>{skill}</h4>
                        <p>Fundamental requirement for 85% of Data Science roles.</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              
              <div className="gap-col">
                <h3 className="col-title required">Industry Standard</h3>
                <motion.div 
                  className="gap-list"
                  variants={skillStagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {requiredSkills.slice(0, 4).map((skill, idx) => (
                    <motion.div key={skill} className="gap-item check" variants={skillItem}>
                      <div className="gap-status">✓</div>
                      <div className="gap-details">
                        <h4>{skill}</h4>
                        <p>Core competency for technical evaluation.</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            <motion.div 
              className="action-container"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <button 
                className="roadmap-btn primary-glow"
                onClick={() => alert("Generating your deterministic roadmap...")}
              >
                Road map Generator
              </button>
            </motion.div>
          </div>
        </motion.section>

        {/* ===== Chatbot Assistant ===== */}
        <motion.div 
          className="chatbot-container"
          initial={{ opacity: 0, scale: 0.5, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20, 
            delay: 1 
          }}
        >
          <motion.div 
            className="chatbot-circle human-made"
            animate={{ 
              rotateY: [0, -360],
              y: [0, -8, 0] 
            }}
            transition={{ 
              rotateY: { repeat: Infinity, duration: 8, ease: "linear" },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" }
            }}
          >
            <img src="/chatbot.png" alt="Chatbot Assistant" className="chatbot-img" />
          </motion.div>
          <div className="chatbot-badge">Assistant</div>
        </motion.div>
      </div>
    </div>
  );
}
