import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Curriculum from './components/Curriculum';
import Research from './components/Research';
import StudentList from './components/StudentList';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode for that premium feel
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const spotlightRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  // Dark mode persistence & class toggling
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cursor spotlight (desktop only)
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const handleMouseMove = (e) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.left = `${e.clientX}px`;
        spotlightRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen transition-colors duration-400 bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-hidden">
      {/* Scroll Progress Bar */}
      {!loading && (
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      )}

      {/* Cursor Spotlight */}
      <div ref={spotlightRef} className="cursor-spotlight hidden md:block" />

      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute animate-blob"
          style={{
            top: '-8%', left: '-8%',
            width: '35%', height: '35%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(30, 64, 175, 0.08), transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute animate-blob animation-delay-2000"
          style={{
            top: '20%', right: '-5%',
            width: '30%', height: '30%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.06), transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute animate-blob animation-delay-4000"
          style={{
            bottom: '-8%', left: '25%',
            width: '40%', height: '40%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(8, 145, 178, 0.06), transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10">
        {loading ? <LoadingScreen /> : (
          <>
            <Header darkMode={darkMode} toggleTheme={toggleTheme} />
            <main>
              <Hero />
              <Curriculum />
              <Research />
              <StudentList />
            </main>
            <Footer />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
