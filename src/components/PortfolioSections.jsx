import React, { useEffect, useRef, useState } from 'react';
import {
  CORE_STRENGTHS,
  EXPERIENCE_ROLES,
  RESUME_DATA,
  SKILLS_CATEGORIES
} from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import WaterText from './WaterText';

export function AchievementsSection() {
  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">🏆</span>
          <span>ANKIT&apos;S JOURNEY • CHAPTER 02 ACCOLADES</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Major" /> <span className="highlight-burgundy"><WaterText text="Achievements" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="National hackathon victories, high-concurrency festival leadership, and academic distinction." />
        </p>
      </div>

      <div className="grand-spotlight-card stagger-3d" id="spotlight-socithon">
        <div className="burgundy-top-border" />
        <div className="spotlight-badge-row">
          <div className="award-chip-burgundy">
            <span className="award-emoji">🥇</span>
            <span>1ST PLACE • 200+ PARTICIPATING TEAMS</span>
          </div>
          <div className="award-partners-list">
            <span>NSS, IIT Roorkee</span>
            <span>EcoLoop (LoopIIT)</span>
            <span>WebRTC Vision</span>
            <span>EPR Circular</span>
          </div>
        </div>

        <div className="spotlight-content-layout">
          <div className="spotlight-left">
            <h3 className="spotlight-title">
              <WaterText text="EcoLoop (LoopIIT) — Digital Waste Recovery & Circular Recycling Platform" />
            </h3>
            <p className="spotlight-lead">
              Secured <strong>1st Place at SOCIOTHON 2026 (NSS, IIT Roorkee)</strong> among <strong>200+
              participating teams</strong> by building a full-stack multirole MERN platform (Volunteer, Collector,
              Admin, Recycling Company) recognised for technical innovation and sustainable impact.
            </p>

            <div className="spotlight-feature-bullets">
              <div className="feature-bullet">
                <span className="fb-icon">♻️</span>
                <div className="fb-text">
                  <strong>4-Stage Circular Journey:</strong> Connects Volunteers (waste handover &amp; rewards),
                  Collectors (type/weight verification), Admins (audit &amp; transfer), and Recycling Companies in one
                  end-to-end loop.
                </div>
              </div>
              <div className="feature-bullet">
                <span className="fb-icon">📷</span>
                <div className="fb-text">
                  <strong>Client-Side Computer Vision Pipeline:</strong> Engineered live camera waste capture and visual
                  feature extraction using <strong>WebRTC and HTML5 Canvas</strong>.
                </div>
              </div>
              <div className="feature-bullet">
                <span className="fb-icon">🏭</span>
                <div className="fb-text">
                  <strong>B2B Recycling &amp; EPR Compliance:</strong> Designed RESTful APIs and material-trading
                  workflows linking waste generators, collectors, and industrial recyclers.
                </div>
              </div>
            </div>
          </div>

          <div className="spotlight-right">
            <div className="podium-rank-card">
              <div className="podium-number">#1</div>
              <div className="podium-title">1st of 200+ Teams</div>
              <div className="podium-sub">SOCIOTHON 2026 • NSS IITR</div>
            </div>
            <div className="podium-mini-stats">
              <div className="pms-card">
                <span className="pms-num">4 Roles</span>
                <span className="pms-lbl">Circular Loop</span>
              </div>
              <div className="pms-card">
                <span className="pms-num">WebRTC CV</span>
                <span className="pms-lbl">Vision Engine</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="honors-cards-grid">
        <div className="honor-card honor-card-burgundy stagger-3d" id="card-jee">
          <div className="honor-header">
            <span className="honor-org">⚡ National Engineering Entrance Examination</span>
            <span className="honor-year">2024</span>
          </div>
          <h4 className="honor-name">
            <WaterText text="JEE Advanced 2024 — AIR 4846" />
          </h4>
          <p className="honor-desc">
            Secured <strong>All India Rank (AIR) 4846</strong> in <strong>JEE Advanced 2024</strong> among over
            250,000 top-qualifying engineering aspirants nationwide, earning admission into the prestigious{' '}
            <strong>B.Tech in Electrical Engineering</strong> program at the{' '}
            <strong>Indian Institute of Technology (IIT) Roorkee</strong>.
          </p>
          <div className="honor-pill burgundy-pill">AIR 4846 • Secured IIT Roorkee Electrical</div>
        </div>

        <div className="honor-card stagger-3d">
          <div className="honor-header">
            <span className="honor-org">Board Examinations</span>
            <span className="honor-year">Academic Distinction</span>
          </div>
          <h4 className="honor-name">
            <WaterText text="Class 12th: 97.60% | Class 10th: 93.67%" />
          </h4>
          <p className="honor-desc">
            Achieved top 0.1% academic rank at Swami Vivekanand Senior Secondary School (Alwar, Rajasthan) with{' '}
            <strong>97.60% aggregate</strong> in Class 12th Board examinations and <strong>93.67% aggregate</strong>{' '}
            in Class 10th.
          </p>
          <div className="honor-pill">Top 0.1% Academic Percentile</div>
        </div>
      </div>
    </>
  );
}

