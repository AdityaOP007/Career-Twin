import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './components/PageTransition';
import LoginPage from './pages/LoginPage';
import ProfileCreationPage from './pages/ProfileCreationPage';
import SkillGapPage from './pages/SkillGapPage';

function App() {
  const location = useLocation();

  return (
    <>
      {/* Routes with Page Transitions */}
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <LoginPage />
                </PageTransition>
              }
            />
            <Route
              path="/profile-creation"
              element={
                <PageTransition>
                  <ProfileCreationPage />
                </PageTransition>
              }
            />
            <Route
              path="/skill-gap"
              element={
                <PageTransition>
                  <SkillGapPage />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
