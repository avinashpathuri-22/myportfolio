import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Atom, Boxes, BrainCircuit, Check, ChevronDown, Cloud, CloudCog, Code2, Copy, Database, GitBranch, Globe, HardDrive, KeyRound, LockKeyhole, Menu, Moon, Network, Route, Server, Shield, Sparkles, Sun, Terminal, Workflow, X } from 'lucide-react';
import { siC, siCaddy, siCockroachlabs, siCss, siCursor, siDocker, siFlask, siGit, siGithub, siGithubactions, siGitlab, siHtml5, siJavascript, siLinux, siMysql, siNginx, siNodedotjs, siOpenapiinitiative, siOpenjdk, siPostgresql, siPostman, siPython, siQiskit, siReact, siSqlite, siTerraform } from 'simple-icons';
import { architectures, projects, skillGroups } from './data';
import './style.css';
import './brand-theme.css';
import './dark-theme.css';
import './enhancements.css';

const email = 'avinash639.cse@gmail.com';
const categories = ['All work', 'Cloud engineering', 'DevOps & cloud operations', 'Application development'];
const certificates = [
  { id: 'quantum', image: '/assets/quantum-fundamentals-certificate.png', title: 'Quantum Fundamentals', subTitle: '2025–2026 · Four-week program', issuer: 'Sathyabama University', partners: 'Amaravati Quantum Valley · Qubitech · WISER', detail: 'Completed the four-week Quantum Fundamentals Program, equivalent to 1 academic credit.', date: '15 February 2026', reference: 'Certificate ID · 3CD4DC4B', accent: 'green' },
  { id: 'iot-cloud', image: '/assets/sathyabama-iot-cloud-certificate.png', title: 'Amalgamation of IoT with Cloud', subTitle: '30-hour Value Added Course', issuer: 'Sathyabama Institute of Science & Technology', partners: 'Computer Science & Engineering · School of Computing', detail: 'Certificate of Appreciation for completing the course from 11 July to 31 August 2024.', date: '11 July — 31 August 2024', reference: 'Sathyabama Institute of Science & Technology', accent: 'pink' },
];
const brandIcons = {
  Python: siPython, Java: siOpenjdk, C: siC, JavaScript: siJavascript,
  'React.js': siReact, HTML5: siHtml5, CSS3: siCss, Flask: siFlask, 'Node.js': siNodedotjs, 'REST APIs': siOpenapiinitiative,
  PostgreSQL: siPostgresql, MySQL: siMysql, SQLite: siSqlite, CockroachDB: siCockroachlabs,
  Docker: siDocker, Terraform: siTerraform, 'GitLab CI/CD': siGitlab, 'GitHub Actions': siGithubactions, Linux: siLinux, Nginx: siNginx, Caddy: siCaddy,
  Qiskit: siQiskit, Git: siGit, GitHub: siGithub, Cursor: siCursor, Postman: siPostman,
};
const genericIcons = {
  'AWS EC2': Server, 'AWS S3': HardDrive, 'AWS VPC': Network, 'AWS IAM': KeyRound, 'Route 53': Route, 'NAT Gateway': Route, 'Internet Gateway': Globe,
  CloudWatch: Activity, SNS: Activity, SQS: Boxes, 'Docker Compose': Boxes, PM2: Workflow, Certbot: Shield, 'SSL / HTTPS': LockKeyhole,
  Boto3: CloudCog, 'IAM Policies': KeyRound, 'S3 Security': LockKeyhole, 'CloudWatch Logs': Activity, 'Metric Filters': Activity, 'CloudWatch Alarms': Activity, 'Automated Remediation': Workflow,
  'Machine Learning': BrainCircuit, 'Random Forest': GitBranch, QAOA: Atom, 'VS Code': Code2,
};

function TechnologyIcon({ label }) {
  const brand = brandIcons[label];
  if (brand) return <svg className="technology-icon brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={brand.path}/></svg>;
  const GenericIcon = genericIcons[label] ?? Cloud;
  return <GenericIcon className="technology-icon generic-icon" size={15} strokeWidth={1.7} aria-hidden="true" />;
}

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    const observe = (root) => {
      if (root.nodeType !== Node.ELEMENT_NODE) return;
      if (root.matches('[data-reveal]')) observer.observe(root);
      root.querySelectorAll?.('[data-reveal]').forEach((item) => observer.observe(item));
    };
    document.querySelectorAll('[data-reveal]').forEach((item) => observer.observe(item));
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(observe)));
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, []);
}

function useScrollState() {
  const [state, setState] = useState({ progress: 0, active: 'home', showTop: false });
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const sections = ['home', 'about', 'work', 'lab', 'skills', 'certifications', 'contact'];
        const active = sections.reduce((current, id) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= window.innerHeight * .38 ? id : current;
        }, 'home');
        setState({ progress: Math.min(1, Math.max(0, window.scrollY / maxScroll)), active, showTop: window.scrollY > 640 });
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return state;
}

