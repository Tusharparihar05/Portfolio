import { useEffect, useRef, useState } from 'react';
import '../styles/Skills.css';

interface Skill {
  name: string;
  level: number;
  icon: string;
  category: string;
  color: string;
}

const SKILLS: Skill[] = [
  // Frontend
  { name: 'React.js', level: 90, icon: '⚛️', category: 'Frontend', color: '#38bdf8' },
  { name: 'TypeScript', level: 85, icon: '📘', category: 'Frontend', color: '#3178c6' },
  { name: 'JavaScript (ES6+)', level: 92, icon: '📜', category: 'Frontend', color: '#facc15' },
  { name: 'HTML5 & CSS3', level: 95, icon: '🎨', category: 'Frontend', color: '#f97316' },
  { name: 'Tailwind CSS', level: 86, icon: '💨', category: 'Frontend', color: '#22d3ee' },

  // Backend & APIs
  { name: 'Node.js', level: 86, icon: '🟢', category: 'Backend', color: '#4ade80' },
  { name: 'Express.js', level: 85, icon: '🚂', category: 'Backend', color: '#94a3b8' },
  { name: 'REST APIs & JWT', level: 88, icon: '🔐', category: 'Backend', color: '#a78bfa' },
  { name: 'FastAPI', level: 74, icon: '⚡', category: 'Backend', color: '#14b8a6' },
  { name: 'Redis Caching', level: 78, icon: '🧠', category: 'Backend', color: '#f43f5e' },

  // Databases
  { name: 'MongoDB', level: 84, icon: '🍃', category: 'Databases', color: '#22c55e' },
  { name: 'MySQL', level: 80, icon: '🗄️', category: 'Databases', color: '#38bdf8' },
  { name: 'Neo4j (Graph DB)', level: 76, icon: '🕸️', category: 'Databases', color: '#0ea5e9' },

  // Core Languages
  { name: 'C / C++ (DSA)', level: 92, icon: '⚙️', category: 'Languages', color: '#60a5fa' },
  { name: 'Java', level: 84, icon: '☕', category: 'Languages', color: '#fb923c' },
  { name: 'Python', level: 86, icon: '🐍', category: 'Languages', color: '#eab308' },
  { name: 'Solidity', level: 74, icon: '🔷', category: 'Languages', color: '#818cf8' },

  // DevOps, Cloud & Web3
  { name: 'Docker & Compose', level: 80, icon: '🐳', category: 'DevOps & Web3', color: '#38bdf8' },
  { name: 'Git & GitHub', level: 92, icon: '📦', category: 'DevOps & Web3', color: '#f97316' },
  { name: 'Linux / Red Hat', level: 82, icon: '🐧', category: 'DevOps & Web3', color: '#ef4444' },
  { name: 'Ethereum / Hardhat', level: 76, icon: '⛓️', category: 'DevOps & Web3', color: '#c084fc' },
  { name: 'IPFS & Web3.js', level: 74, icon: '🌐', category: 'DevOps & Web3', color: '#2dd4bf' },
];

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Databases', 'Languages', 'DevOps & Web3'];

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [barsAnimated, setBarsAnimated] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setBarsAnimated(true), 180);
        }
      },
      { threshold: 0.1 }
    );
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      setBarsAnimated(false);
      const t = setTimeout(() => setBarsAnimated(true), 90);
      return () => clearTimeout(t);
    }
  }, [activeCategory, isVisible]);

  const getLevelLabel = (level: number) =>
    level >= 88 ? 'Expert' : level >= 78 ? 'Advanced' : 'Proficient';

  return (
    <div className={`skills ${isVisible ? 'visible' : ''}`} ref={skillsRef}>
      <div className="skills-container">
        <div className="section-header-center">
          <span className="section-eyebrow">02 · Technical Arsenal</span>
          <h2 className="section-title">Skills &amp; Tech Stack</h2>
          <p className="skills-subtitle">
            Full-stack engineering tools, backend architectures, databases, and core CS foundations I build with every day
          </p>
        </div>

        <div className="skills-layout">
          {/* ── Left: Avatar Panel ── */}
          <div className="skills-avatar-panel">
            <div className="avatar-frame">
              <img
                src="/image_my1.png"
                alt="Tushar Parihar"
                className="avatar-img"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="float-badge float-badge--top-left">⚛️ React / TS</div>
              <div className="float-badge float-badge--top-right">🟢 Node.js</div>
              <div className="float-badge float-badge--bottom-left">🐳 Docker</div>
              <div className="float-badge float-badge--bottom-right">🍃 MongoDB</div>
            </div>

            <div className="avatar-stats">
              <div className="avatar-stat">
                <span className="avatar-stat-num">{SKILLS.length}+</span>
                <span className="avatar-stat-label">Skills</span>
              </div>
              <div className="avatar-stat-divider" />
              <div className="avatar-stat">
                <span className="avatar-stat-num">422</span>
                <span className="avatar-stat-label">LC Solved</span>
              </div>
              <div className="avatar-stat-divider" />
              <div className="avatar-stat">
                <span className="avatar-stat-num">9.18</span>
                <span className="avatar-stat-label">CGPA</span>
              </div>
            </div>
          </div>

          {/* ── Right: Skills Panel ── */}
          <div className="skills-right">
            <div className="category-filter">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="skills-grid">
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-card"
                  style={
                    {
                      animationDelay: `${index * 0.04}s`,
                      '--skill-color': skill.color,
                    } as React.CSSProperties
                  }
                >
                  <div className="skill-glow" style={{ background: skill.color }} />

                  <div className="skill-top">
                    <span className="skill-icon">{skill.icon}</span>
                    <span
                      className="skill-level-badge"
                      style={{
                        color: skill.color,
                        borderColor: skill.color + '44',
                        background: skill.color + '16',
                      }}
                    >
                      {getLevelLabel(skill.level)}
                    </span>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>

                  <div className="skill-progress">
                    <div
                      className="skill-progress-bar"
                      style={{
                        width: barsAnimated ? `${skill.level}%` : '0%',
                        background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
                        transition: `width 1s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.03}s`,
                      }}
                    />
                  </div>

                  <div className="skill-meta">
                    <span className="skill-category-tag">{skill.category}</span>
                    <span className="skill-pct" style={{ color: skill.color }}>
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Engineering Pillars ── */}
        <div className="skills-summary">
          {[
            {
              icon: '🚀',
              title: 'Full Stack Engineering',
              desc: 'React, TypeScript, Node.js, Express & responsive UI systems built for speed',
              color: '#38bdf8',
            },
            {
              icon: '🗄️',
              title: 'Backend & Databases',
              desc: 'REST APIs, JWT auth, rate limiting, MongoDB, MySQL, Neo4j & Redis caching',
              color: '#4ade80',
            },
            {
              icon: '💡',
              title: 'DSA & Algorithms',
              desc: '422+ LeetCode solved, 155-day streak, AlgoUniversity DP Camp & 2× TA',
              color: '#ffa116',
            },
            {
              icon: '🐳',
              title: 'DevOps & Web3',
              desc: 'Docker Compose, Red Hat Linux (RH124), Solidity, Hardhat & IPFS dApps',
              color: '#c084fc',
            },
          ].map((s, i) => (
            <div
              key={s.title}
              className="summary-card"
              style={
                {
                  animationDelay: `${0.15 + i * 0.08}s`,
                  '--sum-color': s.color,
                } as React.CSSProperties
              }
            >
              <div
                className="summary-icon-wrap"
                style={{ background: s.color + '18', border: `1px solid ${s.color}38` }}
              >
                <span className="summary-icon">{s.icon}</span>
              </div>
              <h4 style={{ color: s.color }}>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;
