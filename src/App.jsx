import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './components/PageTransition';
import LoginPage from './pages/LoginPage';

function App() {
  const location = useLocation();

  return (
    <>
      {/* Animated Background */}
      <div className="app-background">
        <div className="blur-orb blur-orb--purple" />
        <div className="blur-orb blur-orb--blue" />
        <div className="blur-orb blur-orb--pink" />
      </div>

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
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