function Header({ theme, onToggleTheme, activeSection }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="topbar">
    <a className="brand" href="#home" onClick={close}><span className="brand-mark">A<span>.</span></span><span>AVINASH PATHURI<small>ENGINEER · BUILDER</small></span></a>
    <div className="header-actions"><button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span></button><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
      {[['About', '#about'], ['Work', '#work'], ['Engineering lab', '#lab'], ['Skills', '#skills'], ['Certifications', '#certifications'], ['Contact', '#contact']].map(([label, href]) => <a key={label} href={href} onClick={close} aria-current={activeSection === href.slice(1) ? 'location' : undefined}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={close}>Let’s talk <ArrowUpRight size={14}/></a>
    </nav>
  </header>;
}

function MagneticLink({ children, className, ...props }) {
  const ref = useRef(null);
  function move(event) {
    if (!ref.current || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mag-x', `${(event.clientX - rect.left - rect.width / 2) * .12}px`);
    ref.current.style.setProperty('--mag-y', `${(event.clientY - rect.top - rect.height / 2) * .12}px`);
  }
  function reset() {
    if (!ref.current) return;
    ref.current.style.setProperty('--mag-x', '0px');
    ref.current.style.setProperty('--mag-y', '0px');
  }
  return <a ref={ref} className={`${className} magnetic-link`} onPointerMove={move} onPointerLeave={reset} {...props}>{children}</a>;
}

function CustomCursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0;
    const draw = () => {
      x += (targetX - x) * .22;
      y += (targetY - y) * .22;
      ref.current?.style.setProperty('--cursor-transform', `translate3d(${x}px, ${y}px, 0)`);
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > .5) frame = requestAnimationFrame(draw);
      else frame = 0;
    };
    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      ref.current?.classList.add('is-visible');
      ref.current?.classList.toggle('is-active', Boolean(event.target.closest?.('a,button,[data-cursor-hover]')));
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const leave = () => ref.current?.classList.remove('is-visible', 'is-active');
    const enter = () => ref.current?.classList.add('is-visible');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerenter', enter);
    document.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); root.classList.remove('has-custom-cursor'); window.removeEventListener('pointermove', move); document.removeEventListener('pointerenter', enter); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <span ref={ref} className="custom-cursor" aria-hidden="true"><i/></span>;
}

function BrandedLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 600;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, []);
  return visible ? <div className="branded-loader" aria-hidden="true"><span>AP</span><i/><small>AVINASH PATHURI · PORTFOLIO</small></div> : null;
}

function AvatarScene() {
  const ref = useRef(null);
  useEffect(() => {
    const trackScroll = () => {
      if (ref.current) ref.current.style.setProperty('--scroll-y', `${Math.min(window.scrollY * .035, 22)}px`);
    };
    window.addEventListener('scroll', trackScroll, { passive: true });
    return () => window.removeEventListener('scroll', trackScroll);
  }, []);
  function trackPointer(event) {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--parallax-x', `${((event.clientX - rect.left) / rect.width - .5) * 13}px`);
    ref.current.style.setProperty('--parallax-y', `${((event.clientY - rect.top) / rect.height - .5) * 10}px`);
  }
  function resetPointer() {
    if (!ref.current) return;
    ref.current.style.setProperty('--parallax-x', '0px');
    ref.current.style.setProperty('--parallax-y', '0px');
  }
  return <div ref={ref} className="scene" onPointerMove={trackPointer} onPointerLeave={resetPointer} aria-hidden="true">
    <div className="scene-orbit orbit-a"/><div className="scene-orbit orbit-b"/><div className="scene-sun"/>
    <div className="scene-floor"/>
    <div className="avatar-shadow"/>
    <div className="avatar" aria-hidden="true">
      <div className="avatar-halo"/><div className="avatar-head"><i/><b/></div><div className="avatar-neck"/>
      <div className="avatar-body"><span className="avatar-seam"/><span className="avatar-light"/></div>
      <div className="avatar-arm arm-left"/><div className="avatar-arm arm-right"/>
      <div className="avatar-leg leg-left"/><div className="avatar-leg leg-right"/><div className="avatar-shoe shoe-left"/><div className="avatar-shoe shoe-right"/>
    </div>
    <span className="scene-label label-one"><i/> CLOUD SYSTEMS</span><span className="scene-label label-two">FIG. 01 / BUILDER</span>
    <div className="scene-signal signal-one"/><div className="scene-signal signal-two"/>
  </div>;
}

