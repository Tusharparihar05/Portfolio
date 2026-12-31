import { useEffect, useState, useRef } from 'react';
import { Download, Mail, Github, Linkedin, Code2, Sparkles, ArrowRight } from 'lucide-react';
import '../styles/Hero.css';

const ROLES = [
  'Full Stack Developer',
  'MERN & TypeScript Engineer',
  'Backend & API Architect',
  '427+ LeetCode Problem Solver',
  'Web3 & AI Builder',
];

function Hero() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const i = loopNum % ROLES.length;
    const fullText = ROLES[i];

    const delay = isDeleting ? 45 : text === fullText ? 1800 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && text === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      } else {
        setText(
          isDeleting
            ? fullText.substring(0, text.length - 1)
            : fullText.substring(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.cv-dropdown-wrapper')) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
      {/* Interactive Aurora & Grid Background */}
      <div className="hero-bg" aria-hidden="true">
        <div
          className="hero-spotlight"
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(56, 189, 248, 0.14), transparent 55%)`,
          }}
        />
        <div className="hero-grid" />
        <div className="floating-shapes">
          <div className="shape shape1" />
          <div className="shape shape2" />
          <div className="shape shape3" />
          <div className="shape shape4" />
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <div className="status-pill">
            <span className="status-dot" />
            <span>Open to Full-Stack &amp; SDE Opportunities</span>
          </div>

          <p className="greeting">Namaste &amp; Hello, I&apos;m</p>
          <h1 className="name">Tushar Parihar</h1>

          <div className="typewriter-container">
            <span className="typewriter-prefix">&gt;_</span>
            <span className="typewriter-text">{text}</span>
            <span className="cursor">|</span>
          </div>

          <p className="description">
            Final-year B.Tech Computer Science student at JKLU (<strong>9.18 CGPA</strong>) crafting
            scalable full-stack web apps with <strong>React, TypeScript, Node.js, Express, MongoDB &amp; Redis</strong>.
            Strong DSA foundations with <strong>427+ LeetCode</strong> problems solved &amp; <strong>14 badges</strong> earned.
          </p>

          {/* Compact Quick Metrics */}
          <div className="hero-metrics">
            <div className="hero-metric">
              <span className="hero-metric-val">427+</span>
              <span className="hero-metric-lbl">LeetCode Solved</span>
            </div>
            <div className="hero-metric-sep" />
            <div className="hero-metric">
              <span className="hero-metric-val">7+</span>
              <span className="hero-metric-lbl">Projects Built</span>
            </div>
            <div className="hero-metric-sep" />
            <div className="hero-metric">
              <span className="hero-metric-val">9.18</span>
              <span className="hero-metric-lbl">B.Tech CGPA</span>
            </div>
            <div className="hero-metric-sep" />
            <div className="hero-metric">
              <span className="hero-metric-val">14</span>
              <span className="hero-metric-lbl">LC Badges</span>
            </div>
          </div>

          <div className="hero-buttons">
            <div className="cv-dropdown-wrapper">
              <button
                className="btn-primary"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <Download size={18} />
                <span>Download Resume</span>
                <span className={`caret ${showDropdown ? 'open' : ''}`}>▾</span>
              </button>

              {showDropdown && (
                <div className="cv-dropdown">
                  <a
                    href="/My_Resume.pdf"
                    download="Tushar_Parihar_FullStack_Resume.pdf"
                    className="cv-dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="cv-icon">🚀</span>
                    <div>
                      <strong>Full Stack Resume (PDF)</strong>
                      <p>React, Node, TypeScript &amp; APIs</p>
                    </div>
                  </a>
                  <a
                    href="/Tushar_Resume_SDE.pdf"
                    download="Tushar_Parihar_SDE_Resume.pdf"
                    className="cv-dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    <span className="cv-icon">💻</span>
                    <div>
                      <strong>SDE Resume (PDF)</strong>
                      <p>Core CS, ML &amp; Full Stack</p>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <button
              className="btn-secondary"
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span>View Projects</span>
              <ArrowRight size={17} />
            </button>

            <button
              className="btn-ghost"
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <Mail size={17} />
              <span>Contact</span>
            </button>
          </div>

          {/* Quick Social Row */}
          <div className="hero-socials">
            <a
              href="https://github.com/Tusharparihar05"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="https://leetcode.com/u/tusharparihar45/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill hero-social-pill--lc"
            >
              <Code2 size={16} /> LeetCode
            </a>
            <a
              href="https://www.linkedin.com/in/tushar-parihar-4735b2350/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-pill hero-social-pill--li"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Hero Avatar with Orbiting Stack Badges */}
        <div className="hero-avatar">
          <div className="avatar-container">
            <div className="avatar-ring avatar-ring--outer" />
            <div className="avatar-ring avatar-ring--inner" />
            <div className="avatar-glow" />
            <img src="/image_my.png" alt="Tushar Parihar — Full Stack Developer" />

            <div className="orbit-badge orbit-badge--1">
              <span>⚛️</span> React &amp; TS
            </div>
            <div className="orbit-badge orbit-badge--2">
              <span>🟢</span> Node.js
            </div>
            <div className="orbit-badge orbit-badge--3">
              <span>🔥</span> 155d Streak
            </div>
            <div className="orbit-badge orbit-badge--4">
              <Sparkles size={13} /> Docker &amp; AI
            </div>
          </div>
        </div>
      </div>

      <button
        className="scroll-indicator"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to About section"
      >
        <div className="mouse">
          <div className="wheel" />
        </div>
        <span>Explore</span>
      </button>
    </div>
  );
}

export default Hero;