export function ExperienceSection() {
  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">🎬</span>
          <span>ANKIT&apos;S JOURNEY • CHAPTER 04 CREDITS</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Leadership &" /> <span className="highlight-burgundy"><WaterText text="Experience" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Technical ownership, student welfare, and large-scale operations at IIT Roorkee." />
        </p>
      </div>

      <div className="timeline-wrapper">
        {EXPERIENCE_ROLES.map((item) => (
          <div key={item.org + item.role} className="timeline-row stagger-3d">
            <div className="tl-left">
              <span className="tl-role"><WaterText text={item.role} /></span>
              <span className="tl-period">{item.period}</span>
            </div>
            <div className="tl-center">
              <div className={`tl-dot ${item.dotClass}`} />
            </div>
            <div className="tl-right">
              <h3 className="tl-org"><WaterText text={item.org} /></h3>
              <ul className="tl-list">
                {item.bullets.map((b) => (
                  <li key={b.text}>
                    {b.lead ? <strong>{b.lead} </strong> : null}
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function TiltSkillCard({ cat, index = 0 }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - ny) * 10, ry: (nx - 0.5) * 10 });
  };

  return (
    <div
      className="skill-card"
      onMouseEnter={() => audioEngine.playSkillShimmer(index)}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      }}
    >
      <div className="sc-head">
        <span className="sc-icon">{cat.icon}</span>
        <h4><WaterText text={cat.title} /></h4>
      </div>
      <div className="skill-desc-list">
        {cat.items.map((skill) => (
          <div key={skill.name} className="skill-desc-item">
            <div className="sdi-header">
              <span className="sdi-bullet" />
              <span className="sdi-name"><WaterText text={skill.name} /></span>
            </div>
            <p className="sdi-desc"><WaterText text={skill.desc} /></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">⚙️</span>
          <span>TECHNICAL ARSENAL • CHAPTER 05</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Skills &" /> <span className="highlight-silver"><WaterText text="Competencies" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Embedded 3D interactive skill columns — the core stack powering every product and system." />
        </p>
      </div>

      <div className="skills-grid-quad stagger-3d">
        {SKILLS_CATEGORIES.map((cat, idx) => (
          <TiltSkillCard key={cat.title} cat={cat} index={idx} />
        ))}
      </div>

      <div className="core-strengths-container">
        <div className="cs-label-badge">
          <span className="cs-badge-dot" />
          <span>CORE STRENGTHS</span>
        </div>
        <div className="core-strengths-strip">
          {CORE_STRENGTHS.map((str) => (
            <div key={str} className="css-pill">
              <span>{str}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function AboutSection() {
  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">🎓</span>
          <span>ORIGIN STORY • CHAPTER 06</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="About" /> <span className="highlight-burgundy"><WaterText text="Ankit Kumar" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Electrical engineering student at IIT Roorkee, systems builder, and technology leader." />
        </p>
      </div>

      <div className="about-grid-layout">
        <div className="about-left-col">
          <div className="about-story-card">
            <h3><WaterText text="Full-Stack Engineering, Applied AI & Founder Ownership" /></h3>
            <p>
              I’m <strong>Ankit Kumar</strong>, a student at <strong>IIT Roorkee</strong> and a full-stack engineer who
              builds and ships production web platforms on the <strong>MERN stack</strong> — including systems serving{' '}
              <strong>1,00,000+ users with zero downtime</strong> using stateless JWT authentication and load balancing.
            </p>
            <p>
              As <strong>Founder &amp; CEO of Campus Point</strong>, I onboarded <strong>100+ IITian mentors</strong>,
              enrolled <strong>500+ students</strong>, generated <strong>Rs. 2,00,000+</strong> in organic revenue with
              zero paid ads, and ranked <strong>#1 on Google (200K+ impressions)</strong> while building India&apos;s
              best structured JEE test portal and college predictor.
            </p>
            <p>
              Beyond startups, I serve as <strong>Wellness Secretary</strong> at Ravindra Bhawan (launching the hostel&apos;s
              first Wellness Portal for <strong>484 residents</strong>), led the <strong>Appetizer</strong> Mess Rebate
              system as Hostel Council Chief Developer, and won <strong>1st Place at SOCIOTHON 2026 (200+ teams)</strong>{' '}
              for <strong>EcoLoop (LoopIIT)</strong>. Seeking SDE, Full-Stack &amp; AI/ML roles.
            </p>
          </div>

          <div className="edu-card school-combined-card" id="edu-school">
            <div className="ec-top">
              <span className="ec-badge">School Education • 12th &amp; 10th</span>
              <span className="ec-year">2021 — 2024</span>
            </div>
            <h4>Swami Vivekanand Senior Secondary School</h4>
            <div className="school-scores-split">
              <div className="school-score-box">
                <span className="ssb-lbl">Intermediate (Class XII · 2024)</span>
                <strong className="ssb-val">97.60%</strong>
              </div>
              <div className="school-score-box">
                <span className="ssb-lbl">Matriculation (Class X · 2022)</span>
                <strong className="ssb-val">93.67%</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="about-education-col">
          <div className="about-photo-card">
            <div className="apc-badge">IIT ROORKEE • B.TECH EE</div>
            <img
              src="assets/ankit_portrait_cutout.png"
              alt="Ankit Kumar — IIT Roorkee"
              className="about-portrait-img"
            />
          </div>

          <div className="edu-card current">
            <div className="ec-top">
              <span className="ec-badge">Current Degree</span>
              <span className="ec-year">Present</span>
            </div>
            <h4>Indian Institute of Technology (IIT) Roorkee</h4>
            <div className="ec-degree">B.Tech in Electrical Engineering</div>
            <p>Circuit analysis, embedded software, and scalable backend platforms.</p>
          </div>

          <div className="edu-card jee-achievement" id="edu-jee">
            <div className="ec-top">
              <span className="ec-badge burgundy-badge">⚡ National Entrance Rank</span>
              <span className="ec-year">2024</span>
            </div>
            <h4>JEE Advanced 2024</h4>
            <div className="ec-rank-highlight">
              <span className="rank-tag">All India Rank (AIR)</span>
              <span className="rank-number">4846</span>
            </div>
            <p className="ec-jee-desc">
              Secured admission to <strong>IIT Roorkee</strong> in <strong>Electrical Engineering</strong> in one of the
              most competitive engineering entrance examinations globally.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export function TerminalConsole({ onOpenProject, onNavigateSection }) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState([
    { type: 'silver', html: 'System initialized: Ankit Kumar Spatial Series Console v4.0 (React + Three.js)' },
    {
      type: 'burgundy',
      html: 'Type <strong>help</strong> to list commands (socithon, projects, campuspoint, jee, skills, about, contact).'
    }
  ]);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const teleport = (secId, targetId = null, highlightGold = false) => {
    audioEngine.playWarpTeleport();
    if (onNavigateSection) {
      onNavigateSection(secId, targetId);
      return;
    }
    const el = document.getElementById(targetId || secId);
    if (!el) return;
    const cls = highlightGold ? 'terminal-nav-highlight-gold' : 'terminal-nav-highlight';
    el.classList.remove('terminal-nav-highlight', 'terminal-nav-highlight-gold');
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 3600);
  };

  const runCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    audioEngine.playKeyClick(1200);

    if (cmd === 'clear' || cmd === 'cls') {
      setLogs([]);
      return;
    }

    const nextEntries = [{ type: 'prompt', text: raw }];

    if (cmd === 'help') {
      nextEntries.push(
        { type: 'code', html: 'Available Series Commands:' },
        { type: 'code', html: '• projects | campuspoint | socithon | cognizance | thinkindia | 24kmedia | appetizer' },
        { type: 'code', html: '• jee | skills | about | experience | contact | home | clear' }
      );
    } else if (cmd === 'projects' || cmd === 'project') {
      nextEntries.push(
        { type: 'code', html: "import { HardcoverBooks } from '@iitr/projects';" },
        { type: 'info', html: '[WARP TELEPORT] Routing viewport to Project Bookshelf...' }
      );
      setTimeout(() => teleport('projects'), 220);
    } else if (cmd === 'campuspoint' || cmd === 'campus' || cmd === 'cp') {
      nextEntries.push(
        { type: 'code', html: "await CampusPointEngine.mount({ founder: 'Ankit Kumar', cutoffs: 'JoSAA/CSAB' });" },
        { type: 'info', html: '[BOOK SPREAD] Opening Campus Point Volume 02...' }
      );
      setTimeout(() => {
        teleport('projects', 'project-campuspoint');
        if (onOpenProject) onOpenProject('campuspoint');
      }, 320);
    } else if (cmd === 'socithon' || cmd === 'ewaste' || cmd === 'winner') {
      nextEntries.push(
        { type: 'code', html: "SocithonGrandWinner.verify({ place: '#1', partner: 'IITR NSS x ElevenLabs' });" },
        { type: 'gold', html: '[1ST POSITION] Teleporting to Socithon Spotlight...' }
      );
      setTimeout(() => teleport('achievements', 'spotlight-socithon', true), 220);
    } else if (cmd === 'jee' || cmd === 'rank' || cmd === 'air') {
      nextEntries.push(
        { type: 'code', html: "{ exam: 'JEE Advanced 2024', rank: 4846, dept: 'Electrical Engineering @ IIT Roorkee' }" },
        { type: 'gold', html: '[VERIFIED] Jumping to JEE Advanced AIR 4846 credential...' }
      );
      setTimeout(() => teleport('achievements', 'card-jee', true), 220);
    } else if (cmd === 'skills' || cmd === 'stack') {
      nextEntries.push(
        { type: 'code', html: "const stack = ['React', 'Three.js', 'Node.js', 'Express.js', 'C++', 'Python'];" },
        { type: 'info', html: '[WARP TELEPORT] Switching to Skills Arsenal...' }
      );
      setTimeout(() => teleport('skills'), 220);
    } else if (cmd === 'about' || cmd === 'whoami') {
      nextEntries.push(
        { type: 'code', html: "new Engineer({ name: 'Ankit Kumar', campus: 'IIT Roorkee', role: 'Founder & CTO' });" },
        { type: 'info', html: '[WARP TELEPORT] Jumping to Origin Story...' }
      );
      setTimeout(() => teleport('about'), 220);
    } else if (cmd === 'experience' || cmd === 'roles') {
      nextEntries.push(
        { type: 'code', html: 'Loading 6 leadership roles & IIT Roorkee production credits...' },
        { type: 'info', html: '[WARP TELEPORT] Routing to Experience Timeline...' }
      );
      setTimeout(() => teleport('experience'), 220);
    } else if (cmd === 'contact' || cmd === 'hire' || cmd === 'email') {
      nextEntries.push(
        { type: 'code', html: "DirectComms({ email: 'ankityadav08022008@gmail.com', phone: '+91 8118826194' });" },
        { type: 'info', html: '[WARP TELEPORT] Routing to Direct Contact Desk...' }
      );
      setTimeout(() => teleport('contact'), 220);
    } else if (['cognizance', 'thinkindia', '24kmedia', 'appetizer'].includes(cmd)) {
      nextEntries.push(
        { type: 'code', html: `Opening Book Spread for project: ${cmd}...` },
        { type: 'info', html: '[BOOK OPEN] Viewing full architecture chapter...' }
      );
      setTimeout(() => {
        if (onOpenProject) onOpenProject(cmd);
      }, 280);
    } else if (cmd === 'home' || cmd === 'top') {
      nextEntries.push({ type: 'info', html: '[WARP TELEPORT] Returning to Hero Premiere...' });
      setTimeout(() => teleport('hero'), 180);
    } else {
      nextEntries.push({
        type: 'error',
        html: `command not found: ${raw}. Type 'help' to see available commands.`
      });
    }

    setLogs((prev) => [...prev, ...nextEntries]);
  };

  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">&lt;/&gt;</span>
          <span>DIRECTOR&apos;S CONSOLE • CHAPTER 06</span>
        </div>
        <h2 className="section-heading">
          Interactive <span className="highlight-silver">Terminal</span>
        </h2>
        <p className="section-subtext">
          Type commands like <code>socithon</code>, <code>projects</code>, <code>campuspoint</code>,{' '}
          <code>skills</code>, <code>jee</code>, or <code>contact</code> below.
        </p>
      </div>

      <div className="terminal-cli-window">
        <div className="tc-titlebar">
          <div className="tc-dots">
            <span className="tcdot burgundy" />
            <span className="tcdot silver" />
            <span className="tcdot dim" />
          </div>
          <div className="tc-title">ankit@iitr-studio-series: ~/portfolio (zsh)</div>
          <div className="tc-status">ONLINE</div>
        </div>

        <div className="tc-output" id="terminalBody" ref={bodyRef}>
          {logs.map((entry, idx) => (
            <div key={idx} className={`tc-row text-${entry.type}`}>
              {entry.type === 'prompt' ? (
                <>
                  <span className="tc-prompt">ankit@iitr:~$ </span>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{entry.text}</span>
                </>
              ) : (
                <span
                  className={
                    entry.type === 'info'
                      ? 'tc-log-info'
                      : entry.type === 'gold'
                        ? 'tc-log-gold'
                        : entry.type === 'error'
                          ? 'tc-log-error'
                          : 'tc-code-line'
                  }
                  dangerouslySetInnerHTML={{ __html: entry.html }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="tc-input-row">
          <span className="tc-prompt">ankit@iitr:~$</span>
          <input
            type="text"
            id="terminalInput"
            className="tc-input"
            value={input}
            placeholder="type 'projects', 'campuspoint', 'socithon', 'jee'..."
            autoComplete="off"
            spellCheck="false"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const v = input;
                setInput('');
                runCmd(v);
              } else if (!['Shift', 'Control', 'Alt'].includes(e.key)) {
                audioEngine.playKeyClick();
              }
            }}
          />
          <button
            type="button"
            id="termSubmitBtn"
            className="tc-run-btn"
            onClick={() => {
              const v = input;
              setInput('');
              runCmd(v);
            }}
          >
            Run &crarr;
          </button>
        </div>

        <div className="tc-chips-row">
          <span className="tc-chips-label">
            <span className="chip-live-dot" /> Quick Nav:
          </span>
          {[
            { cmd: 'projects', label: '</> projects' },
            { cmd: 'campuspoint', label: '🚀 campuspoint' },
            { cmd: 'socithon', label: '🥇 socithon', highlight: true },
            { cmd: 'jee', label: '⚡ jee-rank', highlight: true },
            { cmd: 'skills', label: '⚙️ skills' },
            { cmd: 'about', label: '🎓 about' },
            { cmd: 'experience', label: '💼 experience' },
            { cmd: 'contact', label: '✉️ contact' },
            { cmd: 'help', label: '? help' }
          ].map((c) => (
            <button
              key={c.cmd}
              type="button"
              className={`tc-chip ${c.highlight ? 'tc-chip-burgundy' : ''}`}
              onClick={() => {
                audioEngine.playClick();
                runCmd(c.cmd);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export function ContactSection({ onReplayOpening }) {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const senderName = formState.name.trim();
    const senderEmail = formState.email.trim();
    const cleanSubject = formState.subject.trim() || `Portfolio Inquiry from ${senderName}`;
    const formattedBody = [
      'Hello Ankit,',
      '',
      formState.message.trim(),
      '',
      '---',
      `From: ${senderName} (${senderEmail})`,
      'Sent via Ankit Kumar Portfolio'
    ].join('\n');

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ankityadav08022008@gmail.com&su=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
    const mailtoUrl = `mailto:ankityadav08022008@gmail.com?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(formattedBody)}`;

    audioEngine.playSuccessChime();

    // Open pre-filled Gmail compose immediately inside user click gesture (no manual typing needed)
    const opened = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = mailtoUrl;
    }

    // Also deliver asynchronously to ankityadav08022008@gmail.com via FormSubmit AJAX
    fetch('https://formsubmit.co/ajax/ankityadav08022008@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: senderName,
        email: senderEmail,
        subject: cleanSubject,
        message: formState.message.trim(),
        _replyto: senderEmail,
        _subject: `[Portfolio] ${cleanSubject}`
      })
    }).catch(() => {});

    setFeedback({
      name: senderName,
      gmailUrl,
      mailtoUrl
    });
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">✉️</span>
          <span>ANKIT&apos;S JOURNEY • GET IN TOUCH</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Have an idea?" /> <span className="highlight-burgundy"><WaterText text="Let’s build it." /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Open to internships, freelance projects and collaborations in web and backend development." />
        </p>
      </div>

      <div className="contact-grid-duo">
        <div className="contact-cards-col">
          <a href="mailto:ankityadav08022008@gmail.com" className="direct-link-card" id="directEmailCard">
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">Email Address</span>
              <span className="dlc-val">ankityadav08022008@gmail.com</span>
            </div>
            <svg className="dlc-arrow" viewBox="0 0 20 20">
              <path d="M5 10h10M11 6l4 4-4 4" />
            </svg>
          </a>

          <a href="tel:+918118826194" className="direct-link-card">
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">Phone &amp; WhatsApp</span>
              <span className="dlc-val">+91 8118826194</span>
            </div>
            <svg className="dlc-arrow" viewBox="0 0 20 20">
              <path d="M5 10h10M11 6l4 4-4 4" />
            </svg>
          </a>

          <a
            href="https://github.com/Ankit-yadav-8"
            target="_blank"
            rel="noreferrer"
            className="direct-link-card"
          >
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">GitHub</span>
              <span className="dlc-val">github.com/Ankit-yadav-8</span>
            </div>
            <svg className="dlc-arrow" viewBox="0 0 20 20">
              <path d="M5 10h10M11 6l4 4-4 4" />
            </svg>
          </a>

          <div className="direct-link-card static">
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">Locations</span>
              <span className="dlc-val">IIT Roorkee, Uttarakhand / Alwar, Rajasthan (301713)</span>
            </div>
          </div>

          <a
            href="https://www.linkedin.com/in/ankit-kumar-1b9a64387?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="direct-link-card"
            id="directLinkedInCard"
            onClick={() => audioEngine.playClick()}
          >
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">LinkedIn</span>
              <span className="dlc-val">linkedin.com/in/ankit-kumar-1b9a64387</span>
            </div>
            <svg className="dlc-arrow" viewBox="0 0 20 20">
              <path d="M5 10h10M11 6l4 4-4 4" />
            </svg>
          </a>

          <a
            href={RESUME_DATA.pdfPath}
            download={RESUME_DATA.pdfFilename}
            className="direct-link-card"
            id="contactResumeCard"
            onClick={() => audioEngine.playSuccessChime()}
          >
            <div className="dlc-icon">
              <svg viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <polyline points="9 15 12 18 15 15" />
              </svg>
            </div>
            <div className="dlc-info">
              <span className="dlc-lbl">Curriculum Vitae</span>
              <span className="dlc-val">Download Resume PDF</span>
            </div>
            <svg className="dlc-arrow" viewBox="0 0 20 20">
              <path d="M5 10h10M11 6l4 4-4 4" />
            </svg>
          </a>
        </div>

        <div className="contact-form-card">
          <h3>Send a Direct Message</h3>
          <p>Drop a message and I&apos;ll get back to you promptly.</p>
          <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
            <div className="cf-row">
              <input
                type="text"
                id="formName"
                required
                placeholder="Your Name"
                autoComplete="name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
              <input
                type="email"
                id="formEmail"
                required
                placeholder="Your Email"
                autoComplete="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>
            <input
              type="text"
              id="formSubject"
              required
              placeholder="Subject / Role Inquiry"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
            />
            <textarea
              id="formMessage"
              rows={4}
              required
              placeholder="How can we collaborate?"
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            />
            <button type="submit" className="btn-primary-glow full-w" id="formSubmitBtn">
              <span>Send Message</span>
              <svg
                className="btn-arrow-svg"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </button>
            {feedback && (
              <div className="form-feedback">
                <div>
                  ✓ Ready for <strong>{feedback.name}</strong>! Your pre-written email to{' '}
                  <strong>ankityadav08022008@gmail.com</strong> opened — just click Send.
                </div>
                <div className="feedback-actions">
                  <a href={feedback.gmailUrl} target="_blank" rel="noreferrer" className="hw-ctrl-btn">
                    Open Pre-Filled Gmail ↗
                  </a>
                  <a href={feedback.mailtoUrl} className="hw-ctrl-btn">
                    Default Mail App ↗
                  </a>
                </div>
              </div>
            )}
          </form>

          {onReplayOpening && (
            <div style={{ marginTop: '14px', textAlign: 'center' }}>
              <button
                type="button"
                className="hw-ctrl-btn"
                onClick={onReplayOpening}
              >
                ↺ Watch 3D Opening Again
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export function ResumeSheetContent() {
  return (
    <div className="resume-sheet">
      <div className="rs-head-center">
        <h2>{RESUME_DATA.name}</h2>
        <div className="rs-sub">{RESUME_DATA.institution}</div>
        <div className="rs-headline">{RESUME_DATA.headline}</div>
        <div className="rs-contacts">{RESUME_DATA.contactLine}</div>
      </div>

      <h4 className="rs-sec-title">SUMMARY</h4>
      <p className="rs-summary">{RESUME_DATA.summary}</p>

      <h4 className="rs-sec-title">TECHNICAL SKILLS</h4>
      <div className="rs-skills-table">
        {RESUME_DATA.technicalSkills.map((row) => (
          <div key={row.label} className="rs-skill-row">
            <span className="rs-skill-lbl">{row.label}:</span>
            <span className="rs-skill-val">{row.value}</span>
          </div>
        ))}
      </div>

      <h4 className="rs-sec-title">EXPERIENCE</h4>
      {RESUME_DATA.experience.map((item) => (
        <div key={item.title} className="rs-entry">
          <div className="rs-entry-head">
            <strong>{item.title}</strong>
            <span className="rs-entry-date">{item.period}</span>
          </div>
          <ul className="rs-bullets">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <h4 className="rs-sec-title">PROJECTS</h4>
      {RESUME_DATA.projects.map((item) => (
        <div key={item.title} className="rs-entry">
          <div className="rs-entry-head">
            <strong>{item.title}</strong>
            <span className="rs-entry-date">{item.period}</span>
          </div>
          <ul className="rs-bullets">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <h4 className="rs-sec-title">POSITIONS OF RESPONSIBILITY</h4>
      {RESUME_DATA.responsibilities.map((item) => (
        <div key={item.title} className="rs-entry">
          <div className="rs-entry-head">
            <strong>{item.title}</strong>
            <span className="rs-entry-date">{item.period}</span>
          </div>
          <ul className="rs-bullets">
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <h4 className="rs-sec-title">ACHIEVEMENTS</h4>
      <ul className="rs-bullets">
        {RESUME_DATA.achievements.map((ach) => (
          <li key={ach}>{ach}</li>
        ))}
      </ul>

      <h4 className="rs-sec-title">EDUCATION</h4>
      {RESUME_DATA.education.map((edu) => (
        <div key={edu.school} className="rs-edu-row">
          <span>{edu.school}</span>
          <strong>{edu.right}</strong>
        </div>
      ))}
    </div>
  );
}

export function ResumeSection({ onOpenModal }) {
  return (
    <>
      <div className="section-header-center">
        <div className="header-pill">
          <span className="pill-ico">📄</span>
          <span>CURRICULUM VITAE • CHAPTER 06</span>
        </div>
        <h2 className="section-heading">
          <WaterText text="Official" /> <span className="highlight-burgundy"><WaterText text="Resume" /></span>
        </h2>
        <p className="section-subtext">
          <WaterText text="Full-Stack Developer, Founder & IIT Roorkee Engineer — inspect inline or download the 1-page PDF." />
        </p>
      </div>

      <div className="resume-section-toolbar">
        <a
          href={RESUME_DATA.pdfPath}
          download={RESUME_DATA.pdfFilename}
          className="btn-primary-glow"
          id="downloadResumePdfBtn"
          onClick={() => audioEngine.playSuccessChime()}
        >
          <span>⬇ Download Resume PDF</span>
        </a>
        <button
          type="button"
          className="btn-cinematic-glass"
          onClick={() => {
            audioEngine.playClick();
            window.print();
          }}
        >
          <span>🖨 Print Page</span>
        </button>
        {onOpenModal && (
          <button
            type="button"
            className="btn-cinematic-glass"
            onClick={() => {
              audioEngine.playClick();
              onOpenModal();
            }}
          >
            <span>⛶ Quick View Modal</span>
          </button>
        )}
      </div>

      <div className="resume-section-paper">
        <ResumeSheetContent />
      </div>
    </>
  );
}

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`glass-modal-backdrop ${isOpen ? 'open' : ''}`}
      id="resumeModalBackdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-modal-panel modal-lg">
        <button type="button" className="modal-close" id="resumeModalCloseBtn" onClick={onClose}>
          ✕
        </button>
        <div className="resume-modal-top">
          <h3>Ankit Kumar — Curriculum Vitae</h3>
          <div className="resume-modal-actions">
            <a
              href={RESUME_DATA.pdfPath}
              download={RESUME_DATA.pdfFilename}
              className="btn-primary-glow btn-sm"
              id="modalDownloadPdfBtn"
              onClick={() => audioEngine.playSuccessChime()}
            >
              ⬇ Download PDF
            </a>
            <button
              type="button"
              className="hw-ctrl-btn"
              id="printResumeBtn"
              onClick={() => window.print()}
            >
              Print
            </button>
          </div>
        </div>
        <ResumeSheetContent />
      </div>
    </div>
  );
}