function RobotCompanion() {
  return <figure className="robot-frame" aria-label="An animated robot companion representing Avinash’s engineering toolkit">
    <svg className="robot-illustration" viewBox="0 0 340 424" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="robot-shell" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffaf0"/><stop offset=".58" stopColor="#e4eee3"/><stop offset="1" stopColor="#a8c9b4"/></linearGradient>
        <linearGradient id="robot-screen" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#213c31"/><stop offset="1" stopColor="#10231b"/></linearGradient>
        <linearGradient id="robot-chest" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#47735d"/><stop offset="1" stopColor="#264937"/></linearGradient>
        <filter id="robot-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <circle className="robot-halo" cx="170" cy="213" r="145" fill="none" stroke="#f2a7b5" strokeOpacity=".45" strokeWidth="1" strokeDasharray="2 9"/>
      <circle cx="170" cy="213" r="119" fill="#f2a7b5" fillOpacity=".09"/>
      <g className="robot-antenna"><path d="M170 85V61" stroke="#315c4c" strokeWidth="6" strokeLinecap="round"/><circle cx="170" cy="51" r="10" fill="#f2a7b5" stroke="#315c4c" strokeWidth="4"/><circle className="robot-antenna-glow" cx="170" cy="51" r="4" fill="#fff7e8"/></g>
      <g className="robot-head">
        <path d="M89 137c0-44 36-79 81-79s81 35 81 79v47c0 41-33 74-74 74h-14c-41 0-74-33-74-74z" fill="url(#robot-shell)" stroke="#315c4c" strokeWidth="5"/>
        <rect x="65" y="130" width="25" height="59" rx="12" fill="#f2a7b5" stroke="#315c4c" strokeWidth="4"/><rect x="250" y="130" width="25" height="59" rx="12" fill="#f2a7b5" stroke="#315c4c" strokeWidth="4"/>
        <rect x="104" y="104" width="132" height="103" rx="34" fill="url(#robot-screen)"/>
        <path d="M118 121q52-27 104 0" fill="none" stroke="#a8d5b8" strokeOpacity=".32" strokeWidth="2"/>
        <g className="robot-eyes" filter="url(#robot-glow)"><ellipse cx="143" cy="151" rx="8" ry="11" fill="#f2a7b5"/><ellipse cx="197" cy="151" rx="8" ry="11" fill="#f2a7b5"/></g>
        <path className="robot-smile" d="M149 177q21 16 42 0" fill="none" stroke="#a8d5b8" strokeWidth="4" strokeLinecap="round"/>
        <circle cx="170" cy="224" r="5" fill="#f2a7b5"/>
      </g>
      <g className="robot-body">
        <path d="M112 251l-31 25-18 71q-4 17 11 21t21-12l23-52 20-21M228 251l31 25 18 71q4 17-11 21t-21-12l-23-52-20-21" fill="url(#robot-shell)" stroke="#315c4c" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M113 246q57 24 114 0l27 36-17 112H103L86 282z" fill="url(#robot-shell)" stroke="#315c4c" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M131 271q39 13 78 0l14 85h-106z" fill="url(#robot-chest)" stroke="#315c4c" strokeWidth="3" strokeLinejoin="round"/>
        <rect x="148" y="287" width="44" height="30" rx="8" fill="#10231b" stroke="#a8d5b8" strokeWidth="2"/>
        <text x="170" y="307" textAnchor="middle" fill="#f2a7b5" fontSize="13" fontFamily="monospace" fontWeight="700">AP</text>
        <g className="robot-lights"><circle cx="151" cy="335" r="3" fill="#f2a7b5"/><circle cx="170" cy="335" r="3" fill="#fff7e8"/><circle cx="189" cy="335" r="3" fill="#a8d5b8"/></g>
        <path d="M133 364h74" stroke="#315c4c" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round"/>
      </g>
      <g className="robot-sparkles" fill="#315c4c"><path d="M68 91l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/><path d="M271 223l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="76" cy="238" r="3" fill="#f2a7b5"/><circle cx="265" cy="92" r="4" fill="#f2a7b5"/></g>
    </svg>
    <figcaption>AP <i>·</i> YOUR CLOUD COMPANION</figcaption>
  </figure>;
}

function IdentityCard() {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef(null);
  function tilt(event) {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    ref.current.style.setProperty('--rx', `${-y * 8}deg`);
    ref.current.style.setProperty('--ry', `${x * 11}deg`);
  }
  function reset() { if (ref.current) { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg'); } }
  return <button ref={ref} className={`idcard ${flipped ? 'flipped' : ''}`} onPointerMove={tilt} onPointerLeave={reset} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Show identity card front' : 'Flip identity card to education details'}>
    <span className="card-face card-front"><span className="card-top"><span className="card-monogram">AP</span><span className="card-id">DIGITAL ID<br/>NO. 001 / 027</span></span><span className="card-copy"><span className="eyebrow">ENGINEER IN THE MAKING</span><strong>Avinash<br/>Pathuri<span className="cyan">.</span></strong><span className="card-role">Full Stack Developer<br/>Cloud &amp; DevOps Engineer</span></span><span className="card-bottom"><span>INDIA · UTC +05:30</span><span className="card-flip">FLIP ↗</span></span><span className="card-grid"/></span>
    <span className="card-face card-back"><span className="card-top"><span className="card-monogram">AP</span><span className="card-id">EDUCATION<br/>2023 — 2027</span></span><span className="card-copy"><span className="eyebrow">SATHYABAMA INSTITUTE OF SCIENCE &amp; TECHNOLOGY</span><strong>B.E. Computer<br/>Science &amp; Engineering</strong><span className="card-role">CGPA <b>7.9</b><br/>Python · Java · React · AWS · Docker · Terraform</span></span><span className="card-bottom"><span>STUDENT · BUILDER</span><span className="card-flip">BACK ↗</span></span><span className="card-grid"/></span>
  </button>;
}

function SectionHeading({ index, eyebrow, title, description, aside }) {
  return <div className="section-heading" data-reveal><div className="section-meta"><span className="section-no">{index}</span><span className="eyebrow">{eyebrow}</span></div><div className="heading-row"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{aside}</div></div>;
}

function Architecture({ nodes, compact = false, selected, onSelect }) {
  return <div className="architecture-wrap">
    <div className={`architecture ${compact ? 'compact' : ''}`} aria-label={`Architecture flow: ${nodes.join(' to ')}`}>
      {nodes.map((node, index) => <React.Fragment key={`${node}-${index}`}><button className={`arch-node ${selected === index ? 'active' : ''}`} onClick={() => onSelect?.(index)} aria-label={`Step ${index + 1}: ${node}`}><span className="arch-index">{String(index + 1).padStart(2, '0')}</span><span>{node}</span></button>{index < nodes.length - 1 && <span className="arch-link" aria-hidden="true"><i/></span>}</React.Fragment>)}
    </div>
    {nodes.includes('Bastion host') && <div className="nat-path"><span>PRIVATE SUBNET OUTBOUND</span><b>App EC2</b><i>→</i><b>NAT Gateway</b><i>→</i><b>Internet Gateway</b><i>→</i><b>Internet</b></div>}
  </div>;
}

function ProjectTile({ project, featured = false, onOpen }) {
  const ref = useRef(null);
  function tilt(event) {
    if (!ref.current || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    ref.current.style.setProperty('--tilt-x', `${-y * 3}deg`);
    ref.current.style.setProperty('--tilt-y', `${x * 3}deg`);
  }
  function resetTilt() {
    ref.current?.style.setProperty('--tilt-x', '0deg');
    ref.current?.style.setProperty('--tilt-y', '0deg');
  }
  return <article ref={ref} onPointerMove={tilt} onPointerLeave={resetTilt} className={`project-tile ${featured ? 'featured' : ''} accent-${project.accent}`} data-reveal>
    <div className="tile-top"><span className="project-number">{project.number} <span> / {String(projects.length).padStart(2, '0')}</span></span><span className="status"><i/>{project.status}</span></div>
    <div className="tile-art" aria-hidden="true"><div className="art-grid"/><div className="art-sphere"/><div className="art-lines"><i/><i/><i/><i/></div><span className="art-label">{project.tier.toUpperCase()} <b>·</b> SYSTEM MAP</span><div className="art-code">{project.stack.slice(0, 3).join(' / ')}</div></div>
    <div className="tile-copy"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.subtitle}</p>
      <div className="mini-flow">{project.flow.slice(0, featured ? 4 : 3).map((step, i) => <React.Fragment key={step}><span>{step}</span>{i < Math.min(project.flow.length, featured ? 4 : 3) - 1 && <b>→</b>}</React.Fragment>)}{project.flow.length > (featured ? 4 : 3) && <span className="more-flow">+{project.flow.length - (featured ? 4 : 3)}</span>}</div>
      <div className="tile-foot"><div className="tag-list project-tech-tags">{project.stack.slice(0, 4).map((tag) => <span key={tag}><TechnologyIcon label={tag}/><b>{tag}</b></span>)}{project.stack.length > 4 && <span>+{project.stack.length - 4}</span>}</div><button className="circle-link" onClick={() => onOpen(project)} aria-label={`Open details for ${project.title}`}><ArrowUpRight size={18}/></button></div>
    </div>
  </article>;
}

function ProjectDialog({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.classList.add('dialog-open');
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('dialog-open'); };
  }, [project, onClose]);
  if (!project) return null;
  return <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" onClick={onClose} aria-label="Close project details"><X/></button><div className="dialog-kicker"><span>{project.number} / {String(projects.length).padStart(2, '0')}</span><span>{project.tier}</span><span className="status"><i/>{project.status}</span></div><p className="eyebrow">{project.category}</p><h2 id="dialog-title">{project.title}</h2><p className="dialog-description">{project.description}</p><div className="dialog-architecture"><span className="eyebrow">SYSTEM FLOW</span><Architecture nodes={project.flow} compact/></div><div className="dialog-lower"><div><span className="eyebrow">IMPLEMENTATION NOTES</span><ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div><div><span className="eyebrow">TECHNOLOGY</span><div className="tag-list dialog-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div></div></section></div>;
}

function CertificateDialog({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.classList.add('dialog-open');
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('dialog-open'); };
  }, [certificate, onClose]);
  if (!certificate) return null;
  return <div className="certificate-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="certificate-viewer" role="dialog" aria-modal="true" aria-labelledby="certificate-viewer-title"><button className="dialog-close" onClick={onClose} aria-label="Close certificate preview"><X/></button><div className="certificate-viewer-copy"><span className="eyebrow">ORIGINAL CERTIFICATE · {certificate.date}</span><h2 id="certificate-viewer-title">{certificate.title}</h2><p>{certificate.issuer}</p></div><img src={certificate.image} alt={`${certificate.title} certificate, issued by ${certificate.issuer}`} /></section></div>;
}

