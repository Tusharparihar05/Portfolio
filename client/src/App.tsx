import { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, ArrowUp } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import './styles/App.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);
      setScrolled(y > 30);
      setShowTopBtn(y > 500);

      // Scroll-spy active section
      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="app">
      {/* Top Scroll Progress Bar */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-fill"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Glassmorphic Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <button
          className="nav-logo"
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
        >
          <span className="nav-logo-bracket">&lt;</span>
          TP
          <span className="nav-logo-bracket">/&gt;</span>
          <span className="nav-logo-name">Tushar Parihar</span>
        </button>

        <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <main>
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="experience"><Experience /></section>
        <section id="hobbies"><Hobbies /></section>
        <section id="contact"><Contact /></section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="nav-logo-bracket">&lt;</span>Tushar Parihar<span className="nav-logo-bracket">/&gt;</span>
            <p className="footer-tagline">Full Stack Developer · Crafting reliable, scalable web experiences.</p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/Tusharparihar05" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://leetcode.com/u/tusharparihar45/" target="_blank" rel="noopener noreferrer">LeetCode</a>
            <a href="https://www.linkedin.com/in/tushar-parihar-4735b2350/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:tusharparihar0408@gmail.com">Email</a>
          </div>
        </div>
        <p className="footer-copy">&copy; 2026 Tushar Parihar. Designed &amp; built with React, TypeScript &amp; Node.js.</p>
      </footer>

      {/* Back to top button */}
      <button
        className={`back-to-top ${showTopBtn ? 'visible' : ''}`}
        onClick={() => scrollToSection('home')}
        aria-label="Scroll back to top"
      >
        <ArrowUp size={20} />
      </button>
    </div>
  );
}

export default App;
