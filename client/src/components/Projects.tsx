import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Play, X, Zap, Shield, Brain, Database, Layers } from 'lucide-react';
import '../styles/Projects.css';

interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubLink: string;
  liveLink?: string;
  videoUrl?: string;
  demoLink?: string;
  category: 'Full Stack' | 'AI & Cloud' | 'Blockchain';
  image: string;
  status?: 'deployed' | 'major' | 'academic';
  highlights?: string[];
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: 'SwarmSec — Multi-Agent Cloud Security',
    description:
      'Autonomous multi-agent cybersecurity platform protecting Docker container networks in real time. Orchestrates 6 specialized AI agents (Detection, Graph Context, Remediation, Sandbox Verification, Deployment, Mongo Logger) across Suricata IDS, OpenAI/Groq LLMs with RAG Company Memory, Neo4j blast-radius topology, Redis pub/sub, and MongoDB audit logs — achieving a 95% sandbox pass rate across 40 verified incidents, plus a live interactive React web console.',
    techStack: ['React', 'TypeScript', 'Python', 'Docker', 'Neo4j', 'Redis', 'MongoDB', 'Suricata'],
    githubLink: 'https://github.com/Tusharparihar05/swarmsec',
    liveLink: 'https://web-self-gamma-81.vercel.app/',
    category: 'AI & Cloud',
    image: '/assets/swarmsec.svg',
    status: 'deployed',
    featured: true,
    highlights: ['Live on Vercel', '6 AI Agents', '95% Sandbox Pass', 'RAG Memory'],
  },
  {
    title: 'VidyaBot — AI Learning Portal',
    description:
      'Full-stack concept learning platform delivering three parallel outputs for any student query: Markdown explanations with KaTeX & Chart.js, custom HTML5 Canvas whiteboard animations, and HeyGen AI avatar videos. Engineered with React/TypeScript, Node.js/Express, JWT + bcrypt auth, rate limiting, three-layer Redis → MongoDB caching, and a Python/FastAPI Manim rendering microservice.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'FastAPI', 'Docker'],
    githubLink: 'https://github.com/Tusharparihar05/VidyaBot-AI-Powered-Concept-Learning-Portal',
    demoLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7466376431300706304/',
    category: 'Full Stack',
    image: '/assets/vidhya_bot.png',
    status: 'academic',
    featured: true,
    highlights: ['JWT & Rate Limiting', 'Redis Caching', 'FastAPI + Manim', 'Docker Compose'],
  },
  {
    title: 'MediChain — Blockchain Healthcare',
    description:
      'Full-stack decentralized healthcare platform combining MERN infrastructure with Ethereum smart contracts. Features tamper-proof records with keccak256 anchoring, ERC-721 appointment NFTs, AI report analysis in 20+ languages via Groq LLaMA 3.3 70B, real-time patient queues, Razorpay/UPI payments, emergency GPS SOS, and doctor license verification.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Ethereum', 'Solidity', 'Hardhat', 'IPFS', 'Razorpay'],
    githubLink: 'https://github.com/Tusharparihar05/hospital-blockchain-project',
    liveLink: 'https://hospital-blockchain-project.vercel.app/',
    demoLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7466854006531846144/',
    category: 'Full Stack',
    image: '/assets/hospital.svg',
    status: 'deployed',
    featured: true,
    highlights: ['Live on Vercel', '4 Smart Contracts', 'AI Report Analysis', 'Razorpay UPI'],
  },
  {
    title: 'LMS System — Role-Based Platform',
    description:
      'Full-stack Learning Management System with an Academic Performance Evaluator. Provides dedicated Admin, Faculty, and Student dashboards to manage courses, quizzes, study materials, automated grading, and real-time analytics backed by Node.js, Express, and MongoDB.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    githubLink: 'https://github.com/sarthakpdt/LMS-System-Minor-Project',
    videoUrl: '/assets/lms.mp4',
    category: 'Full Stack',
    image: '/assets/lms.svg',
    status: 'academic',
    highlights: ['Role-Based Access', 'Auto Grading', 'Analytics Dashboard'],
  },
  {
    title: 'Blockchain Land Registry',
    description:
      'Live decentralized land registry deployed on Polygon Amoy enabling wallet-less title verification, scannable QR verification certificates, duplicate-plot & deed-hash fraud guards, client-side PDF digital-signature forensics & OCR (English + Hindi), Pinata V3 IPFS storage, smart contract escrow, immutable ownership history, and OpenStreetMap search.',
    techStack: ['React', 'Polygon', 'Solidity', 'Ethers.js', 'IPFS', 'Hardhat', 'OpenZeppelin'],
    githubLink: 'https://github.com/Tusharparihar05/land-registry-web3',
    liveLink: 'https://land-registry-web3.vercel.app',
    category: 'Blockchain',
    image: '/assets/land-registry.svg',
    status: 'deployed',
    featured: true,
    highlights: ['Live on Vercel', 'Polygon Amoy', 'QR Certificates', 'PDF Forensics & OCR'],
  },
  {
    title: 'EduLocker — Document Vault',
    description:
      'Decentralized academic document storage and verification dApp using Ethereum, IPFS, Solidity, and React. Ensures authenticity and eliminates certificate fraud via on-chain hash anchoring and tamper-proof retrieval.',
    techStack: ['React', 'Ethereum', 'Solidity', 'IPFS', 'JavaScript'],
    githubLink: 'https://github.com/Tusharparihar05/edulocker',
    liveLink: 'https://tusharedulocker.vercel.app/',
    videoUrl: '/assets/edulocker-demo.mp4',
    category: 'Blockchain',
    image: '/assets/edulocker.svg',
    status: 'deployed',
    highlights: ['Live on Vercel', 'On-chain Hashing', 'IPFS Storage'],
  },
  {
    title: 'CampusFind — Lost & Found Portal',
    description:
      'Clean, responsive Campus Lost & Found portal crafted with semantic HTML5, modern CSS3, Flexbox, and mobile-first media queries. Built to help college students report and track lost or found belongings across campus seamlessly.',
    techStack: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Design'],
    githubLink: 'https://github.com/Tusharparihar05/CampusFind',
    category: 'Full Stack',
    image: '/assets/campusfind.svg',
    status: 'academic',
    highlights: ['Semantic HTML5', 'Mobile-First UI', 'Zero Frameworks'],
  },
];