function Certifications() {
  const [selected, setSelected] = useState(null);
  return <section className="section certifications-section" id="certifications"><div className="container"><SectionHeading index="05" eyebrow="Certifications & professional learning" title={<>Learning, put<br/><em>into practice.</em></>} description="Two verified learning milestones in cloud-connected IoT and quantum computing. Select a certificate to view the original document."/>
    <div className="certificate-grid">{certificates.map((certificate, index) => <article className={`certificate-card certificate-${certificate.accent}`} data-reveal key={certificate.id}><div className="certificate-image-wrap"><img src={certificate.image} alt={`${certificate.title} certificate thumbnail`} loading="lazy"/><span className="certificate-mark">0{index + 1} / CERTIFICATE</span><button className="certificate-zoom" onClick={() => setSelected(certificate)} aria-label={`View full certificate: ${certificate.title}`}><ArrowUpRight size={17}/></button></div><div className="certificate-content"><span className="eyebrow">{certificate.issuer}</span><h3>{certificate.title}</h3><p className="certificate-subtitle">{certificate.subTitle}</p><p className="certificate-detail">{certificate.detail}</p><div className="certificate-partners">{certificate.partners}</div><div className="certificate-footer"><span>{certificate.date}</span><button onClick={() => setSelected(certificate)}>View certificate <ArrowUpRight size={14}/></button></div>{certificate.id === 'quantum' && <span className="credit-tag">1 ACADEMIC CREDIT · {certificate.reference}</span>}</div></article>)}</div>
  </div><CertificateDialog certificate={selected} onClose={() => setSelected(null)}/></section>;
}

