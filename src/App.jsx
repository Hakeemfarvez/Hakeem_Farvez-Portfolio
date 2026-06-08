import { useState, useEffect, useRef } from "react";

const T = {
  bg0:     "#04050d",
  bg1:     "#080b18",
  bg2:     "#0d1025",
  violet:  "#7c3aed",
  magenta: "#d946ef",
  cyan:    "#06b6d4",
  amber:   "#f59e0b",
  green:   "#10b981",
  rose:    "#f43f5e",
  white:   "#f0f4ff",
  muted:   "#4a5270",
  border:  "rgba(124,58,237,0.18)",
};

const GRAD = {
  primary: `linear-gradient(135deg, ${T.violet}, ${T.magenta})`,
  cyber:   `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
  amber:   `linear-gradient(135deg, ${T.amber}, ${T.rose})`,
  green:   `linear-gradient(135deg, ${T.green}, ${T.cyan})`,
  full:    `linear-gradient(135deg, ${T.violet}, ${T.magenta}, ${T.cyan})`,
  text:    `linear-gradient(90deg, ${T.violet}, ${T.magenta}, ${T.cyan})`,
};

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Certifications", "Contact"];
const TYPED_WORDS = ["RTL Design", "Verilog HDL", "FPGA Dev", "VLSI Design", "Digital Logic"];
const HERO_STATS = [
  ["7.30", "CGPA"],
  ["3+",   "Projects"],
  ["6",    "Certs"],
  ["3rd",  "Year"],
];

const SKILLS = {
  "Core Electronics": {
    color: T.cyan, icon: "⚡",
    skills: [
      { name: "Digital Electronics",   level: 88 },
      { name: "Circuit Analysis",       level: 82 },
      { name: "Electronic Devices",     level: 78 },
      { name: "Analog Electronics",     level: 72 },
      { name: "Power Systems",          level: 68 },
    ],
  },
  "VLSI & HDL": {
    color: T.violet, icon: "🔲",
    skills: [
      { name: "Verilog HDL",            level: 85 },
      { name: "RTL Design",             level: 78 },
      { name: "FSM Design",             level: 82 },
      { name: "Digital Logic Design",   level: 88 },
      { name: "Testbench Development",  level: 70 },
    ],
  },
  "Tools & EDA": {
    color: T.magenta, icon: "🛠",
    skills: [
      { name: "Xilinx ISE / Vivado",    level: 75 },
      { name: "ModelSim",               level: 72 },
      { name: "MATLAB / Simulink",      level: 68 },
      { name: "Git & GitHub",           level: 80 },
      { name: "EDA Playground",         level: 70 },
    ],
  },
  "Programming": {
    color: T.amber, icon: "💻",
    skills: [
      { name: "C / Embedded C",         level: 85 },
      { name: "Python",                 level: 65 },
      { name: "SystemVerilog",          level: 60 },
      { name: "MATLAB Scripting",       level: 62 },
    ],
  },
};

const PROJECTS = [
  {
    tag: "VLSI", image: "/Projects/carparking.jpg.jpeg",
    title: "Smart Car Parking System",
    subtitle: "Verilog HDL · FSM · Xilinx ISE",
    desc: "FSM-based parking controller with password authentication, entry/exit sensor logic, LED indicators, and 7-segment display. Fully simulated and verified in Xilinx ISE.",
    tech: ["Verilog HDL", "FSM", "RTL Design", "Xilinx ISE"],
    grad: GRAD.cyber, glow: T.violet,
    github: "https://github.com/Hakeemfarvez/Car-Parking-System-Verilog",
    demo: "https://github.com/Hakeemfarvez",
  },
  {
    tag: "Embedded", image: "/Projects/solarman.jpg.jpeg",
    title: "IoT Solar Monitoring System",
    subtitle: "ESP32 · ACS712 · DHT11 · Cloud",
    desc: "Real-time solar panel monitoring using ESP32-WROOM-32 with ACS712 current sensor, voltage divider, DHT11 temperature sensor, relay control, and cloud dashboard.",
    tech: ["ESP32", "Arduino", "ACS712", "IoT", "C++"],
    grad: GRAD.amber, glow: T.amber,
    github: "https://github.com/Hakeemfarvez",
    demo: "https://github.com/Hakeemfarvez",
  },
  {
    tag: "VLSI", image: "/Projects/digital.jpeg",
    title: "Digital Logic Mini-Projects",
    subtitle: "Verilog · EDA Playground · ModelSim",
    desc: "Collection of RTL designs: Traffic Light Controller, ALU, Binary Counters, Shift Registers, Sequence Detectors. All simulated with waveform verification.",
    tech: ["Verilog", "RTL", "ModelSim", "EDA Playground"],
    grad: GRAD.primary, glow: T.magenta,
    github: "https://github.com/Hakeemfarvez",
    demo: "https://github.com/Hakeemfarvez",
  },
];

const EDUCATION = [
  { degree: "B.E. Electrical & Electronics Engineering", inst: "Sri Eshwar College of Engineering, Coimbatore", year: "2024–2028", grade: "CGPA: 7.30", note: "Specializing in VLSI & Digital Design", current: true, color: T.violet },
  { degree: "Higher Secondary Certificate (HSC)", inst: "Pallapatti Higher Secondary School", year: "2022–2024", grade: "88.1%", note: "Physics, Chemistry, Mathematics", current: false, color: T.cyan },
  { degree: "Secondary School (SSLC)", inst: "Pallapatti Higher Secondary School", year: "2021–2022", grade: "83.2%", note: "Distinction", current: false, color: T.magenta },
];

const CERTIFICATIONS = [
  { icon: "⚡", title: "Fundamentals of Electrical Engineering", issuer: "NPTEL · IIT",       date: "Nov 2025", color: T.amber,   image: "Nptel1.jpg.jpeg" },
  { icon: "💻", title: "C Programming",                          issuer: "Sololearn",          date: "Nov 2024", color: T.cyan,    image: "sololearn.jpg.jpeg" },
  { icon: "📊", title: "MATLAB Onramp & Simulink Onramp",        issuer: "MathWorks",          date: "Mar 2026", color: T.green,   image: "simulimk.jpg.jpeg" },
  { icon: "🧠", title: "Design Thinking - A Primer",             issuer: "NPTEL · IIT Madras", date: "2025",     color: T.magenta, image: "nptel2.jpg.jpeg" },
  { icon: "🔬", title: "VLSI Design & Semiconductor Industry Workshop", issuer: "ChipXpert Technologies Pvt. Ltd.", date: "May 2026", color: T.violet, image: "workshop.jpg.jpeg" },
  { icon: "📩", title: "MernStack Internship",                   issuer: "Better Tomorrow",    date: "Dec 2025", color: T.amber,   image: "Mernstack.jpg.jpeg" },
];

const ACHIEVEMENTS = [
  { icon: "🏆", title: "Active VLSI Learner",      desc: "Consistent HDL practice via HDLBits, Chipverify & EDA Playground",                color: T.amber  },
  { icon: "🔧", title: "Hardware Project Builder",  desc: "ESP32 solar monitor, FSM parking system, embedded automation projects",           color: T.cyan   },
  { icon: "🎓", title: "Academic Excellence",       desc: "CGPA 7.30, targeting VLSI core placements in Bangalore's semiconductor industry", color: T.violet },
  { icon: "📜", title: "6 Certifications",          desc: "NPTEL, MathWorks, Sololearn, Mernstack, VLSI workshop — continuously upskilling", color: T.green  },
];

const CONTACTS = [
  { icon: "✉️", label: "Email",    value: "abdulhakeem47405@gmail.com", href: "mailto:abdulhakeem47405@gmail.com",                             color: T.magenta },
  { icon: "📱", label: "Phone",    value: "+91 8220709240",             href: "tel:+918220709240",                                             color: T.cyan    },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/abdulhakeem",href: "https://www.linkedin.com/in/abdul-hakeem-a-97b793333/",         color: T.violet  },
  { icon: "🐙", label: "GitHub",   value: "github.com/Hakeemfarvez",   href: "https://github.com/Hakeemfarvez",                               color: T.amber   },
];

const TICKER_ITEMS = [
  "Verilog HDL","RTL Design","FSM Design","FPGA Development",
  "Digital Electronics","Embedded Systems","VLSI Design",
  "Semiconductor Technology","ModelSim","Xilinx ISE","SystemVerilog","EDA Playground",
];

// ── HOOKS ─────────────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, inView];
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

// ── RESPONSIVE HOOK ───────────────────────────────────────────────────────
function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return mobile;
}

// ── PARTICLE CANVAS ───────────────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const COLORS = [T.violet, T.magenta, T.cyan, T.amber, T.green];
    const N = 60;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.2,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${(1 - dist / 120) * 0.15})`; ctx.lineWidth = 0.6; ctx.stroke();
        }
      }
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, "0"); ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, opacity: 0.6, pointerEvents: "none" }} />;
}

