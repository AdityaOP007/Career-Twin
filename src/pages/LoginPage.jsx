import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform, animate, useInView } from 'framer-motion';
import './LoginPage.css';

// Centralized animation config matching GitHub's specs
const motionConfig = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-50px" },
  transition: { staggerChildren: 0.08 }
};

const staggerItem = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
};

export default function LoginPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  // Dashboard Tab State
  const [activeTab, setActiveTab] = useState('Overview');
  const dashboardTabs = ['Overview', 'Roadmap', 'Skill Gaps'];

  // Dashboard Score Counting
  const scoreRef = useRef(null);
  const scoreInView = useInView(scoreRef, { once: true, margin: "-50px" });
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (scoreInView) {
      const controls = animate(0, 42, {
        duration: 2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(value) {
          setScore(Math.round(value));
        }
      });
      return () => controls.stop();
    }
  }, [scoreInView]);

  // Lock body scroll when modal opens
  useEffect(() => {
    if (showLogin) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [showLogin]);

  // Gentle scroll fading for hero
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, -40]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowLogin(false);
      alert(isLogin ? "Simulated Login Success!" : "Simulated Sign Up Success!");
    }, 1200);
  };

  return (
    <div className="login-page">
      {/* Background Texture Overlay */}
      <div className="noise-bg"></div>

      {/* ===== Navbar ===== */}
      <motion.nav
        className="navbar"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-left">
          <a href="#" className="nav-logo">
            <svg height="32" viewBox="0 0 16 16" width="32" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
            </svg>
            <span className="nav-logo-text">Digital Twin</span>
          </a>
        </div>
        <div className="nav-right" style={{ display: 'flex', gap: '12px' }}>
          <button className="nav-btn-signin" onClick={() => { setIsLogin(true); setShowLogin(true); }}>
            Sign in
          </button>
          <button className="nav-btn-signup" onClick={() => { setIsLogin(false); setShowLogin(true); }}>
            Sign up
          </button>
        </div>
      </motion.nav>

      {/* ===== Hero Section ===== */}
      <div className="hero-container">
        <div className="hero-glow-bg"></div>
        <motion.div
          className="hero-section"
          style={{ opacity: heroOpacity, y: heroY }}
        >


          <motion.h1
            className="hero-heading"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Know exactly what to <br /> <span className="gradient-text-subtle">learn next.</span>
          </motion.h1>

          <motion.p
            className="hero-subtext"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <br />Understand your Skills and Goals. <br />Simulates your outcomes. Guides your decisions.
          </motion.p>

          <motion.div
            className="hero-cta-wrapper"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <form className="hero-cta" onSubmit={(e) => { e.preventDefault(); setIsLogin(false); setShowLogin(true); }}>
              <input
                type="email"
                name="email"
                className="hero-email-input"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <button type="submit" className="hero-btn-primary soft-glow-btn">
                Map your career
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>

      <div className="content-container">
        {/* ===== Dashboard Simulation ===== */}
        <section className="dashboard-section-container">
          <motion.h2 className="section-title" {...motionConfig} style={{ marginBottom: '32px' }}>
            How it works
          </motion.h2>
          <motion.div
            className="dashboard-preview-wrapper"
            {...motionConfig}
          >
            <div className="dashboard-panel">
              <div className="dashboard-header">
                <div className="dashboard-tabs">
                  {dashboardTabs.map((tab) => (
                    <div 
                      key={tab}
                      className={`tab ${activeTab === tab ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div 
                          layoutId="active-tab-indicator"
                          className="tab-indicator"
                          transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="dashboard-body" ref={scoreRef}>
                <AnimatePresence mode="wait">
                  {activeTab === 'Overview' && (
                    <motion.div 
                      key="overview"
                      className="dashboard-grid-layout"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <motion.div 
                        className="dashboard-card"
                        variants={staggerItem}
                        initial="initial"
                        whileInView="whileInView"
                        viewport={{ once: true, margin: "-50px" }}
                      >
                        <h3 className="card-title">Career Readiness</h3>
                        <div className="score-display">
                          <span className="score-value">{score}<span style={{ fontSize: '1rem' }}>%</span></span>
                        </div>
                        <p className="card-meta">Full Stack Developer track</p>
                      </motion.div>

                      <motion.div 
                        className="dashboard-card roadmap-card"
                        variants={staggerContainer}
                        initial="initial"
                        whileInView="whileInView"
                      >
                        <h3 className="card-title">Generated Path</h3>

                        <motion.div className="list-item active" variants={staggerItem}>
                          <div className="item-status">
                            <svg fill="#58a6ff" viewBox="0 0 16 16" width="16" height="16"><path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm3.78-9.72a.751.751 0 0 0-1.06-1.06L6.75 9.19 5.28 7.72a.751.751 0 0 0-1.06 1.06l2 2a.751.751 0 0 0 1.06 0l4.5-4.5Z"></path></svg>
                          </div>
                          <div className="item-info">
                            <h4>Master React Component Lifecycles</h4>
                            <p>Estimated 4 hours</p>
                          </div>
                        </motion.div>

                        <motion.div className="list-item" variants={staggerItem}>
                          <div className="item-status stroke-only">
                            <svg fill="#8b949e" viewBox="0 0 16 16" width="16" height="16"><path d="M8 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"></path></svg>
                          </div>
                          <div className="item-info">
                            <h4>Build full-stack CRUD App</h4>
                            <p>Estimated 12 hours</p>
                          </div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}

                  {activeTab === 'Roadmap' && (
                    <motion.div 
                      key="roadmap"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="dashboard-full-card dashboard-card"
                    >
                      <h3 className="card-title">Complete Trajectory</h3>
                      
                      <div className="roadmap-flowchart">
                        <div className="flow-spine"></div>

                        <div className="flow-tier">
                          <div className="flow-node highlight">
                            Frontend Basics
                            <span className="node-check purple">✓</span>
                          </div>
                          
                          <div className="flow-branches">
                            <div className="flow-branch-group">
                              <div className="flow-node secondary">
                                HTML
                                <span className="node-check purple">✓</span>
                              </div>
                              <div className="flow-node secondary">
                                CSS
                                <span className="node-check purple">✓</span>
                              </div>
                            </div>
                            <div className="flow-node secondary">
                              JavaScript
                              <span className="node-check gray"></span>
                            </div>
                          </div>
                        </div>

                        <div className="flow-tier">
                          <div className="flow-node highlight">
                            Version Control Systems
                          </div>
                          <div className="flow-branches horizontal">
                            <div className="flow-node secondary">
                              Git
                              <span className="node-check purple">✓</span>
                            </div>
                            <div className="flow-node secondary">
                              GitHub
                              <span className="node-check green">✓</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'Skill Gaps' && (
                    <motion.div 
                      key="skills"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="dashboard-full-card dashboard-card"
                    >
                      <h3 className="card-title">Missing Dependencies</h3>
                      <div className="gap-item">
                        <div className="gap-info">
                          <h4>Docker / Kubernetes</h4>
                          <p>Required in 85% of target roles</p>
                        </div>
                        <span className="gap-badge critical">Critical</span>
                      </div>
                      <div className="gap-item">
                        <div className="gap-info">
                          <h4>AWS Cloud Practitioner</h4>
                          <p>Required in 60% of target roles</p>
                        </div>
                        <span className="gap-badge warning">High Priority</span>
                      </div>
                      <div className="gap-item">
                        <div className="gap-info">
                          <h4>GraphQL</h4>
                          <p>Preferred in 40% of target roles</p>
                        </div>
                        <span className="gap-badge optional">Optional</span>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ===== How It Works ===== */}
        <section className="section-container">
          <motion.h2 className="section-title" {...motionConfig} transition={{ ...motionConfig.transition, delay: 0.1 }}>
            Workflow
          </motion.h2>

          <div className="steps-container">
            <div className="steps-line"></div>
            <div className="steps-grid">
              {[
                { id: '1', title: 'Declare your stack', desc: 'Input your skills, tools, and goals just like code dependencies.' },
                { id: '2', title: 'Compile outcomes', desc: 'Our engine processes 10,000+ data points to simulate your deterministic path.' },
                { id: '3', title: 'Merge to routine', desc: 'Deploy an actionable, daily path merged directly into your development cycle.' }
              ].map((step, idx) => (
                <motion.div
                  key={step.id}
                  className="step-card"
                  {...motionConfig}
                  transition={{ ...motionConfig.transition, delay: 0.1 + (idx * 0.08) }}
                >
                  <div className="step-badge-wrapper">
                    <div className="step-node"></div>
                    <div className="step-badge">Phase {step.id}</div>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Features Highlights ===== */}
        <section className="section-container">
          <motion.h2 className="section-title" {...motionConfig} transition={{ ...motionConfig.transition, delay: 0.1 }}>
            Features
          </motion.h2>

          <div className="features-grid">
            {[
              { title: 'AI Simulation Environment', desc: 'Test how new skills affect your hiring probability without spending months studying first.' },
              { title: 'Deterministic Skill Mapping', desc: 'Identify exactly what you are missing based on production requirements. No guesswork.' },
              { title: 'Continuous Integration', desc: 'As industry trends change, your roadmap automatically updates its curriculum definitions.' },
              { title: 'Daily Progress Checks', desc: 'Commit to your daily goals and track your readiness score as it compiles over time.' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                className="feature-card"
                {...motionConfig}
                transition={{ ...motionConfig.transition, delay: 0.1 + (idx * 0.08) }}
              >
                <div className="feature-icon-wrapper">
                  <svg fill="currentColor" viewBox="0 0 16 16" width="24" height="24"><path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.142.75.75 0 1 1-1.498.07 4.5 4.5 0 0 0-8.99 0 .75.75 0 0 1-1.498-.07 6.004 6.004 0 0 1 3.431-5.142 3.999 3.999 0 1 1 5.123 0ZM10.5 5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"></path></svg>
                </div>
                <div className="feature-content">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ===== Bottom CTA ===== */}
        <section className="section-container border-top">
          <motion.div
            className="bottom-cta-container"
            {...motionConfig}
          >
            <h2>Stop guessing your career path.</h2>
            <p>Gain absolute clarity and join the developers engineering their future.</p>
            <button
              className="hero-btn-primary cta-pulse"
              onClick={() => { setIsLogin(false); setShowLogin(true); }}
            >
              Start building
            </button>
          </motion.div>
        </section>
      </div>

      {/* ===== Minimalist Login Modal ===== */}
      {createPortal(
        <AnimatePresence>
          {showLogin && (
            <motion.div
              className="login-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowLogin(false)}
            >
              <motion.div
                className="login-modal"
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 15 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-header">
                  <h2>{isLogin ? 'Sign in to Digital Twin' : 'Create an account'}</h2>
                </div>

                <div className="modal-body">
                  <form className="login-modal-form" onSubmit={handleAuthSubmit}>
                    {!isLogin && (
                      <div className="form-group">
                        <label>Username or Full Name</label>
                        <input
                          name="name"
                          type="text"
                          className="input-field"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    )}

                    <div className="form-group">
                      <label>Email address</label>
                      <input
                        name="email"
                        type="email"
                        className="input-field"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        Password
                        {isLogin && <a href="#" className="forgot-password">Forgot password?</a>}
                      </label>
                      <input
                        name="password"
                        type="password"
                        className="input-field"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="modal-btn-primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Authenticating...' : (isLogin ? 'Sign in' : 'Create account')}
                    </button>
                  </form>

                  <div className="modal-footer">
                    <p>
                      {isLogin ? 'New to Digital Twin? ' : 'Already have an account? '}
                      <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(!isLogin); }}>
                        {isLogin ? 'Create an account' : 'Sign in.'}
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