function Projects() {
  const [filter, setFilter] = useState(categories[0]);
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => filter === 'All work' ? projects : projects.filter((project) => project.category === filter), [filter]);
  const featured = filtered.filter((project) => project.tier === 'Flagship');
  const others = filtered.filter((project) => project.tier !== 'Flagship');
  return <section className="section work-section" id="work"><div className="container"><SectionHeading index="02" eyebrow="Selected work · 2023—26" title={<>Systems built<br/><em>to work together.</em></>} description="Seven projects across cloud engineering, deployment and application development. Open a system map to see how each piece fits." aside={<span className="work-count">{String(projects.length).padStart(2, '0')} <small>PROJECTS</small></span>}/>
    <div className="project-tools" data-reveal><div className="filter-row" role="group" aria-label="Filter projects">{categories.map((category) => <button className={filter === category ? 'filter active' : 'filter'} key={category} onClick={() => setFilter(category)}>{category}<span>{category === 'All work' ? projects.length : projects.filter((project) => project.category === category).length}</span></button>)}</div><span className="filter-hint">SELECT A PROJECT TO EXPLORE <ArrowDownRight size={14}/></span></div>
    {featured.length > 0 && <><div className="group-label" data-reveal><span>FEATURED ENGINEERING</span><span>01—03</span></div><div className="project-grid featured-grid">{featured.map((project) => <ProjectTile key={project.id} project={project} featured onOpen={setSelected}/>)}</div></>}
    {others.length > 0 && <><div className="group-label second-label" data-reveal><span>MORE SYSTEMS &amp; APPLICATIONS</span><span>{String(others[0].number).padStart(2, '0')}—{String(others.at(-1).number).padStart(2, '0')}</span></div><div className="project-grid">{others.map((project) => <ProjectTile key={project.id} project={project} onOpen={setSelected}/>)}</div></>}
  </div><ProjectDialog project={selected} onClose={() => setSelected(null)}/></section>;
}

function Lab() {
  const [activeId, setActiveId] = useState(architectures[0].id);
  const [activeNode, setActiveNode] = useState(0);
  const active = architectures.find((item) => item.id === activeId);
  const project = projects.find((item) => item.id === active.id);
  const currentNode = active.nodes[activeNode];
  return <section className="section lab-section" id="lab"><div className="container"><SectionHeading index="03" eyebrow="Inside my engineering lab" title={<>Inside My<br/><em>Engineering Lab.</em></>} description="Explore five project architectures. Trace the route, then select a component to see its role."/>
    <div className="lab-shell" data-reveal><div className="lab-sidebar"><span className="eyebrow">ARCHITECTURE INDEX <span className="live-dot"/></span><div className="lab-tabs">{architectures.map((arch, i) => <button key={arch.id} className={arch.id === activeId ? 'lab-tab active' : 'lab-tab'} onClick={() => { setActiveId(arch.id); setActiveNode(0); }}><span className="lab-tab-no">{String(i + 1).padStart(2, '0')}</span><span>{arch.label}<small>{arch.caption}</small></span><ArrowUpRight size={14}/></button>)}</div><div className="lab-note"><span className="eyebrow">DESIGN CONTEXT</span><p>{active.detail}</p></div></div><div className="lab-canvas" key={active.id}><div className="canvas-top"><span><i/> SYSTEM FLOW / {active.id.toUpperCase()}</span><span>INTERACTIVE DIAGRAM</span></div><div className="lab-diagram"><Architecture nodes={active.nodes} selected={activeNode} onSelect={setActiveNode}/></div><div className="node-inspector"><div><span className="eyebrow">COMPONENT {String(activeNode + 1).padStart(2, '0')} / {String(active.nodes.length).padStart(2, '0')}</span><h3>{currentNode}</h3><p>{nodeDescription(active.id, activeNode)}</p></div><span className="inspector-symbol">{activeNode === 0 ? '↗' : activeNode === active.nodes.length - 1 ? '✓' : '◈'}</span></div><div className="canvas-footer"><span>IMPLEMENTATION STATUS</span><span className="status"><i/>{project?.status ?? 'Architecture view'}</span></div></div></div>
  </div></section>;
}