const CATEGORIES = ['All', 'Full Stack', 'AI & Cloud', 'Blockchain'];

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [videoModal, setVideoModal] = useState<string | null>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08 }
    );
    if (projectsRef.current) observer.observe(projectsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVideoModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const getHighlightIcon = (highlight: string) => {
    const lower = highlight.toLowerCase();
    if (lower.includes('contract') || lower.includes('polygon') || lower.includes('sandbox'))
      return <Shield size={12} />;
    if (lower.includes('ai') || lower.includes('llm') || lower.includes('agent'))
      return <Brain size={12} />;
    if (lower.includes('redis') || lower.includes('neo4j') || lower.includes('ipfs') || lower.includes('docker'))
      return <Database size={12} />;
    if (lower.includes('role') || lower.includes('html') || lower.includes('ui'))
      return <Layers size={12} />;
    return <Zap size={12} />;
  };

  return (
    <>
      <div className={`projects ${isVisible ? 'visible' : ''}`} ref={projectsRef}>
        <div className="projects-container">
          <div className="section-header-center">
            <span className="section-eyebrow">03 · Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="projects-subtitle">
              Production-minded full-stack platforms, autonomous AI systems, and Web3 applications engineered end-to-end
            </p>
          </div>

          <div className="project-filter">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
                <span className="filter-count">
                  {category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length}
                </span>
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article
                key={project.title}
                className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="project-card-inner">
                  <div className="project-image-wrapper">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="project-image"
                      loading="lazy"
                    />
                    {project.status && (
                      <span className={`project-status-badge ${project.status}`}>
                        {project.status === 'deployed'
                          ? '● Live'
                          : project.status === 'major'
                          ? '★ Major Project'
                          : '◆ Academic'}
                      </span>
                    )}
                  </div>

                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  {project.highlights && (
                    <div className="project-highlights">
                      {project.highlights.map((highlight) => (
                        <span key={highlight} className="project-highlight">
                          {getHighlightIcon(highlight)}
                          {highlight}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="project-tech">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.githubLink}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} />
                      <span>Source Code</span>
                    </a>

                    {project.videoUrl && (
                      <button
                        className="project-link project-link-btn"
                        onClick={() => setVideoModal(project.videoUrl!)}
                      >
                        <Play size={16} />
                        <span>Watch Demo</span>
                      </button>
                    )}

                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        className="project-link project-link-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Play size={16} />
                        <span>Demo Post</span>
                      </a>
                    )}

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        className="project-link live-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={16} />
                        <span>Live App</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {videoModal && (
        <div className="video-modal-overlay" onClick={() => setVideoModal(null)}>
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="video-modal-close"
              onClick={() => setVideoModal(null)}
              aria-label="Close video modal"
            >
              <X size={22} />
            </button>
            <video
              className="video-modal-player"
              src={videoModal}
              controls
              autoPlay
              playsInline
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
}

export default Projects;