// ── GLITCH TEXT ───────────────────────────────────────────────────────────
function GlitchText({ children }) {
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ position: "absolute", inset: 0, background: GRAD.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "blur(8px)", opacity: 0.5, animation: "glitch-blur 3s ease-in-out infinite" }}>{children}</span>
      <span style={{ background: GRAD.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", position: "relative" }}>{children}</span>
    </span>
  );
}

// ── NEON CARD ─────────────────────────────────────────────────────────────
function NeonCard({ children, glow = T.violet, style = {} }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: "linear-gradient(135deg, rgba(13,16,37,0.95), rgba(8,11,24,0.98))",
      border: `1px solid ${hov ? glow + "88" : glow + "28"}`,
      borderRadius: 20, backdropFilter: "blur(20px)", position: "relative", overflow: "hidden",
      transform: hov ? "translateY(-4px)" : "translateY(0)",
      boxShadow: hov ? `0 0 0 1px ${glow}33, 0 16px 48px ${glow}22` : `0 0 0 1px ${glow}11`,
      transition: "all 0.35s cubic-bezier(0.23,1,0.32,1)", ...style,
    }}>
      {hov && <div style={{ position: "absolute", inset: 0, zIndex: 0, background: `linear-gradient(105deg, transparent 40%, ${glow}08 50%, transparent 60%)`, animation: "shimmer 1s ease-in-out", pointerEvents: "none" }} />}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

// ── SKILL BAR ─────────────────────────────────────────────────────────────
function SkillBar({ name, level, color, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12, fontFamily: "'JetBrains Mono',monospace", color: "#8892b0" }}>{name}</span>
        <span style={{ fontSize: 12, color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{level}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.04)", overflow: "visible", position: "relative" }}>
        <div style={{ position: "absolute", top: -2, left: 0, height: 10, borderRadius: 99, background: `linear-gradient(90deg, ${color}99, ${color})`, width: inView ? `${level}%` : "0%", transition: `width 1.1s cubic-bezier(0.23,1,0.32,1) ${delay}s`, boxShadow: `0 0 12px ${color}99` }} />
        {inView && <div style={{ position: "absolute", top: "50%", left: `${level}%`, width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 10px ${color}`, transform: "translate(-50%,-50%)", transition: `left 1.1s cubic-bezier(0.23,1,0.32,1) ${delay}s` }} />}
      </div>
    </div>
  );
}

// ── REVEAL ────────────────────────────────────────────────────────────────
function Reveal({ children, style, delay = 0 }) {
  const [ref, inView] = useInView(0.08);
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

// ── SECTION TAG + HEADING ─────────────────────────────────────────────────
function SectionTag({ children, color = T.violet }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{ width: 36, height: 2, background: `linear-gradient(90deg, ${color}, transparent)`, borderRadius: 2 }} />
      <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.22em", color, textTransform: "uppercase" }}>{children}</span>
      <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${color}22, transparent)` }} />
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(26px,4vw,44px)", color: T.white, lineHeight: 1.1, margin: "0 0 40px" }}>
      {children}
    </h2>
  );
}