function nodeDescription(id, index) {
  const descriptions = {
    'two-tier': ['External entry point for internet-facing traffic.', 'Connects the VPC public subnet with internet routes.', 'Hosts public-facing administration components.', 'Controlled access point for administering private instances.', 'Isolated application network with restricted inbound paths.', 'Private workload host; outbound internet can use NAT.'],
    flask: ['Browser traffic arrives over HTTPS.', 'Caddy handles reverse proxying at the public edge.', 'Application compute stays in the private network.', 'Gunicorn serves Python web requests to Flask.', 'The Flask application handles the application logic.'],
    security: ['The AWS resources in scope for a scan.', 'Boto3-based checks inspect configured resources.', 'Seven supported rules evaluate selected security settings.', 'A rule violation is recorded as a finding.', 'Logs, metrics and alarms provide scan observability.', 'SNS and SQS route notification events.', 'Supported findings can invoke a finding-specific remediation.'],
    cloudopt: ['Workload requirements are the system input.', 'Random Forest estimates CPU, memory, pod and node needs.', 'Predictions become a capacity estimate.', 'Candidate AWS configurations are constrained before optimization.', 'QAOA evaluates infrastructure choices against selected objectives.', 'Results are recommendations; no resources are provisioned.'],
    docapp: ['An HTTPS request enters the application stack.', 'Nginx reverse-proxies the request to the backend.', 'The Node.js API handles application requests.', 'The API returns its response through the proxy. PM2 supervises the process on AWS EC2; S3 stores application backups.'],
  };
  return descriptions[id]?.[index] ?? 'A component in the selected architecture.';
}

function technologyContext(label) {
  const aliases = { 'AWS S3': ['S3'], 'AWS IAM': ['IAM'], 'AWS VPC': ['VPC'], 'AWS EC2': ['AWS EC2'], 'IAM Policies': ['IAM'], 'S3 Security': ['S3'] };
  const names = aliases[label] ?? [label];
  const related = projects.filter((project) => project.stack.some((technology) => names.includes(technology)));
  return related.length ? `Project context: ${related.map((project) => project.title).join(' · ')}.` : `${label} is listed in my engineering toolkit.`;
}

function Skills() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [groupFilter, setGroupFilter] = useState('All tools');
  const active = hovered ?? selected;
  const visibleGroups = groupFilter === 'All tools' ? skillGroups : skillGroups.filter((group) => group.name === groupFilter);
  return <section className="section skills-section" id="skills"><div className="container"><SectionHeading index="04" eyebrow="Tools in the toolkit" title={<>A practical<br/><em>engineering stack.</em></>} description="Explore tools and concepts listed across my profile and project work. The portfolio describes project context without assigning proficiency scores."/>
    <div className="skill-filter-row" role="group" aria-label="Filter technologies">{['All tools', ...skillGroups.map((group) => group.name)].map((name) => <button className={groupFilter === name ? 'skill-filter active' : 'skill-filter'} key={name} onClick={() => { setGroupFilter(name); setHovered(null); setSelected(null); }} aria-pressed={groupFilter === name}>{name}</button>)}</div>
    <div className="skills-wrap" data-reveal key={groupFilter}>{visibleGroups.map((group) => <div className={`skill-group color-${group.color}`} key={group.name}><div className="skill-group-head"><span>{group.name}</span><i/></div><div className="element-grid">{group.items.map(([, name]) => <button key={name} className={active === name ? 'element active' : 'element'} onPointerEnter={() => setHovered(name)} onPointerLeave={() => setHovered(null)} onFocus={() => setHovered(name)} onBlur={() => setHovered(null)} onClick={() => setSelected(selected === name ? null : name)} aria-expanded={selected === name} aria-label={`${name}: ${selected === name ? 'hide' : 'show'} project context`} title={technologyContext(name)}><TechnologyIcon label={name}/><span>{name}</span></button>)}</div></div>)}</div><div className="skill-detail" aria-live="polite"><span className="detail-cross">+</span><span className="eyebrow">{active ? 'TECHNOLOGY CONTEXT' : 'SELECT A TECHNOLOGY'}</span><p>{active ? technologyContext(active) : 'Hover, focus or select a technology to connect it to relevant project details.'}</p><span className="detail-index">{active ? 'PROJECTS / TOOLKIT' : `${skillGroups.reduce((total, group) => total + group.items.length, 0)} TECHNOLOGIES`}</span></div>
  </div></section>;
}

