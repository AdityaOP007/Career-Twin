import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './ProfileCreationPage.css';

// 5. Animate Step Transition (Fast and smooth 300-400ms)
const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
    scale: 0.98
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: 'easeOut' }
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 50 : -50,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.35, ease: 'easeIn' }
  })
};

export default function ProfileCreationPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(0);
  const [formData, setFormData] = useState({
    year: '',
    branch: '',
    targetRole: '',
    skills: '',
    studyTime: ''
  });

  // UX States
  const [isThinking, setIsThinking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDelight, setShowDelight] = useState(false);
  const inputRef = useRef(null);

  // 10. Cursor / Focus Intelligence
  useEffect(() => {
    if (inputRef.current && !isThinking) {
      const timer = setTimeout(() => {
        inputRef.current.focus();
      }, 400); // Wait for transition
      return () => clearTimeout(timer);
    }
  }, [step, isThinking]);

  // 11. Human Pause & 7. AI Thinking
  const nextStep = () => {
    // Human pause delay before system reacts
    setTimeout(() => {
      setIsThinking(true);
      // Simulate "Analyzing input..."
      setTimeout(() => {
        setIsThinking(false);
        setDirection(1);
        setStep((prev) => Math.min(prev + 1, 3));
      }, 800);
    }, 150);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectOption = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 9. Delight Micro-Animation & Loading (Removed delight burst at user request)
  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        console.log('Final Form Data:', formData);
        navigate('/skill-gap');
      }, 1000); // 1s processing, then navigate immediately
    }, 150);
  };

  // 1. Real-Time Feedback Helper
  const getFeedback = (val) => {
    if (!val) return null;
    if (val.length > 3) return <span className="feedback-text good">Looks good! ✨</span>;
    return <span className="feedback-text hint">Keep typing...</span>;
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            key="step1"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="form-step-content"
          >
            <h2 className="step-title">Current Status</h2>
            {/* 3. Microcopy */}
            <p className="microcopy">Let's ground your twin in reality. Don't worry, you can always update this later.</p>
            
            <div className="form-group">
              <label>Expected Graduation Year</label>
              <input
                type="text"
                name="year"
                placeholder="e.g. 2026"
                className={`input-field ${formData.year.length > 3 ? 'valid' : ''}`}
                value={formData.year}
                onChange={handleInputChange}
                ref={inputRef}
                required
              />
              {getFeedback(formData.year)}
            </div>
            
            <div className="form-group">
              <label>Engineering Branch</label>
              <input
                type="text"
                name="branch"
                placeholder="e.g. Computer Science"
                className={`input-field ${formData.branch.length > 3 ? 'valid' : ''}`}
                value={formData.branch}
                onChange={handleInputChange}
                required
              />
              {getFeedback(formData.branch)}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="form-step-content"
          >
            <h2 className="step-title">Target Career & Skills</h2>
            <p className="microcopy">This helps us personalize your deterministic roadmap and skill gap analysis.</p>
            
            <div className="form-group">
              <label>Target Career Role</label>
              <input
                type="text"
                name="targetRole"
                placeholder="e.g. Full Stack Engineer"
                className={`input-field ${formData.targetRole.length > 3 ? 'valid' : ''}`}
                value={formData.targetRole}
                onChange={handleInputChange}
                ref={inputRef}
                required
              />
              {getFeedback(formData.targetRole)}
            </div>
            
            <div className="form-group">
              <label>Current Skills</label>
              <input
                type="text"
                name="skills"
                placeholder="e.g. React, Java, Python"
                className={`input-field ${formData.skills.length > 3 ? 'valid' : ''}`}
                value={formData.skills}
                onChange={handleInputChange}
                required
              />
              {getFeedback(formData.skills)}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className="form-step-content"
          >
            <h2 className="step-title">Daily Commitment</h2>
            <p className="microcopy">How much time can you realistically commit to learning every single day?</p>
            
            <div className="form-group">
              <div className="options-grid">
                {['1-2 hours', '3-5 hours', '6+ hours'].map((option) => {
                  const isSelected = formData.studyTime === option;
                  return (
                    // 6. Selection Feedback (glow, scale) & 4. Button Interaction
                    <motion.div
                      key={option}
                      className={`option-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => selectOption('studyTime', option)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      <div className="option-check">
                        {isSelected && (
                          <motion.svg 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"
                          >
                            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
                          </motion.svg>
                        )}
                      </div>
                      <span className="option-label">{option}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  // Calculate Progress (Item 2)
  const progressPercent = Math.round((step / 3) * 100);

  return (
    <div className="profile-page">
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

      {/* 9. Delight Burst Animation */}
      <AnimatePresence>
        {showDelight && (
          <motion.div 
            className="delight-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="burst"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              🎉
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="profile-container">
        <motion.div
          className="profile-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* 8. Personalization Touch (Dynamic Heading) */}
          <motion.h1
            className="profile-heading"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Let's build your <br /> 
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={formData.targetRole || 'journey'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="gradient-text-subtle inline-block"
              >
                {formData.targetRole ? `${formData.targetRole} journey.` : 'profile.'}
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          <div className="profile-form-container">
            {/* 7. AI Thinking Feedback Overlay */}
            <AnimatePresence>
              {(isThinking || isSubmitting) && (
                <motion.div 
                  className="ai-thinking-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="spinner" />
                  <span>{isSubmitting ? "Generating your digital twin..." : "Analyzing your input..."}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 2. Progress Feeling (Animated line & % text) */}
            <div className="progress-system">
              <div className="progress-info">
                <span>Step {step} of 3</span>
                <motion.span 
                  key={progressPercent}
                  initial={{ scale: 1.2, color: 'var(--blue-light)' }} 
                  animate={{ scale: 1, color: 'var(--text-secondary)' }}
                >
                  {progressPercent}% complete
                </motion.span>
              </div>
              <div className="progress-bar-bg">
                <motion.div 
                  className="progress-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>

            <div className="form-content-wrapper">
              <AnimatePresence mode="wait" custom={direction}>
                {renderStep()}
              </AnimatePresence>
            </div>

            <div className="button-row">
              {step > 1 && (
                <motion.button 
                  type="button" 
                  className="btn-back" 
                  onClick={prevStep}
                  whileTap={{ scale: 0.98 }}
                  disabled={isThinking || isSubmitting}
                >
                  Back
                </motion.button>
              )}
              {step < 3 ? (
                <motion.button
                  type="button"
                  className="btn-next"
                  onClick={nextStep}
                  disabled={step === 3 || isThinking || isSubmitting}
                  whileTap={{ scale: 0.98 }}
                >
                  Next Step
                </motion.button>
              ) : (
                <motion.button 
                  type="button" 
                  className="btn-submit" 
                  onClick={handleSubmit}
                  whileTap={{ scale: 0.98 }}
                  disabled={isThinking || isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : 'Complete Profile'}
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