// ── GLOBAL STYLES ─────────────────────────────────────────────────────────
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Syne:wght@600;700;800&display=swap');
      @import url('https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { font-family: 'JetBrains Mono', monospace; background: ${T.bg0}; overflow-x: hidden; }
      ::selection { background: ${T.violet}55; color: #fff; }
      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: linear-gradient(${T.violet}, ${T.magenta}); border-radius: 99px; }
      @keyframes spin        { to { transform: rotate(360deg); } }
      @keyframes pulse       { 0%,100%{opacity:1} 50%{opacity:0.5} }
      @keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
      @keyframes shimmer     { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
      @keyframes glitch-blur { 0%,100%{opacity:0.4;filter:blur(8px)} 50%{opacity:0.7;filter:blur(12px)} }
      @keyframes border-glow { 0%,100%{box-shadow:0 0 10px ${T.violet}44} 50%{box-shadow:0 0 30px ${T.magenta}66} }
      @keyframes ticker      { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes orbit       { to{transform:rotate(360deg) translateX(80px) rotate(-360deg)} }
      @keyframes scanline    { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
      @keyframes blink       { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes fadeIn      { from{opacity:0} to{opacity:1} }
      @keyframes slideUp     { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
    `}</style>
  );
}

// ── LOADING SCREEN ────────────────────────────────────────────────────────
function LoadingScreen() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v += Math.random() * 18 + 5;
      if (v >= 100) { v = 100; clearInterval(t); }
      setPct(Math.floor(v));
    }, 80);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: T.bg0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono',monospace", gap: 32 }}>
      <GlobalStyles />
      <div style={{ position: "relative", width: 100, height: 100 }}>
        <svg viewBox="0 0 100 100" style={{ width: 100, height: 100, animation: "spin 3s linear infinite", position: "absolute" }}>
          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke={T.violet} strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
        <svg viewBox="0 0 100 100" style={{ width: 100, height: 100, animation: "spin 2s linear infinite reverse", position: "absolute" }}>
          <polygon points="50,15 85,32.5 85,67.5 50,85 15,67.5 15,32.5" fill="none" stroke={T.magenta} strokeWidth="1" strokeDasharray="2 4" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 28, animation: "pulse 1s ease-in-out infinite" }}>⚡</span>
        </div>
      </div>
      <div style={{ width: 240, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <div style={{ width: "100%", height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: GRAD.full, transition: "width 0.1s", borderRadius: 99, boxShadow: `0 0 10px ${T.magenta}` }} />
        </div>
        <span style={{ fontSize: 11, color: T.muted, letterSpacing: "0.2em" }}>LOADING — {pct}%</span>
      </div>
      <p style={{ fontSize: 13, color: T.violet, letterSpacing: "0.3em", animation: "pulse 2s ease-in-out infinite" }}>VLSI PORTFOLIO</p>
    </div>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────────────────
function Navbar({ scrollY, scrollTo }) {
  const [hov, setHov] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      backdropFilter: "blur(20px)",
      background: scrollY > 50 ? "rgba(4,5,13,0.95)" : "transparent",
      borderBottom: scrollY > 50 ? `1px solid ${T.violet}22` : "none",
      transition: "all 0.4s",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: GRAD.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", boxShadow: `0 0 20px ${T.violet}55` }}>AH</div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white }}>
            Abdul<span style={{ background: GRAD.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}> Hakeem</span>
          </span>
        </div>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => scrollTo(link)} onMouseEnter={() => setHov(link)} onMouseLeave={() => setHov(null)} style={{ background: hov === link ? `${T.violet}18` : "transparent", border: `1px solid ${hov === link ? T.violet + "44" : "transparent"}`, borderRadius: 8, cursor: "pointer", padding: "6px 13px", fontSize: 12, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.08em", color: hov === link ? T.violet : "#e6eefc", transition: "all 0.25s" }}>
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo("Contact")} style={{ marginLeft: 8, padding: "7px 16px", borderRadius: 99, background: GRAD.primary, border: "none", fontSize: 12, fontWeight: 700, color: "#fff", cursor: "pointer", fontFamily: "'JetBrains Mono',monospace", boxShadow: `0 0 20px ${T.violet}44`, transition: "transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.currentTarget.style.transform = ""}
            >Hire Me ⚡</button>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(o => !o)} style={{ background: `${T.violet}18`, border: `1px solid ${T.violet}44`, borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: T.violet, fontSize: 18 }}>
            {menuOpen ? "✕" : "☰"}
          </button>
        )}
      </div>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{ background: "rgba(4,5,13,0.98)", backdropFilter: "blur(20px)", borderTop: `1px solid ${T.violet}22`, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => { scrollTo(link); setMenuOpen(false); }} style={{ background: "transparent", border: "none", padding: "12px 8px", textAlign: "left", fontSize: 14, fontFamily: "'JetBrains Mono',monospace", color: "#e6eefc", cursor: "pointer", letterSpacing: "0.08em", borderBottom: `1px solid ${T.violet}11` }}>
              {link}
            </button>
          ))}
          <button onClick={() => { scrollTo("Contact"); setMenuOpen(false); }} style={{ marginTop: 8, padding: "12px", borderRadius: 10, background: GRAD.primary, border: "none", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
            Hire Me ⚡
          </button>
        </div>
      )}
    </nav>
  );
}

// ── TICKER TAPE ───────────────────────────────────────────────────────────
function TickerTape() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ overflow: "hidden", padding: "12px 0", borderTop: `1px solid ${T.violet}18`, borderBottom: `1px solid ${T.violet}18`, background: `${T.violet}08` }}>
      <div style={{ display: "flex", gap: 40, whiteSpace: "nowrap", animation: "ticker 20s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: T.muted, letterSpacing: "0.12em", flexShrink: 0, display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ color: T.violet, fontSize: 7 }}>◆</span>{item.toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroSection({ scrollTo }) {
  const isMobile = useIsMobile();
  const [typed, setTyped] = useState("");
  const wi = useRef(0), ci = useRef(0), del = useRef(false);

  useEffect(() => {
    const tick = setInterval(() => {
      const word = TYPED_WORDS[wi.current];
      if (!del.current) {
        ci.current++;
        setTyped(word.slice(0, ci.current));
        if (ci.current === word.length) del.current = true;
      } else {
        ci.current--;
        setTyped(word.slice(0, ci.current));
        if (ci.current === 0) {
          del.current = false;
          wi.current = (wi.current + 1) % TYPED_WORDS.length;
        }
      }
    }, 100);
    return () => clearInterval(tick);
  }, []);

  // ── MOBILE LAYOUT ────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section id="about" style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 60px",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}>
        {/* Glow orbs */}
        <div style={{ position: "absolute", top: "10%", left: "0%", width: 280, height: 280, borderRadius: "50%", background: `radial-gradient(circle, ${T.violet}14 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 4s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "0%", width: 220, height: 220, borderRadius: "50%", background: `radial-gradient(circle, ${T.magenta}10 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 5s ease-in-out infinite 1s" }} />
        {/* Scanline */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", opacity: 0.03 }}>
          <div style={{ position: "absolute", width: "100%", height: 2, background: `linear-gradient(transparent, ${T.cyan}, transparent)`, animation: "scanline 6s linear infinite" }} />
        </div>

        <div style={{ position: "relative", zIndex: 1, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>

          {/* ① NAME */}
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,12vw,64px)", lineHeight: 1.05, marginBottom: 2, color: T.white }}>
            Abdul
          </h1>
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,12vw,64px)", lineHeight: 1.05, marginBottom: 20 }}>
            <GlitchText>Hakeem</GlitchText>
          </h1>

          {/* ② OPEN TO INTERNSHIPS BADGE */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28,
            background: `linear-gradient(135deg, ${T.violet}18, ${T.magenta}10)`,
            border: `1px solid ${T.violet}44`, borderRadius: 99, padding: "7px 18px",
            animation: "border-glow 3s ease-in-out infinite",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.green, boxShadow: `0 0 10px ${T.green}`, display: "inline-block" }} />
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: T.violet, letterSpacing: "0.14em" }}>
              OPEN TO INTERNSHIPS
            </span>
          </div>

          {/* ③ PROFILE PHOTO — bigger, centered */}
          <div style={{ position: "relative", width: 280, height: 280, marginBottom: 28, animation: "float 6s ease-in-out infinite" }}>
            {/* Orbit rings */}
            <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: `1px solid ${T.violet}30`, animation: "spin 15s linear infinite" }} />
            <div style={{ position: "absolute", inset: -36, borderRadius: "50%", border: `1px dashed ${T.magenta}20`, animation: "spin 25s linear infinite reverse" }} />
            {/* Orbiting dots */}
            {[T.violet, T.cyan, T.amber, T.magenta].map((color, i) => (
              <div key={i} style={{
                position: "absolute", top: "50%", left: "50%",
                width: 8, height: 8, borderRadius: "50%",
                background: color, boxShadow: `0 0 10px ${color}`,
                marginLeft: -4, marginTop: -4,
                animation: `orbit ${4 + i * 1.5}s linear infinite`,
                animationDelay: `${i * 0.8}s`,
                transformOrigin: "0 0",
              }} />
            ))}
            {/* Profile circle */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: `linear-gradient(135deg, ${T.violet}22, ${T.magenta}18, ${T.cyan}12)`,
              border: `2px solid ${T.violet}55`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 60px ${T.violet}44, inset 0 0 40px ${T.violet}11`,
            }}>
              <img
                src="/image.jpeg"
                alt="Abdul Hakeem"
                style={{
                  width: 240,
                  height: 240,
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "top",
                  border: `3px solid ${T.violet}88`,
                }}
              />
            </div>
          </div>

          {/* Name plate card */}
          <NeonCard glow={T.violet} style={{ padding: "12px 24px", textAlign: "center", marginBottom: 32, width: "100%", maxWidth: 320 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white }}>Abdul Hakeem A</div>
            <div style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginTop: 3 }}>Sri Eshwar College of Engineering</div>
            <div style={{ fontSize: 10, color: T.violet, fontFamily: "'JetBrains Mono',monospace", marginTop: 2, letterSpacing: "0.08em" }}>B.E EEE · 2024–2028</div>
          </NeonCard>

          {/* ④ TYPED ROLE */}
          <div style={{ fontSize: 16, fontFamily: "'JetBrains Mono',monospace", color: T.cyan, marginBottom: 16, height: 26, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
            <span style={{ color: T.white }}>// </span>
            {typed}
            <span style={{ width: 2, height: "1.1em", background: T.cyan, display: "inline-block", animation: "blink 0.8s step-end infinite" }} />
          </div>

          {/* ⑤ ABOUT / BIO */}
          <p style={{ lineHeight: 1.85, color: "#6b7db3", fontSize: 14, marginBottom: 32, maxWidth: 360, textAlign: "center" }}>
            Aspiring VLSI Engineer and EEE student at Sri Eshwar College of Engineering. Passionate about RTL Design, Verilog HDL, Digital Electronics, FPGA Development and Semiconductor Technology.
          </p>

          {/* ⑥ CTA BUTTONS */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40, justifyContent: "center", width: "100%" }}>
            <a
              href="https://drive.google.com/file/d/1cmnYJTQfNyaIeKk7_wixxoWsoNOHYYwv/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, minWidth: 140, maxWidth: 200,
                padding: "13px 20px", borderRadius: 12,
                background: GRAD.primary, color: "#fff",
                textDecoration: "none", fontSize: 13, fontWeight: 700,
                fontFamily: "'JetBrains Mono',monospace",
                boxShadow: `0 0 28px ${T.violet}55`,
                textAlign: "center", display: "block",
                transition: "all 0.3s",
              }}
            >
              ⬇ Resume
            </a>
            <button
              onClick={() => scrollTo("Contact")}
              style={{
                flex: 1, minWidth: 140, maxWidth: 200,
                padding: "13px 20px", borderRadius: 12, cursor: "pointer",
                background: "transparent",
                border: `1px solid ${T.cyan}55`, color: T.cyan,
                fontSize: 13, fontWeight: 700,
                fontFamily: "'JetBrains Mono',monospace",
                transition: "all 0.3s",
              }}
            >
              Contact Me →
            </button>
          </div>

          {/* ⑦ STATS */}
          <div style={{ display: "flex", gap: 0, width: "100%", maxWidth: 340, justifyContent: "center" }}>
            {HERO_STATS.map(([value, label], i) => (
              <div key={label} style={{
                flex: 1,
                borderRight: i < HERO_STATS.length - 1 ? `1px solid ${T.violet}18` : "none",
                paddingRight: 12, paddingLeft: i > 0 ? 12 : 0,
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 24,
                  background: i % 2 === 0 ? GRAD.primary : GRAD.cyber,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  lineHeight: 1,
                }}>
                  {value}
                </div>
                <div style={{ fontSize: 9, color: T.muted, letterSpacing: "0.08em", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>

        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 5, opacity: 0.4, zIndex: 1 }}>
          <span style={{ fontSize: 8, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.2em", color: T.muted }}>SCROLL</span>
          <div style={{ width: 1, height: 28, background: `linear-gradient(to bottom, ${T.violet}, transparent)` }} />
        </div>
      </section>
    );
  }

  // ── DESKTOP LAYOUT ───────────────────────────────────────────────────────
  return (
    <section id="about" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      padding: "120px 40px 60px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "15%", left: "5%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${T.violet}14 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 4s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${T.magenta}10 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 5s ease-in-out infinite 1s" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", opacity: 0.03 }}>
        <div style={{ position: "absolute", width: "100%", height: 2, background: `linear-gradient(transparent, ${T.cyan}, transparent)`, animation: "scanline 6s linear infinite" }} />
      </div>

      <div style={{
        maxWidth: 1200, width: "100%", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
        gap: 80, alignItems: "center", position: "relative", zIndex: 1,
      }}>

        {/* LEFT: Text */}
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28, background: `linear-gradient(135deg, ${T.violet}18, ${T.magenta}10)`, border: `1px solid ${T.violet}44`, borderRadius: 99, padding: "6px 16px", animation: "border-glow 3s ease-in-out infinite" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.green, boxShadow: `0 0 10px ${T.green}`, display: "inline-block" }} />
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: T.violet, letterSpacing: "0.14em" }}>OPEN TO INTERNSHIPS</span>
          </div>

          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,5.5vw,72px)", lineHeight: 1.05, marginBottom: 4, color: T.white }}>Abdul</h1>
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,5.5vw,72px)", lineHeight: 1.05, marginBottom: 24 }}><GlitchText>Hakeem</GlitchText></h1>

          <div style={{ fontSize: "clamp(16px,2vw,20px)", fontFamily: "'JetBrains Mono',monospace", color: T.cyan, marginBottom: 20, height: 30, display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ color: T.white }}>// </span>{typed}
            <span style={{ width: 2, height: "1.1em", background: T.cyan, display: "inline-block", animation: "blink 0.8s step-end infinite" }} />
          </div>

          <p style={{ maxWidth: 480, lineHeight: 1.8, color: "#6b7db3", fontSize: 14.5, marginBottom: 40 }}>
            Aspiring VLSI Engineer and EEE student at Sri Eshwar College of Engineering. Passionate about RTL Design, Verilog HDL, Digital Electronics, FPGA Development and Semiconductor Technology.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 52 }}>
            <a href="https://drive.google.com/file/d/1cmnYJTQfNyaIeKk7_wixxoWsoNOHYYwv/view?usp=drivesdk" target="_blank" rel="noopener noreferrer"
              style={{ padding: "13px 30px", borderRadius: 12, background: GRAD.primary, color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", boxShadow: `0 0 30px ${T.violet}55`, transition: "all 0.3s", display: "inline-block" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 0 50px ${T.magenta}77`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 0 30px ${T.violet}55`; }}
            >⬇ Download Resume</a>
            <button onClick={() => scrollTo("Contact")}
              style={{ padding: "13px 30px", borderRadius: 12, cursor: "pointer", background: "transparent", border: `1px solid ${T.cyan}44`, color: T.cyan, fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", transition: "all 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${T.cyan}12`; e.currentTarget.style.borderColor = T.cyan; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = `${T.cyan}44`; }}
            >Contact Me →</button>
          </div>

          <div style={{ display: "flex", gap: 0 }}>
            {HERO_STATS.map(([value, label], i) => (
              <div key={label} style={{ flex: 1, borderRight: i < HERO_STATS.length - 1 ? `1px solid ${T.violet}18` : "none", paddingRight: 20, paddingLeft: i > 0 ? 20 : 0 }}>
                <div style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 28, background: i % 2 === 0 ? GRAD.primary : GRAD.cyber, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 10, color: T.muted, letterSpacing: "0.1em", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Photo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, animation: "float 6s ease-in-out infinite" }}>
          <div style={{ position: "relative", width: 340, height: 340 }}>
            <div style={{ position: "absolute", inset: -24, borderRadius: "50%", border: `1px solid ${T.violet}22`, animation: "spin 15s linear infinite" }} />
            <div style={{ position: "absolute", inset: -42, borderRadius: "50%", border: `1px dashed ${T.magenta}18`, animation: "spin 25s linear infinite reverse" }} />
            {[T.violet, T.cyan, T.amber, T.magenta].map((color, i) => (
              <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 12px ${color}`, marginLeft: -5, marginTop: -5, animation: `orbit ${4 + i * 1.5}s linear infinite`, animationDelay: `${i * 0.8}s`, transformOrigin: "0 0" }} />
            ))}
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `linear-gradient(135deg, ${T.violet}22, ${T.magenta}18, ${T.cyan}12)`, border: `2px solid ${T.violet}55`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 70px ${T.violet}44` }}>
              <img src="/image.jpeg" alt="Abdul Hakeem" style={{ width: 300, height: 300, borderRadius: "50%", objectFit: "cover", objectPosition: "top", border: `3px solid ${T.violet}88` }} />
            </div>
            {[
              { label: "Verilog", pos: { top: 10, right: -10 },   color: T.violet },
              { label: "ESP32",   pos: { bottom: 20, left: -24 }, color: T.cyan   },
              { label: "FPGA",    pos: { bottom: 30, right: -18 },color: T.amber  },
            ].map(b => (
              <div key={b.label} style={{ position: "absolute", ...b.pos, padding: "4px 10px", borderRadius: 99, background: `${b.color}18`, border: `1px solid ${b.color}44`, fontSize: 10, fontFamily: "'JetBrains Mono',monospace", color: b.color, boxShadow: `0 0 12px ${b.color}33`, whiteSpace: "nowrap" }}>
                {b.label}
              </div>
            ))}
          </div>

          <NeonCard glow={T.violet} style={{ padding: "14px 26px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white }}>Abdul Hakeem A</div>
            <div style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginTop: 3 }}>Sri Eshwar College of Engineering</div>
            <div style={{ fontSize: 10, color: T.violet, fontFamily: "'JetBrains Mono',monospace", marginTop: 2, letterSpacing: "0.08em" }}>B.E EEE · 2024–2028</div>
          </NeonCard>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.45, zIndex: 1 }}>
        <span style={{ fontSize: 9, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.2em", color: T.muted }}>SCROLL DOWN</span>
        <div style={{ width: 1, height: 32, background: `linear-gradient(to bottom, ${T.violet}, transparent)` }} />
      </div>
    </section>
  );
}
// ── SKILLS SECTION ────────────────────────────────────────────────────────
function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "80px 20px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><SectionTag color={T.cyan}>Technical Arsenal</SectionTag><SectionHeading>Skills & Expertise</SectionHeading></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
          {Object.entries(SKILLS).map(([category, data], ci) => (
            <Reveal key={category} delay={ci * 0.1}>
              <NeonCard glow={data.color} style={{ height: "100%" }}>
                <div style={{ padding: "22px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: `${data.color}18`, border: `1px solid ${data.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{data.icon}</div>
                    <div>
                      <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: T.white, marginBottom: 2 }}>{category}</h3>
                      <div style={{ fontSize: 10, color: data.color, fontFamily: "'JetBrains Mono',monospace" }}>{data.skills.length} SKILLS</div>
                    </div>
                  </div>
                  {data.skills.map((skill, i) => <SkillBar key={skill.name} name={skill.name} level={skill.level} color={data.color} delay={i * 0.07} />)}
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PROJECTS SECTION ──────────────────────────────────────────────────────
function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const FILTERS = ["All", "VLSI", "Embedded"];
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  return (
    <section id="projects" style={{ padding: "80px 20px", background: `linear-gradient(180deg, transparent, ${T.bg2}88, transparent)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.magenta}>What I've Built</SectionTag>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, marginBottom: 0 }}>
            <SectionHeading>Featured Projects</SectionHeading>
            <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
              {FILTERS.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 18px", borderRadius: 99, fontSize: 12, cursor: "pointer", fontFamily: "'JetBrains Mono',monospace", background: filter === f ? GRAD.primary : "transparent", color: filter === f ? "#fff" : T.muted, border: `1px solid ${filter === f ? "transparent" : T.violet + "28"}`, boxShadow: filter === f ? `0 0 20px ${T.violet}44` : "none", transition: "all 0.3s" }}>{f}</button>
              ))}
            </div>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
          {shown.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.12}>
              <NeonCard glow={project.glow} style={{ height: "100%" }}>
                {/* Banner image */}
                <div style={{ height: 180, position: "relative", overflow: "hidden", borderRadius: "20px 20px 0 0" }}>
                  <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 50%, ${T.bg1}cc)` }} />
                  <span style={{ position: "absolute", top: 12, right: 12, fontSize: 10, fontFamily: "'JetBrains Mono',monospace", background: `${project.glow}18`, color: project.glow, border: `1px solid ${project.glow}44`, padding: "3px 12px", borderRadius: 99, letterSpacing: "0.1em" }}>{project.tag}</span>
                </div>
                <div style={{ padding: "20px 22px 24px" }}>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: T.white, marginBottom: 4 }}>{project.title}</h3>
                  <p style={{ fontSize: 11, color: project.glow, fontFamily: "'JetBrains Mono',monospace", marginBottom: 10 }}>{project.subtitle}</p>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "#6b7db3", marginBottom: 16 }}>{project.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                    {project.tech.map(t => <span key={t} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 99, background: `${project.glow}0e`, color: project.glow, border: `1px solid ${project.glow}28`, fontFamily: "'JetBrains Mono',monospace" }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", padding: "9px", borderRadius: 10, fontSize: 12, fontFamily: "'JetBrains Mono',monospace", background: "transparent", border: `1px solid ${T.muted}44`, color: T.muted, textDecoration: "none", transition: "all 0.25s", display: "block" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = T.white + "44"; e.currentTarget.style.color = T.white; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = T.muted + "44"; e.currentTarget.style.color = T.muted; }}
                    >⎔ GitHub</a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", padding: "9px", borderRadius: 10, fontSize: 12, fontFamily: "'JetBrains Mono',monospace", background: project.grad, color: "#fff", textDecoration: "none", boxShadow: `0 0 14px ${project.glow}44`, transition: "all 0.25s", display: "block" }}>↗ Demo</a>
                  </div>
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── LEARNING PLATFORMS SECTION ────────────────────────────────────────────
function LearningPlatformsSection() {
  const platforms = [
    { name: "HDLBits", desc: "Daily Verilog puzzles and small RTL challenges.", highlight: "HDL practice & RTL patterns", link: "https://hdlbits.01xz.net/wiki/Special:VlgStats/F7E0AB4BEE08F167", icon: "🧠", color: T.violet },
    { name: "GitHub", desc: "Projects & Source Code — Verilog RTL Projects", highlight: "Verilog RTL Projects", link: "https://github.com/Hakeemfarvez/Car-Parking-System-Verilog", icon: "💻", color: T.cyan },
    { name: "NPTEL", desc: "Electronics & Engineering Courses — Certified Learner", highlight: "Certified Learner", link: "#", icon: "📚", color: T.amber },
    { name: "Xilinx ISE", desc: "FPGA & RTL Development — FSM & Waveform Simulation", highlight: "FSM & Waveform Simulation", link: "#", icon: "🔧", color: T.green },
  ];
  return (
    <section style={{ padding: "80px 20px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><SectionTag color={T.green}>Continuous Learning</SectionTag><SectionHeading>VLSI Learning Journey</SectionHeading></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 22 }}>
          {platforms.map(p => (
            <Reveal key={p.name} delay={0.1}>
              <NeonCard glow={p.color}>
                <div style={{ padding: "24px 20px" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{p.icon}</div>
                  <div style={{ display: "inline-block", padding: "4px 12px", borderRadius: 99, background: `${p.color}15`, border: `1px solid ${p.color}40`, color: p.color, fontSize: 10, marginBottom: 12, fontFamily: "'JetBrains Mono',monospace" }}>{p.highlight}</div>
                  <h3 style={{ color: T.white, marginBottom: 8, fontFamily: "'Syne',sans-serif", fontSize: 17 }}>{p.name}</h3>
                  <p style={{ color: T.muted, fontSize: 13, marginBottom: 16, lineHeight: 1.7 }}>{p.desc}</p>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ color: p.color, textDecoration: "none", fontSize: 12, fontWeight: 700 }}>Explore →</a>
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── EDUCATION SECTION ─────────────────────────────────────────────────────
function EducationSection() {
  const isMobile = useIsMobile();
  return (
    <section id="education" style={{ padding: "80px 20px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <Reveal><SectionTag color={T.cyan}>Academic Path</SectionTag><SectionHeading>Education</SectionHeading></Reveal>
        <div style={{ position: "relative", paddingLeft: isMobile ? 24 : 40 }}>
          <div style={{ position: "absolute", left: isMobile ? 6 : 12, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${T.violet}, ${T.magenta}, ${T.cyan}44, transparent)`, borderRadius: 2 }} />
          {EDUCATION.map((edu, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <div style={{ position: "relative", marginBottom: 28 }}>
                <div style={{ position: "absolute", left: isMobile ? -20 : -35, top: 20, width: 14, height: 14, borderRadius: "50%", background: edu.current ? `linear-gradient(135deg, ${edu.color}, ${T.magenta})` : T.bg1, border: `2px solid ${edu.color}`, boxShadow: edu.current ? `0 0 16px ${edu.color}77` : "none" }} />
                <NeonCard glow={edu.color}>
                  <div style={{ padding: "18px 20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                          <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white }}>{edu.degree}</h3>
                          {edu.current && <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 99, background: `${edu.color}18`, color: edu.color, border: `1px solid ${edu.color}44`, fontFamily: "'JetBrains Mono',monospace", whiteSpace: "nowrap" }}>CURRENT</span>}
                        </div>
                        <p style={{ fontSize: 13, color: edu.color, marginBottom: 4 }}>{edu.inst}</p>
                        <p style={{ fontSize: 12, color: T.muted }}>{edu.note}</p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginBottom: 4 }}>{edu.year}</div>
                        <div style={{ fontSize: 18, fontFamily: "'Clash Display',sans-serif", fontWeight: 700, background: `linear-gradient(135deg, ${edu.color}, #fff)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{edu.grade}</div>
                      </div>
                    </div>
                  </div>
                </NeonCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CERT MODAL ────────────────────────────────────────────────────────────
function CertModal({ cert, onClose, progress, setProgress }) {
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    // Prevent body scroll when modal open
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, []);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(4,5,13,0.93)", backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, animation: "fadeIn 0.25s ease" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(135deg, rgba(13,16,37,0.98), rgba(8,11,24,0.99))", border: `1px solid ${cert.color}44`, borderRadius: 20, padding: "28px 24px", maxWidth: 520, width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative", boxShadow: `0 0 0 1px ${cert.color}22, 0 32px 80px ${cert.color}22`, animation: "slideUp 0.3s cubic-bezier(0.23,1,0.32,1)" }}>
        {/* Top glow line */}
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: 2, background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`, borderRadius: 99 }} />

        {/* Close */}
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, width: 30, height: 30, borderRadius: "50%", background: `${cert.color}14`, border: `1px solid ${cert.color}33`, color: cert.color, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>

        {/* Icon */}
        <div style={{ width: 60, height: 60, borderRadius: 16, background: `${cert.color}14`, border: `1px solid ${cert.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, marginBottom: 20, boxShadow: `0 0 24px ${cert.color}33` }}>{cert.icon}</div>

        {/* Certificate image */}
        <div style={{ width: "100%", aspectRatio: "16/9", borderRadius: 12, background: `linear-gradient(135deg, ${cert.color}10, ${cert.color}05)`, border: `1px solid ${cert.color}28`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${cert.color}08 1px, transparent 1px), linear-gradient(90deg, ${cert.color}08 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
          {cert.image ? (
            <img src={`/certificates/${cert.image}`} alt={cert.title} style={{ width: "100%", height: "100%", objectFit: "contain", position: "relative", zIndex: 1 }} />
          ) : (
            <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>📜</div>
              <p style={{ fontSize: 11, color: cert.color, fontFamily: "'JetBrains Mono',monospace" }}>CERTIFICATE PREVIEW</p>
            </div>
          )}
        </div>

        {/* Details */}
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: T.white, marginBottom: 8, lineHeight: 1.3 }}>{cert.title}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: cert.color, fontFamily: "'JetBrains Mono',monospace" }}>{cert.issuer}</span>
          <span style={{ color: T.muted }}>·</span>
          <span style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>{cert.date}</span>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ height: 7, borderRadius: 99, background: "rgba(255,255,255,0.04)", overflow: "hidden", marginBottom: 8 }}>
            <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${cert.color}, ${T.violet})`, transition: "width 0.4s" }} />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => setProgress(cert.title, Math.min(100, progress + 10))} style={{ padding: "8px 12px", borderRadius: 9, background: `${cert.color}12`, border: `1px solid ${cert.color}22`, color: cert.color, cursor: "pointer", fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}>+10%</button>
            <button onClick={() => setProgress(cert.title, 100)} style={{ padding: "8px 12px", borderRadius: 9, background: `linear-gradient(135deg, ${cert.color}cc, ${cert.color})`, border: "none", color: "#fff", cursor: "pointer", fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}>✓ Complete</button>
            <div style={{ marginLeft: "auto", fontSize: 12, color: "#8892b0", alignSelf: "center" }}>{progress}%</div>
          </div>
        </div>

        <div style={{ height: 1, background: `linear-gradient(90deg, ${cert.color}22, transparent)`, marginBottom: 18 }} />

        {/* Actions */}
        <div style={{ display: "flex", gap: 10 }}>
          <a href={cert.image ? `/certificates/${cert.image}` : (cert.link || "#")} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: "center", padding: "11px", borderRadius: 11, background: `linear-gradient(135deg, ${cert.color}cc, ${cert.color})`, color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace", boxShadow: `0 0 18px ${cert.color}44`, display: "block" }}>↗ View Certificate</a>
          <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: 11, background: "transparent", border: `1px solid ${cert.color}28`, color: T.muted, fontSize: 13, fontFamily: "'JetBrains Mono',monospace", cursor: "pointer" }}>✕ Close</button>
        </div>
      </div>
    </div>
  );
}

// ── CERTIFICATIONS SECTION ────────────────────────────────────────────────
function CertificationsSection() {
  const [selected, setSelected] = useState(null);
  const [progressMap, setProgressMap] = useState({});

  const setProgress = (title, pct) => setProgressMap(m => ({ ...m, [title]: Math.max(0, Math.min(100, Math.round(pct))) }));

  return (
    <>
      <section id="certifications" style={{ padding: "80px 20px", background: `linear-gradient(180deg, transparent, ${T.bg2}66, transparent)` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <SectionTag color={T.amber}>Verified Skills</SectionTag>
            <SectionHeading>Certifications</SectionHeading>
            <p style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginTop: -32, marginBottom: 36, letterSpacing: "0.08em" }}>CLICK ANY CARD TO VIEW CERTIFICATE</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.08}>
                <div onClick={() => setSelected(cert)} style={{ cursor: "pointer" }}>
                  <NeonCard glow={cert.color}>
                    <div style={{ padding: "22px 18px" }}>
                      <div style={{ width: 48, height: 48, borderRadius: 14, background: `${cert.color}14`, border: `1px solid ${cert.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16, boxShadow: `0 0 16px ${cert.color}22` }}>{cert.icon}</div>
                      <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: T.white, marginBottom: 6, lineHeight: 1.4 }}>{cert.title}</h3>
                      <p style={{ fontSize: 11, color: cert.color, marginBottom: 12, fontFamily: "'JetBrains Mono',monospace" }}>{cert.issuer}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 99, background: `${cert.color}0e`, border: `1px solid ${cert.color}28` }}>
                          <span style={{ fontSize: 7, color: cert.color }}>◆</span>
                          <span style={{ fontSize: 10, color: cert.color, fontFamily: "'JetBrains Mono',monospace" }}>{cert.date}</span>
                        </div>
                        <span style={{ fontSize: 10, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>VIEW →</span>
                      </div>
                      {/* Progress bar */}
                      <div style={{ marginTop: 12 }}>
                        <div style={{ height: 5, borderRadius: 99, background: "rgba(255,255,255,0.04)", overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${progressMap[cert.title] || 0}%`, background: `linear-gradient(90deg, ${cert.color}, ${T.violet})`, transition: "width 0.5s" }} />
                        </div>
                        <div style={{ fontSize: 9, color: T.muted, marginTop: 4, textAlign: "right", fontFamily: "'JetBrains Mono',monospace" }}>{progressMap[cert.title] || 0}%</div>
                      </div>
                    </div>
                  </NeonCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} progress={progressMap[selected.title] || 0} setProgress={setProgress} />}
    </>
  );
}

// ── ACHIEVEMENTS SECTION ──────────────────────────────────────────────────
function AchievementsSection() {
  return (
    <section style={{ padding: "80px 20px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal><SectionTag color={T.green}>Recognition</SectionTag><SectionHeading>Achievements</SectionHeading></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <NeonCard glow={item.color}>
                <div style={{ padding: "22px 18px" }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, color: T.white, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>{item.desc}</p>
                  <div style={{ marginTop: 14, height: 2, borderRadius: 2, background: `linear-gradient(90deg, ${item.color}, transparent)` }} />
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT FORM ──────────────────────────────────────────────────────────
function ContactForm() {
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [subject, setSubject] = useState(""), [text, setText] = useState(""), [sent, setSent] = useState(false);
  const isMobile = useIsMobile();
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent(true); setName(""); setEmail(""); setSubject(""); setText("");
    setTimeout(() => setSent(false), 2000);
  };
  const inputStyle = { width: "100%", padding: "12px 14px", borderRadius: 10, border: `1px solid ${T.violet}22`, background: "rgba(255,255,255,0.02)", color: T.white, outline: "none", fontFamily: "'JetBrains Mono',monospace", fontSize: 13 };
  return (
    <form onSubmit={submit}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={inputStyle} />
      </div>
      <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" style={{ ...inputStyle, marginBottom: 12 }} />
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Your message..." style={{ ...inputStyle, minHeight: 140, resize: "vertical", marginBottom: 14 }} />
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <button type="submit" style={{ flex: 1, minWidth: 140, padding: "13px", borderRadius: 12, background: `linear-gradient(90deg, ${T.cyan}, ${T.violet})`, border: "none", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'JetBrains Mono',monospace" }}>Send Message ✈️</button>
        {sent && <span style={{ color: T.green, fontSize: 13, fontFamily: "'JetBrains Mono',monospace" }}>Sent ✓</span>}
      </div>
    </form>
  );
}

// ── CONTACT SECTION ───────────────────────────────────────────────────────
function ContactSection() {
  return (
    <section id="contact" style={{ padding: "80px 20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: `radial-gradient(ellipse, ${T.violet}0d 0%, transparent 70%)`, pointerEvents: "none" }} />
      <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <Reveal>
          <SectionTag color={T.magenta}>Get In Touch</SectionTag>
          <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(28px,5vw,48px)", color: T.white, marginBottom: 12, lineHeight: 1.1 }}>
            Let's Build<br /><GlitchText>Something Great</GlitchText>
          </h2>
          <p style={{ color: "#6b7db3", fontSize: 14, lineHeight: 1.8, marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
            Actively seeking internship opportunities in VLSI Design Verification and Embedded Systems. Open to collaborations and semiconductor conversations.
          </p>
        </Reveal>

        {/* Contact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, marginBottom: 40 }}>
          {CONTACTS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", display: "block" }}>
                <NeonCard glow={item.color}>
                  <div style={{ padding: "18px 12px", textAlign: "center" }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
                    <div style={{ fontSize: 10, color: item.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em", marginBottom: 4 }}>{item.label.toUpperCase()}</div>
                    <div style={{ fontSize: 10, color: T.muted, wordBreak: "break-all", fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.5 }}>{item.value}</div>
                  </div>
                </NeonCard>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Contact form */}
        <Reveal>
          <NeonCard glow={T.magenta} style={{ textAlign: "left", marginBottom: 28 }}>
            <div style={{ padding: "24px 22px" }}>
              <h3 style={{ color: T.white, marginBottom: 18, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16 }}>Send a Message</h3>
              <ContactForm />
            </div>
          </NeonCard>
        </Reveal>

        {/* Location */}
        <Reveal>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 99, background: `${T.violet}10`, border: `1px solid ${T.violet}28` }}>
            <span>📍</span>
            <span style={{ fontSize: 12, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>Tamil Nadu, India · Open to Remote & Bangalore Roles</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────
function Footer({ scrollTo }) {
  const isMobile = useIsMobile();
  return (
    <footer style={{ borderTop: `1px solid ${T.violet}14`, padding: "24px 20px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: 1, background: GRAD.full, opacity: 0.4 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: GRAD.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif" }}>AH</div>
          <span style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>© 2026 Abdul Hakeem A · Crafted with ⚡</span>
        </div>
        <div style={{ display: "flex", gap: isMobile ? 12 : 20, flexWrap: "wrap", justifyContent: "center" }}>
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => scrollTo(link)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: T.muted, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = T.violet}
              onMouseLeave={e => e.target.style.color = T.muted}
            >{link}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── CUSTOM CURSOR (desktop only) ──────────────────────────────────────────
function Cursor() {
  const isMobile = useIsMobile();
  const leadRef = useRef(null), outerRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const raf = useRef(null);

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e) => { pos.current.x = e.clientX; pos.current.y = e.clientY; };
    window.addEventListener("mousemove", onMove);
    const loop = () => {
      if (leadRef.current) leadRef.current.style.transform = `translate3d(${pos.current.x - 6}px, ${pos.current.y - 6}px, 0)`;
      if (outerRef.current) outerRef.current.style.transform = `translate3d(${pos.current.x - 18}px, ${pos.current.y - 18}px, 0)`;
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf.current); };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div ref={outerRef} style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.7)", pointerEvents: "none", zIndex: 10001, transform: "translate3d(-100px,-100px,0)", transition: "transform 0.1s linear" }} />
      <div ref={leadRef} style={{ position: "fixed", top: 0, left: 0, width: 12, height: 12, borderRadius: "50%", background: "rgba(255,255,255,0.9)", pointerEvents: "none", zIndex: 10000, transform: "translate3d(-100px,-100px,0)", transition: "transform 0.06s linear" }} />
    </>
  );
}

// ── ROOT APP ──────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const scrollY = useScrollY();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  if (!loaded) return <LoadingScreen />;

  return (
    <div style={{ background: T.bg0, color: T.white, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      <GlobalStyles />
      <Cursor />
      <ParticleCanvas />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar scrollY={scrollY} scrollTo={scrollTo} />
        <HeroSection scrollTo={scrollTo} />
        <TickerTape />
        <SkillsSection />
        <ProjectsSection />
        <LearningPlatformsSection />
        <EducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ContactSection />
        <Footer scrollTo={scrollTo} />
      </div>
      {scrollY > 400 && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ position: "fixed", bottom: 24, right: 20, zIndex: 300, width: 44, height: 44, borderRadius: "50%", background: GRAD.primary, border: "none", cursor: "pointer", color: "#fff", fontSize: 16, boxShadow: `0 0 20px ${T.violet}66`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
          onMouseLeave={e => e.currentTarget.style.transform = ""}
        >↑</button>
      )}
    </div>
  );
}
