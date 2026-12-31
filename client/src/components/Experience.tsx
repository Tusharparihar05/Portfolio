import { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Award,
  X,
  ExternalLink,
  ChevronRight,
  Flame,
  Trophy,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import '../styles/Experience.css';

interface TimelineItem {
  type: 'education' | 'experience' | 'achievement';
  title: string;
  organization: string;
  location: string;
  date: string;
  current?: boolean;
  description: string[];
  icon: 'education' | 'experience' | 'achievement';
}

interface CertificationCard {
  id: string;
  category: 'Certifications' | 'LeetCode Badges' | 'Hackathons & Events';
  title: string;
  issuer: string;
  date: string;
  badge: string;
  color: string;
  fileType: 'pdf' | 'image';
  filePath: string;
  thumbPath?: string;
  verifyUrl?: string;
  avatarType?: string;
}

const TIMELINE: TimelineItem[] = [
  {
    type: 'experience',
    title: 'Teaching Assistant — Design & Analysis of Algorithms',
    organization: 'JK Lakshmipat University',
    location: 'Jaipur, Rajasthan',
    date: 'Jan 2026 – May 2026',
    description: [
      'Guided undergraduate students through algorithm design, complexity analysis, and problem-solving',
      'Evaluated programming assignments and helped streamline course operations',
    ],
    icon: 'experience',
  },
  {
    type: 'experience',
    title: 'Teaching Assistant — Data Structures & Algorithms',
    organization: 'JK Lakshmipat University',
    location: 'Jaipur, Rajasthan',
    date: 'Jul 2025 – Dec 2025',
    description: [
      'Supported students with data structure design, implementation, and debugging across lab assignments',
      'Mentored peers on writing clean, optimal C++/Java solutions',
    ],
    icon: 'experience',
  },
  {
    type: 'achievement',
    title: 'GATE 2026 Qualified (CS & IT)',
    organization: 'IIT Guwahati / NCB-GATE',
    location: 'All India',
    date: 'Feb 2026',
    description: [
      'GATE Score: 460 · All India Rank: 10929 among 211,020 candidates',
      'Score card valid through 31st March 2029',
    ],
    icon: 'achievement',
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'JK Lakshmipat University',
    location: 'Jaipur, Rajasthan',
    date: '2023 – Expected Jul 2027',
    description: [
      'CGPA: 9.18 / 10 (University Honors List)',
      'Core Focus: Full Stack Development, DSA, DBMS, OOP, Blockchain & Cloud Systems',
    ],
    icon: 'education',
  },
  {
    type: 'education',
    title: '12th Science (Senior Secondary)',
    organization: 'Shivprakash Memorial School',
    location: 'Silvassa',
    date: 'May 2023',
    description: [
      'Percentage: 73%',
      'Strong foundation in Mathematics, Physics, and Computer Science',
    ],
    icon: 'education',
  },
];

const CERTIFICATIONS: CertificationCard[] = [
  // Certifications & Academic Honors
  {
    id: 'algouniv-dp',
    category: 'Certifications',
    title: 'Dynamic Programming Camp',
    issuer: 'AlgoUniversity (Codeforces Master)',
    date: '2026',
    badge: 'Matrix Exp & SQRT Decomp',
    color: '#ef4444',
    fileType: 'image',
    filePath: '/certs/algouniversity-dp.png',
    thumbPath: '/certs/algouniversity-dp.png',
  },
  {
    id: 'redhat',
    category: 'Certifications',
    title: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat Academy · Ver 9.3',
    date: 'Apr 2025',
    badge: 'Verified Badge',
    color: '#ee0000',
    fileType: 'pdf',
    filePath: '/RedHatSystemAdministrationIRH124-RHA-Ver.9.3_Badge20250419-27-7z3x0f.pdf',
    verifyUrl: 'https://www.credly.com/go/tztAakDN',
    avatarType: 'linux',
  },
  {
    id: 'java-prog',
    category: 'Certifications',
    title: 'Programming using Java',
    issuer: 'Infosys Springboard',
    date: 'Sep 2025',
    badge: 'Course Completion',
    color: '#f59e0b',
    fileType: 'pdf',
    filePath: '/java_certification_1.pdf',
    avatarType: 'java',
  },
  {
    id: 'java-found',
    category: 'Certifications',
    title: 'Java Foundation Certification',
    issuer: 'Infosys Springboard',
    date: 'Oct 2025',
    badge: 'Achievement',
    color: '#38bdf8',
    fileType: 'pdf',
    filePath: '/java_certification_2.pdf',
    avatarType: 'java',
  },
  {
    id: 'gate',
    category: 'Certifications',
    title: 'GATE 2026 Score Card',
    issuer: 'IIT Guwahati · NCB-GATE',
    date: 'Feb 2026',
    badge: 'AIR 10929 · Score 460',
    color: '#a78bfa',
    fileType: 'pdf',
    filePath: '/Tushar_ScoreCard.pdf',
    avatarType: 'gate',
  },

  // Hackathons & Cloud Events
  {
    id: 'adobe-hack',
    category: 'Hackathons & Events',
    title: 'Adobe University Hackathon',
    issuer: 'Adobe · JKLU',
    date: '2026',
    badge: 'Participation',
    color: '#f43f5e',
    fileType: 'pdf',
    filePath: '/certs/adobe-hackathon.pdf',
    avatarType: 'adobe',
  },
  {
    id: 'aws-summit',
    category: 'Hackathons & Events',
    title: 'AWS Summit India Online',
    issuer: 'Amazon Web Services',
    date: 'Jun 2026',
    badge: 'Badge of Attendance',
    color: '#fb923c',
    fileType: 'pdf',
    filePath: '/certs/aws-summit-2026.pdf',
    avatarType: 'aws',
  },

  // LeetCode Milestone Badges
  {
    id: 'lc-annual',
    category: 'LeetCode Badges',
    title: 'Annual Badge 2026',
    issuer: 'LeetCode',
    date: 'Dec 2026',
    badge: '319+ Active Days',
    color: '#facc15',
    fileType: 'image',
    filePath: '/certs/annual-badge-2026.png',
    thumbPath: '/certs/annual-badge-2026.png',
  },
  {
    id: 'lc-200',
    category: 'LeetCode Badges',
    title: '200 Days Badge 2026',
    issuer: 'LeetCode',
    date: 'Sep 2026',
    badge: '200+ Days Streak',
    color: '#fb7185',
    fileType: 'image',
    filePath: '/certs/200-days-badge.png',
    thumbPath: '/certs/200-days-badge.png',
  },
  {
    id: 'lc-100',
    category: 'LeetCode Badges',
    title: '100 Days Badge 2026',
    issuer: 'LeetCode',
    date: 'May 2026',
    badge: '100+ Days Streak',
    color: '#f97316',
    fileType: 'image',
    filePath: '/certs/100-days-badge.png',
    thumbPath: '/certs/100-days-badge.png',
  },
  {
    id: 'lc-50',
    category: 'LeetCode Badges',
    title: '50 Days Badge 2026',
    issuer: 'LeetCode',
    date: 'Apr 2026',
    badge: '50+ Days Streak',
    color: '#ffa116',
    fileType: 'image',
    filePath: '/certs/50-days-badge.png',
    thumbPath: '/certs/50-days-badge.png',
  },

  // LeetCode Monthly DCC Badges (Mar – Dec 2026)
  {
    id: 'lc-dec',
    category: 'LeetCode Badges',
    title: 'December DCC 2026',
    issuer: 'LeetCode',
    date: 'Dec 2026',
    badge: 'Daily Challenge',
    color: '#f43f5e',
    fileType: 'image',
    filePath: '/certs/december-dcc.png',
    thumbPath: '/certs/december-dcc.png',
  },
  {
    id: 'lc-nov',
    category: 'LeetCode Badges',
    title: 'November DCC 2026',
    issuer: 'LeetCode',
    date: 'Nov 2026',
    badge: 'Animated Badge',
    color: '#c084fc',
    fileType: 'image',
    filePath: '/certs/november-dcc.gif',
    thumbPath: '/certs/november-dcc.gif',
  },
  {
    id: 'lc-oct',
    category: 'LeetCode Badges',
    title: 'October DCC 2026',
    issuer: 'LeetCode',
    date: 'Oct 2026',
    badge: 'Daily Challenge',
    color: '#f97316',
    fileType: 'image',
    filePath: '/certs/october-dcc.png',
    thumbPath: '/certs/october-dcc.png',
  },
  {
    id: 'lc-sep',
    category: 'LeetCode Badges',
    title: 'September DCC 2026',
    issuer: 'LeetCode',
    date: 'Sep 2026',
    badge: 'Daily Challenge',
    color: '#2dd4bf',
    fileType: 'image',
    filePath: '/certs/september-dcc.png',
    thumbPath: '/certs/september-dcc.png',
  },
  {
    id: 'lc-aug',
    category: 'LeetCode Badges',
    title: 'August DCC 2026',
    issuer: 'LeetCode',
    date: 'Aug 2026',
    badge: 'Daily Challenge',
    color: '#34d399',
    fileType: 'image',
    filePath: '/certs/august-dcc.png',
    thumbPath: '/certs/august-dcc.png',
  },
  {
    id: 'lc-jul',
    category: 'LeetCode Badges',
    title: 'July DCC 2026',
    issuer: 'LeetCode',
    date: 'Jul 2026',
    badge: 'Daily Challenge',
    color: '#38bdf8',
    fileType: 'image',
    filePath: '/certs/july-dcc.png',
    thumbPath: '/certs/july-dcc.png',
  },
  {
    id: 'lc-jun',
    category: 'LeetCode Badges',
    title: 'June DCC 2026',
    issuer: 'LeetCode',
    date: 'Jun 2026',
    badge: 'Daily Challenge',
    color: '#fbbf24',
    fileType: 'image',
    filePath: '/certs/june-dcc.png',
    thumbPath: '/certs/june-dcc.png',
  },
  {
    id: 'lc-may',
    category: 'LeetCode Badges',
    title: 'May DCC 2026',
    issuer: 'LeetCode',
    date: 'May 2026',
    badge: 'Daily Challenge',
    color: '#f59e0b',
    fileType: 'image',
    filePath: '/certs/may-dcc.png',
    thumbPath: '/certs/may-dcc.png',
  },
  {
    id: 'lc-apr',
    category: 'LeetCode Badges',
    title: 'April DCC 2026',
    issuer: 'LeetCode',
    date: 'Apr 2026',
    badge: 'Daily Challenge',
    color: '#60a5fa',
    fileType: 'image',
    filePath: '/certs/april-dcc.png',
    thumbPath: '/certs/april-dcc.png',
  },
  {
    id: 'lc-mar',
    category: 'LeetCode Badges',
    title: 'March DCC 2026',
    issuer: 'LeetCode',
    date: 'Mar 2026',
    badge: 'Daily Challenge',
    color: '#4ade80',
    fileType: 'image',
    filePath: '/certs/march-dcc.png',
    thumbPath: '/certs/march-dcc.png',
  },
];

const CERT_TABS: Array<'All' | CertificationCard['category']> = [
  'All',
  'Certifications',
  'LeetCode Badges',
  'Hackathons & Events',
];

function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | CertificationCard['category']>('All');
  const [activeCert, setActiveCert] = useState<CertificationCard | null>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const filteredCerts =
    activeTab === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeTab);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08 }
    );
    if (experienceRef.current) observer.observe(experienceRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    const updateProgress = () => {
      const rect = tl.getBoundingClientRect();
      const scrolled = window.innerHeight * 0.85 - rect.top;
      const progress = Math.min(Math.max(scrolled / rect.height, 0), 1) * 100;
      tl.style.setProperty('--timeline-progress', `${progress}%`);
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    timelineItemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeCert ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCert]);

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'experience':
        return <Briefcase size={20} />;
      case 'achievement':
        return <Award size={20} />;
      default:
        return <GraduationCap size={20} />;
    }
  };

  const renderBadgeIcon = (cert: CertificationCard) => {
    if (cert.thumbPath) {
      return (
        <div className="cert-thumb-wrap">
          <img src={cert.thumbPath} alt={cert.title} className="cert-thumb-img" loading="lazy" />
        </div>
      );
    }

    const labelMap: Record<string, string> = {
      linux: 'RH124',
      java: 'JAVA',
      gate: 'GATE',
      adobe: 'ADOBE',
      aws: 'AWS',
    };
    const glyphMap: Record<string, string> = {
      linux: '🐧',
      java: '☕',
      gate: '🎓',
      adobe: '🅰️',
      aws: '☁️',
    };
    const key = cert.avatarType || 'gate';

    return (
      <div
        className="cert-icon-circle"
        style={{
          borderColor: cert.color,
          background: cert.color + '18',
          color: cert.color,
        }}
      >
        <span className="cert-icon-emoji">{glyphMap[key]}</span>
        <span className="cert-icon-label">{labelMap[key]}</span>
      </div>
    );
  };

  return (
    <div className={`experience ${isVisible ? 'visible' : ''}`} ref={experienceRef}>
      <div className="experience-container">
        <div className="section-header-center">
          <span className="section-eyebrow">04 · Career &amp; Credentials</span>
          <h2 className="section-title">Experience, Education &amp; Badges</h2>
          <p className="experience-subtitle">
            My engineering journey, teaching experience, competitive programming milestones, and verified certificates
          </p>
        </div>

        {/* ── Timeline ── */}
        <div className="timeline" ref={timelineRef}>
          {TIMELINE.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              ref={(el) => {
                timelineItemsRef.current[index] = el;
              }}
              className={`timeline-item ${item.type}`}
            >
              <div className="timeline-icon">{getIcon(item.icon)}</div>
              <div className={`timeline-content ${item.current ? 'timeline-content--current' : ''}`}>
                <div className="timeline-header">
                  <div>
                    {item.current && <span className="current-pill">● Current</span>}
                    <h3 className="timeline-title">{item.title}</h3>
                  </div>
                  <span className="timeline-date">{item.date}</span>
                </div>
                <div className="timeline-organization">
                  <strong>{item.organization}</strong>
                  <span className="timeline-location">{item.location}</span>
                </div>
                <ul className="timeline-description">
                  {item.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ── LeetCode Live Showcase Banner ── */}
        <div className="leetcode-banner">
          <div className="lc-banner-head">
            <div>
              <span className="lc-tag">
                <Flame size={14} /> LeetCode 2026 Highlights
              </span>
              <h3>Consistent Algorithmic Problem Solving</h3>
              <p>
                10 consecutive Daily Coding Challenge badges (Mar–Dec 2026), Annual Badge 2026,
                plus 50, 100 &amp; 200 Days streak medals.
              </p>
            </div>
            <a
              href="https://leetcode.com/u/tusharparihar45/"
              target="_blank"
              rel="noopener noreferrer"
              className="lc-profile-btn"
            >
              <span>@tusharparihar45</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="lc-stats-grid">
            <div className="lc-stat-box lc-stat-box--total">
              <CheckCircle2 size={20} />
              <strong>427</strong>
              <span>Problems Solved</span>
            </div>
            <div className="lc-stat-box lc-stat-box--easy">
              <span className="lc-dot easy" />
              <strong>139</strong>
              <span>Easy</span>
            </div>
            <div className="lc-stat-box lc-stat-box--med">
              <span className="lc-dot med" />
              <strong>207</strong>
              <span>Medium</span>
            </div>
            <div className="lc-stat-box lc-stat-box--hard">
              <span className="lc-dot hard" />
              <strong>81</strong>
              <span>Hard</span>
            </div>
            <div className="lc-stat-box">
              <Flame size={20} color="#ffa116" />
              <strong>155d</strong>
              <span>Max Streak</span>
            </div>
            <div className="lc-stat-box">
              <Calendar size={20} color="#38bdf8" />
              <strong>319</strong>
              <span>Active Days</span>
            </div>
            <div className="lc-stat-box">
              <Trophy size={20} color="#facc15" />
              <strong>14</strong>
              <span>Badges Earned</span>
            </div>
          </div>

          <div className="lc-progress-strip" aria-label="Problem difficulty breakdown">
            <div className="lc-bar easy" style={{ width: `${(139 / 427) * 100}%` }} title="Easy: 139" />
            <div className="lc-bar med" style={{ width: `${(207 / 427) * 100}%` }} title="Medium: 207" />
            <div className="lc-bar hard" style={{ width: `${(81 / 427) * 100}%` }} title="Hard: 81" />
          </div>
        </div>

        {/* ── Filterable Certifications & Badges ── */}
        <div className="certifications">
          <div className="section-header-center">
            <h3 className="certifications-title">Certifications, Hackathons &amp; LeetCode Badges</h3>
            <p className="certifications-sub">Click any card to preview the original certificate or badge</p>
          </div>

          <div className="cert-tabs">
            {CERT_TABS.map((tab) => (
              <button
                key={tab}
                className={`filter-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
                <span className="filter-count">
                  {tab === 'All'
                    ? CERTIFICATIONS.length
                    : CERTIFICATIONS.filter((c) => c.category === tab).length}
                </span>
              </button>
            ))}
          </div>

          <div className="certifications-grid">
            {filteredCerts.map((cert, i) => (
              <button
                key={cert.id}
                className="certification-card"
                style={
                  {
                    animationDelay: `${Math.min(i * 0.04, 0.4)}s`,
                    '--cert-color': cert.color,
                  } as React.CSSProperties
                }
                onClick={() => setActiveCert(cert)}
                aria-label={`View ${cert.title}`}
              >
                <div className="cert-glow" style={{ background: cert.color }} />

                {renderBadgeIcon(cert)}

                <div className="cert-body">
                  <div
                    className="cert-badge"
                    style={{
                      background: cert.color + '1c',
                      color: cert.color,
                      borderColor: cert.color + '50',
                    }}
                  >
                    {cert.badge}
                  </div>
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-date">{cert.date}</p>
                </div>

                <div className="cert-cta" style={{ color: cert.color }}>
                  <span>Preview</span>
                  <ChevronRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Certificate Modal ── */}
      {activeCert && (
        <div className="cert-modal-overlay" onClick={() => setActiveCert(null)}>
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header" style={{ borderBottom: `1px solid ${activeCert.color}44` }}>
              <div className="cert-modal-title-group">
                <div>
                  <h3 style={{ color: activeCert.color }}>{activeCert.title}</h3>
                  <p>
                    {activeCert.issuer} · {activeCert.date}
                  </p>
                </div>
              </div>
              <div className="cert-modal-actions">
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-btn"
                    style={{ borderColor: activeCert.color, color: activeCert.color }}
                  >
                    <ExternalLink size={14} /> Verify Credential
                  </a>
                )}
                <a
                  href={activeCert.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-btn"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                >
                  Open File
                </a>
                <button
                  className="cert-modal-close"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              {activeCert.fileType === 'pdf' ? (
                <iframe
                  src={activeCert.filePath}
                  title={activeCert.title}
                  className="cert-iframe"
                />
              ) : (
                <img
                  src={activeCert.filePath}
                  alt={activeCert.title}
                  className="cert-img"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Experience;
