import { useEffect, useRef, useState } from 'react';
import '../styles/About.css';

const images = [
  { src: '/my_photo.jpeg', label: 'Udaipur, Rajasthan' },
  { src: '/assets/image1.png', label: 'Illustrated · Lake Palace' },
  { src: '/image_my.png', label: 'Night Mode · Developer' },
  { src: '/assets/image2.png', label: 'Coder · Lake Palace' },
];

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (aboutRef.current) observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  const goTo = (next: number) => {
    if (fading || next === current) return;
    setPrev(current);
    setFading(true);
    setTimeout(() => {
      setCurrent(next);
      setPrev(null);
      setFading(false);
    }, 650);
  };

  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => {
      goTo((current + 1) % images.length);
    }, 3800);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, fading, paused]);

  const handleDot = (i: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    goTo(i);
  };

  return (
    <div className={`about ${isVisible ? 'visible' : ''}`} ref={aboutRef}>
      <div className="about-container">
        <div className="section-header-center">
          <span className="section-eyebrow">01 · Get to know me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          {/* ── Slideshow ── */}
          <div className="about-image">
            <div
              className="slideshow-wrapper"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {prev !== null && (
                <img
                  key={`prev-${prev}`}
                  src={images[prev].src}
                  alt="Tushar Parihar"
                  className="slide slide--out"
                />
              )}

              <img
                key={`cur-${current}`}
                src={images[current].src}
                alt="Tushar Parihar"
                className={`slide slide--in ${fading ? 'slide--in-start' : ''}`}
              />

              <div className="image-border" />
              <div className="slide-caption">{images[current].label}</div>

              <div className="slide-dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`slide-dot ${i === current ? 'active' : ''}`}
                    onClick={() => handleDot(i)}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Text ── */}
          <div className="about-text">
            <h3>
              Building <span className="text-gradient">end-to-end products</span> that scale cleanly.
            </h3>
            <p className="about-bio">
              I&apos;m a final-year B.Tech Computer Science student at <strong>JK Lakshmipat University, Jaipur</strong> (CGPA <strong>9.18/10</strong>, Honors List)
              focused on <strong>Full Stack Development</strong>. I specialize in turning complex ideas into fast, resilient web
              applications across the entire stack — from responsive React/TypeScript interfaces to Node.js, Express, MongoDB, Redis, Neo4j, and containerized deployments.
            </p>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-icon">💻</span>
                <div>
                  <h4>Focus</h4>
                  <p>Full Stack Web Development</p>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🎓</span>
                <div>
                  <h4>Education</h4>
                  <p>B.Tech CSE · JKLU (2023–2027)</p>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🧑‍🏫</span>
                <div>
                  <h4>Teaching Assistant</h4>
                  <p>DSA &amp; Algorithms (2 Semesters)</p>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🎯</span>
                <div>
                  <h4>GATE 2026 Qualified</h4>
                  <p>Score 460 · AIR 10929 (CS &amp; IT)</p>
                </div>
              </div>
            </div>

            <p className="about-passion">
              Beyond shipping full-stack apps like <strong>SwarmSec</strong>, <strong>VidyaBot</strong>, <strong>MediChain</strong>, <strong>Land Registry</strong>, <strong>LMS System</strong>, and <strong>CampusFind</strong>,
              I&apos;m deeply passionate about algorithmic problem solving — maintaining a <strong>155-day LeetCode streak</strong> with <strong>319 active days</strong> in 2026
              and earning <strong>14 badges</strong> including the Annual Badge 2026 and 10 consecutive Daily Coding Challenge medals (Mar–Dec 2026).
            </p>

            <div className="about-stats">
              <div className="stat-card">
                <h3>9.18</h3>
                <p>CGPA</p>
              </div>
              <div className="stat-card">
                <h3>427+</h3>
                <p>LeetCode</p>
              </div>
              <div className="stat-card">
                <h3>7+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-card">
                <h3>20+</h3>
                <p>Certs &amp; Badges</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