function Experience() {
  const [expanded, setExpanded] = useState('avira');
  const entries = [
    { id: 'avira', date: 'JUN 2026 — JUL 2026', type: 'INTERNSHIP', role: 'Cloud Engineer Intern', org: 'Avira Digital Technologies', content: ['Deployed Dockerized applications on AWS EC2 and provisioned infrastructure with Terraform.', 'Configured VPCs, EC2, subnets, route tables and security groups.', 'Maintained GitLab CI/CD workflows; managed Linux servers, deployment monitoring, troubleshooting and documentation.'], tags: ['AWS', 'Terraform', 'Docker', 'GitLab CI/CD', 'Linux'] },
    { id: 'docapp', date: '2025 — PRESENT', type: 'STARTUP EXPERIENCE', role: 'DevOps Engineer & Marketing Research Associate', org: 'DocApp', content: ['Supported AWS deployment operations including server setup, domain and DNS configuration, SSL setup and API testing.', 'Configured Nginx, PM2 and Certbot for a Node.js backend; backed up application files to S3.', 'Contributed to market research, marketing initiatives, candidate coordination and product operations.'], tags: ['AWS', 'Node.js', 'Nginx', 'PM2', 'Certbot'] },
  ];
  return <section className="section experience-section" id="about"><div className="container"><SectionHeading index="01" eyebrow="The person behind the systems" title={<>Build with intent.<br/><em>Operate with care.</em></>} description="I’m a final-year Computer Science Engineering student and software engineer aspirant. My interests span software engineering, full stack and backend development, Python, AWS cloud engineering, DevOps automation, infrastructure as code, quantum computing and AI/ML applications. I enjoy developing applications, automating infrastructure and exploring new engineering solutions."/>
    <div className="about-grid"><div className="about-story" data-reveal><div className="story-orbit"><span>01</span><div><b>APPLICATIONS</b><i>↗</i></div><div><b>INFRASTRUCTURE</b><i>↗</i></div><div><b>OPERATIONS</b><i>↗</i></div></div><div className="story-text"><span className="eyebrow">HOW I THINK ABOUT ENGINEERING</span><p>Software doesn’t end at the code. I’m interested in how applications, cloud infrastructure and deployment workflows connect—and how thoughtful automation can make the whole system easier to build and run.</p><div className="story-link"><span>HANDS-ON EXPERIENCE</span><ArrowDownRight size={16}/></div></div></div>
      <div className="timeline" data-reveal>{entries.map((entry) => <article className={`timeline-entry ${expanded === entry.id ? 'expanded' : ''}`} data-reveal key={entry.id}><button className="timeline-head" onClick={() => setExpanded(expanded === entry.id ? '' : entry.id)} aria-expanded={expanded === entry.id}><span className="timeline-dot"/><span className="timeline-date">{entry.date}</span><span className="timeline-role"><b>{entry.role}</b><small>{entry.org} · {entry.type}</small></span><ChevronDown className="timeline-chevron" size={17}/></button>{expanded === entry.id && <div className="timeline-content"><ul>{entry.content.map((line) => <li key={line}>{line}</li>)}</ul><div className="tag-list timeline-tags">{entry.tags.map((tag) => <span key={tag}><TechnologyIcon label={tag}/>{tag}</span>)}</div></div>}</article>)}</div>
    </div><div className="profile-headline" data-reveal><span className="eyebrow">PROFILE · HE/HIM</span><p>Full Stack Developer <i>|</i> Cloud Engineer <i>|</i> DevOps Engineer <i>|</i> Final Year CSE Student</p></div><div className="education-strip" data-reveal><div><span className="eyebrow">EDUCATION</span><b>Sathyabama Institute of Science &amp; Technology</b><span>B.E. Computer Science &amp; Engineering · 2023—2027</span></div><div className="cgpa">7.9<small>CGPA</small></div></div>
  </div></section>;
}

function Highlights() {
  return <section className="highlights-band"><div className="container highlights-inner"><div className="highlight-intro"><span className="eyebrow">ENGINEERING PRACTICE</span><p>Work that connects<br/>the moving parts.</p></div><div className="highlight-list"><span><i>01</i> Terraform infrastructure provisioning</span><span><i>02</i> Dockerized application deployment</span><span><i>03</i> CI/CD and Linux operations</span><span><i>04</i> Security scanning and remediation workflows</span><span><i>05</i> Reverse proxies and HTTPS setup</span><span><i>06</i> ML-to-QAOA infrastructure recommendations</span></div></div></section>;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [eggOpen, setEggOpen] = useState(false);
  useEffect(() => {
    if (!eggOpen) return undefined;
    const closeOnEscape = (event) => event.key === 'Escape' && setEggOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [eggOpen]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${email}`; }
  }
  return <footer className="contact-section" id="contact"><div className="contact-glow"/><div className="container contact-content"><div className="contact-top"><span className="eyebrow"><i className="live-dot"/> OPEN TO GOOD ENGINEERING PROBLEMS</span><span className="contact-coordinate">13° 04′ N / BUILDING SYSTEMS</span></div><h2>Have an interesting<br/><em>engineering problem?</em></h2><p>From code to cloud, from ideas to impact.</p><div className="contact-actions"><MagneticLink className="contact-email" href={`mailto:${email}`}>{email}<ArrowUpRight size={18}/></MagneticLink><button className="copy-button" onClick={copyEmail} aria-label="Copy email address">{copied ? <><Check size={16}/> COPIED</> : <><Copy size={16}/> COPY EMAIL</>}</button></div><div className="contact-meta"><div className="contact-links"><a href="https://www.linkedin.com/in/avinash-pathuri" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a><a href="tel:+917801059991">+91 78010 59991</a></div><div className="footer-end"><span className="footer-note">© 2026 AVINASH PATHURI <span>·</span> DESIGNED TO CONNECT THE DOTS.</span><button className="easter-egg-trigger" onClick={() => setEggOpen(true)} aria-label="Open developer easter egg" title="A small developer easter egg">AP</button></div></div></div>{eggOpen && <div className="egg-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setEggOpen(false)}><section className="egg-panel" role="dialog" aria-modal="true" aria-labelledby="egg-title"><button className="dialog-close" onClick={() => setEggOpen(false)} aria-label="Close developer message"><X size={17}/></button><span className="eyebrow"><Terminal size={13}/> SYSTEM MESSAGE / 001</span><h3 id="egg-title">Hello, builder.</h3><p>Every great system starts with a small idea and a good feedback loop. Keep shipping thoughtfully.</p><code>status: ready_to_build</code></section></div>}</footer>;
}

function Hero() {
  const [greeting, setGreeting] = useState(false);
  return <section className="hero" id="home"><div className="hero-stars" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <i key={i} style={{ '--x': `${(i * 47 + 7) % 100}%`, '--y': `${(i * 31 + 9) % 100}%`, '--delay': `${(i % 7) * .45}s` }}/>)}</div><div className="hero-glow"/><div className="hero-main container"><div className="hero-copy"><div className="hero-kicker"><span className="live-dot"/> FINAL YEAR COMPUTER SCIENCE STUDENT <span className="kicker-line"/></div><p className="hero-intro">Hey, I’m Avinash Pathuri<span className="cyan">!</span> <button onClick={() => setGreeting(!greeting)} aria-label="Show introduction"><Sparkles size={14}/></button></p>{greeting && <div className="speech-bubble">I’m a final-year Computer Science Engineering student interested in full stack development, AWS cloud engineering, DevOps automation, quantum computing and AI/ML applications. I enjoy building useful applications, automating infrastructure and exploring new engineering solutions. Welcome to my portfolio!</div>}<h1 className="hero-title" aria-label="From code to cloud, from ideas to impact."><span className="hero-title-line"><span>From code to cloud,</span></span><span className="hero-title-line hero-title-accent"><em><span>from ideas to impact.</span></em></span></h1><p className="hero-subtitle">Full Stack Developer <i>·</i> Cloud Engineer <i>·</i> DevOps Engineer</p><p className="hero-description">Quantum computing enthusiast. Python · AWS · AI/ML<br/>He / Him</p><div className="hero-actions"><MagneticLink className="button-primary" href="#work">Explore my work <ArrowUpRight size={15}/></MagneticLink><a className="button-quiet" href="#contact">Let’s connect <ArrowRight size={15}/></a></div><div className="hero-footnote"><span>01 / 07 PROJECTS</span><span>SCROLL TO EXPLORE <ArrowDownRight size={12}/></span></div></div><div className="hero-visual"><AvatarScene/><RobotCompanion/><span className="float-tech float-tech-code" aria-hidden="true"><Code2 size={16}/><b>PY</b></span><span className="float-tech float-tech-cloud" aria-hidden="true"><Cloud size={16}/><b>AWS</b></span><span className="float-tech float-tech-ops" aria-hidden="true"><GitBranch size={15}/><b>DEVOPS</b></span><div className="card-position"><IdentityCard/></div><span className="visual-coordinates">CS · CLOUD · AUTOMATION</span></div></div><div className="hero-bottom container"><span><b>01</b> APPLICATIONS</span><span><b>02</b> INFRASTRUCTURE</span><span><b>03</b> OPERATIONS</span><span className="scroll-line"/></div></section>;
}

function App() {
  useReveal();
  const scroll = useScrollState();
  const [theme, setTheme] = useState(() => {
    try { return window.localStorage.getItem('avinash-portfolio-theme') === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101712' : '#FFF7E8');
    try { window.localStorage.setItem('avinash-portfolio-theme', theme); } catch { /* Theme still works for this visit. */ }
  }, [theme]);
  const backToTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <><BrandedLoader/><Header theme={theme} activeSection={scroll.active} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}/><div className="scroll-progress" role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(scroll.progress * 100)}><span style={{ transform: `scaleX(${scroll.progress})` }}/></div><main><Hero/><Experience/><Highlights/><Projects/><Lab/><Skills/><Certifications/><section className="closing-note"><div className="container"><span className="eyebrow">THOUGHTFUL SYSTEMS START WITH CLEAR CONNECTIONS</span><span>APPLICATION <b>↔</b> INFRASTRUCTURE <b>↔</b> OPERATIONS</span></div></section></main><Contact/>{scroll.showTop && <button className="back-to-top" onClick={backToTop} aria-label="Back to top" title="Back to top"><ArrowUp size={17}/></button>}<CustomCursor/></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
