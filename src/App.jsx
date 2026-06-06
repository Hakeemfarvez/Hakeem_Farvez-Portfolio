import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════════════
//  THEME — Edit these to retheme the entire portfolio instantly
// ═══════════════════════════════════════════════════════════════════════════
const T = {
  bg0:     "#04050d",   // deepest background
  bg1:     "#080b18",   // card background
  bg2:     "#0d1025",   // section alternator
  violet:  "#7c3aed",   // primary accent
  magenta: "#d946ef",   // secondary accent
  cyan:    "#06b6d4",   // tertiary accent
  amber:   "#f59e0b",   // warm accent
  green:   "#10b981",   // success accent
  rose:    "#f43f5e",   // danger accent
  white:   "#f0f4ff",   // text color
  muted:   "#4a5270",   // muted text
  border:  "rgba(124,58,237,0.18)", // default border
};

// Gradient shortcuts — use these anywhere
const GRAD = {
  primary: `linear-gradient(135deg, ${T.violet}, ${T.magenta})`,
  cyber:   `linear-gradient(135deg, ${T.cyan}, ${T.violet})`,
  amber:   `linear-gradient(135deg, ${T.amber}, ${T.rose})`,
  green:   `linear-gradient(135deg, ${T.green}, ${T.cyan})`,
  full:    `linear-gradient(135deg, ${T.violet}, ${T.magenta}, ${T.cyan})`,
  text:    `linear-gradient(90deg, ${T.violet}, ${T.magenta}, ${T.cyan})`,
};

// ═══════════════════════════════════════════════════════════════════════════
//  DATA — Edit all your personal info here
// ═══════════════════════════════════════════════════════════════════════════

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Certifications", "Contact"];

// Typing animation words in the hero
const TYPED_WORDS = ["RTL Design", "Verilog HDL", "FPGA Dev", "VLSI Design", "Digital Logic"];

// Hero stats row
const HERO_STATS = [
  ["7.30", "CGPA"],
  ["3+",   "Projects"],
  ["6",    "Certs"],
  ["3rd",  "Year"],
];

// Skills — add/remove categories and skills freely
const SKILLS = {
  "Core Electronics": {
    color: T.cyan,
    icon: "⚡",
    skills: [
      { name: "Digital Electronics",   level: 88 },
      { name: "Circuit Analysis",       level: 82 },
      { name: "Electronic Devices",     level: 78 },
      { name: "Analog Electronics",     level: 72 },
      { name: "Power Systems",          level: 68 },
    ],
  },
  "VLSI & HDL": {
    color: T.violet,
    icon: "🔲",
    skills: [
      { name: "Verilog HDL",            level: 85 },
      { name: "RTL Design",             level: 78 },
      { name: "FSM Design",             level: 82 },
      { name: "Digital Logic Design",   level: 88 },
      { name: "Testbench Development",  level: 70 },
    ],
  },
  "Tools & EDA": {
    color: T.magenta,
    icon: "🛠",
    skills: [
      { name: "Xilinx ISE / Vivado",    level: 75 },
      { name: "ModelSim",               level: 72 },
      { name: "MATLAB / Simulink",      level: 68 },
      { name: "Git & GitHub",           level: 80 },
      { name: "EDA Playground",         level: 70 },
    ],
  },
  "Programming": {
    color: T.amber,
    icon: "💻",
    skills: [
      { name: "C / Embedded C",         level: 85 },
      { name: "Python",                 level: 65 },
      { name: "SystemVerilog",          level: 60 },
      { name: "MATLAB Scripting",       level: 62 },
    ],
  },
};

// Projects — add more by copying a block
const PROJECTS = [
  {
    tag:      "VLSI",
    image:    "/Projects/carparking.jpg.jpeg",
    title:    "Smart Car Parking System",
    subtitle: "Verilog HDL · FSM · Xilinx ISE",
    desc:     "FSM-based parking controller with password authentication, entry/exit sensor logic, LED indicators, and 7-segment display. Fully simulated and verified in Xilinx ISE.",
    tech:     ["Verilog HDL", "FSM", "RTL Design", "Xilinx ISE"],
    grad:     GRAD.cyber,
    glow:     T.violet,
    github:   "https://github.com/Hakeemfarvez/Car-Parking-System-Verilog",   // replace with your GitHub link
    demo:     "https://github.com/Hakeemfarvez",   // replace with your live demo link
  },
  {
    tag:      "Embedded",
    image:    "/Projects/solarman.jpg.jpeg",
    title:    "IoT Solar Monitoring System",
    subtitle: "ESP32 · ACS712 · DHT11 · Cloud",
    desc:     "Real-time solar panel monitoring using ESP32-WROOM-32 with ACS712 current sensor, voltage divider, DHT11 temperature sensor, relay control, and cloud dashboard.",
    tech:     ["ESP32", "Arduino", "ACS712", "IoT", "C++"],
    grad:     GRAD.amber,
    glow:     T.amber,
    github:   "https://github.com/Hakeemfarvez",
    demo:     "https://github.com/Hakeemfarvez",
  },
  {
    tag:      "VLSI",
    image:    "/Projects/digital.jpeg",
    title:    "Digital Logic Mini-Projects",
    subtitle: "Verilog · EDA Playground · ModelSim",
    desc:     "Collection of RTL designs: Traffic Light Controller, ALU, Binary Counters, Shift Registers, Sequence Detectors. All simulated with waveform verification.",
    tech:     ["Verilog", "RTL", "ModelSim", "EDA Playground"],
    grad:     GRAD.primary,
    glow:     T.magenta,
    github:   "https://github.com/Hakeemfarvez",
    demo:     "https://github.com/Hakeemfarvez",
  },
];

// Education timeline
const EDUCATION = [
  {
    degree:  "B.E. Electrical & Electronics Engineering",
    inst:    "Sri Eshwar College of Engineering, Coimbatore",
    year:    "2024–2028",
    grade:   "CGPA: 7.30",
    note:    "Specializing in VLSI & Digital Design",
    current: true,
    color:   T.violet,
  },
  {
    degree:  "Higher Secondary Certificate (HSC)",
    inst:    "Pallapatti Higher Secondary School",
    year:    "2022–2024",
    grade:   "88.1%",
    note:    "Physics, Chemistry, Mathematics ",
    current: false,
    color:   T.cyan,
  },
  {
    degree:  "Secondary School (SSLC)",
    inst:    "Pallapatti Higher Secondary School",
    year:    "2021–2022",
    grade:   "83.2%",
    note:    "Distinction",
    current: false,
    color:   T.magenta,
  },
];

// Certifications
const CERTIFICATIONS = [
  { icon: "⚡", title: "Fundamentals of Electrical Engineering", issuer: "NPTEL · IIT",        date: "Nov 2025", color: T.amber,   image: "Nptel1.jpg.jpeg" },
  { icon: "💻", title: "C Programming",                          issuer: "Sololearn",           date: "Nov 2024", color: T.cyan,    image: "sololearn.jpg.jpeg" },
  { icon: "📊", title: "MATLAB Onramp & Simulink Onramp",               issuer: "MathWorks",           date: "Mar 2026", color: T.green,   image: "simulimk.jpg.jpeg" },
  { icon: "🧠", title: "Design Thinking - A Primer",                        issuer: "NPTEL · IIT Madras",  date: "2025",     color: T.magenta, image: "nptel2.jpg.jpeg"},
  {
    icon: "🔬",
    title: "VLSI Design & Semiconductor Industry Workshop",
    issuer: "ChipXpert Technologies Pvt. Ltd.",
    date: "May 2026",
    color: T.violet,
    image: "workshop.jpg.jpeg"
  },
  { icon: "📩", title: "MernStack Internship" , issuer: "Better Tomorow" ,          date: "Dec 2025" , color: T .amber,   image: "Mernstack.jpg.jpeg"}
];


// Achievements
const ACHIEVEMENTS = [
  { icon: "🏆", title: "Active VLSI Learner",      desc: "Consistent HDL practice via HDLBits, Chipverify & EDA Playground",                    color: T.amber   },
  { icon: "🔧", title: "Hardware Project Builder",  desc: "ESP32 solar monitor, FSM parking system, embedded automation projects",               color: T.cyan    },
  { icon: "🎓", title: "Academic Excellence",       desc: "CGPA 7.30, targeting VLSI core placements in Bangalore's semiconductor industry",     color: T.violet  },
  { icon: "📜", title: "6 Certifications",          desc: "NPTEL, MathWorks, Sololearn, Mernstack, Vlsi workshop — continuously upskilling across domains",                color: T.green   },
];

// Contact info
const CONTACTS = [
  { icon: "✉️", label: "Email",    value: "abdulhakeem47405@gmai.com", href: "mailto:abdulhakeem47405@gmail.com", color: T.magenta },
  { icon: "📱", label: "Phone",    value: "+91 8220709240",                   href: "tel:+918220709240",                      color: T.cyan    },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/abdulhakeem",      href: "https://www.linkedin.com/in/abdul-hakeem-a-97b793333/",                                      color: T.violet  },
  { icon: "🐙", label: "GitHub",   value: "github.com/abdulhakeem",           href: "https://github.com/Hakeemfarvez",                                      color: T.amber   },
];

// Ticker tape keywords
const TICKER_ITEMS = [
  "Verilog HDL","RTL Design","FSM Design","FPGA Development",
  "Digital Electronics","Embedded Systems","VLSI Design",
  "Semiconductor Technology","ModelSim","Xilinx ISE","SystemVerilog","EDA Playground",
];

// ═══════════════════════════════════════════════════════════════════════════
//  HOOKS
// ═══════════════════════════════════════════════════════════════════════════

/** Fires once when element enters viewport */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

/** Tracks window scroll position */
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const handler = () => setY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return y;
}

// ═══════════════════════════════════════════════════════════════════════════
//  PARTICLE CANVAS — animated network of glowing dots
// ═══════════════════════════════════════════════════════════════════════════
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = [T.violet, T.magenta, T.cyan, T.amber, T.green];
    const N = 90;
    const pts = Array.from({ length: N }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      r:     Math.random() * 1.8 + 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Connection lines between nearby particles
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${(1 - dist / 130) * 0.18})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Particles
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, opacity: 0.7, pointerEvents: "none" }}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  GLITCH TEXT — chromatic gradient blur effect
// ═══════════════════════════════════════════════════════════════════════════
function GlitchText({ children, style }) {
  return (
    <span style={{ position: "relative", display: "inline-block", ...style }}>
      {/* Blurred glow layer behind */}
      <span style={{
        position: "absolute", inset: 0,
        background: GRAD.text,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        filter: "blur(8px)",
        opacity: 0.5,
        animation: "glitch-blur 3s ease-in-out infinite",
      }}>
        {children}
      </span>
      {/* Sharp text on top */}
      <span style={{
        background: GRAD.text,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        position: "relative",
      }}>
        {children}
      </span>
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  NEON CARD — glowing border card with hover shimmer
// ═══════════════════════════════════════════════════════════════════════════
function NeonCard({ children, glow = T.violet, style = {}, hover = true }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "linear-gradient(135deg, rgba(13,16,37,0.95), rgba(8,11,24,0.98))",
        border: `1px solid ${hov ? glow + "88" : glow + "28"}`,
        borderRadius: 20,
        backdropFilter: "blur(20px)",
        position: "relative",
        overflow: "hidden",
        transform:  hov ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow:  hov
          ? `0 0 0 1px ${glow}33, 0 20px 60px ${glow}22, inset 0 1px 0 ${glow}22`
          : `0 0 0 1px ${glow}11, inset 0 1px 0 ${glow}11`,
        transition: "all 0.35s cubic-bezier(0.23,1,0.32,1)",
        ...style,
      }}
    >
      {/* Shimmer sweep on hover */}
      {hov && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: `linear-gradient(105deg, transparent 40%, ${glow}0a 50%, transparent 60%)`,
          animation: "shimmer 1s ease-in-out",
          pointerEvents: "none",
        }} />
      )}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  SKILL BAR — animated fill with glowing endpoint dot
// ═══════════════════════════════════════════════════════════════════════════
function SkillBar({ name, level, color, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12.5, fontFamily: "'JetBrains Mono',monospace", color: "#8892b0", letterSpacing: "0.04em" }}>
          {name}
        </span>
        <span style={{ fontSize: 12, color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>
          {level}%
        </span>
      </div>

      {/* Track */}
      <div style={{ height: 6, borderRadius: 99, background: "rgba(255,255,255,0.04)", overflow: "visible", position: "relative" }}>
        {/* Glowing fill bar */}
        <div style={{
          position: "absolute", top: -2, left: 0,
          height: 10, borderRadius: 99,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          width: inView ? `${level}%` : "0%",
          transition: `width 1.1s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
          boxShadow: `0 0 12px ${color}99, 0 0 4px ${color}`,
        }} />
        {/* Glowing dot at tip */}
        {inView && (
          <div style={{
            position: "absolute", top: "50%", left: `${level}%`,
            width: 10, height: 10, borderRadius: "50%",
            background: color,
            boxShadow: `0 0 10px ${color}, 0 0 20px ${color}88`,
            transform: "translate(-50%,-50%)",
            transition: `left 1.1s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
          }} />
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  REVEAL — scroll-triggered fade+slide animation wrapper
// ═══════════════════════════════════════════════════════════════════════════
function Reveal({ children, style, delay = 0 }) {
  const [ref, inView] = useInView(0.08);
  return (
    <div
      ref={ref}
      style={{
        opacity:   inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  SECTION LABEL + HEADING
// ═══════════════════════════════════════════════════════════════════════════
function SectionTag({ children, color = T.violet }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{ width: 36, height: 2, background: `linear-gradient(90deg, ${color}, transparent)`, borderRadius: 2 }} />
      <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.22em", color, textTransform: "uppercase" }}>
        {children}
      </span>
      <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${color}22, transparent)` }} />
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Clash Display',sans-serif",
      fontWeight: 700,
      fontSize: "clamp(28px,4.5vw,46px)",
      color: T.white,
      lineHeight: 1.1,
      margin: "0 0 48px",
    }}>
      {children}
    </h2>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  GLOBAL STYLES + FONT IMPORTS
// ═══════════════════════════════════════════════════════════════════════════
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Syne:wght@600;700;800&display=swap');
      @import url('https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html  { scroll-behavior: smooth; }
      body  { font-family: 'JetBrains Mono', monospace; background: ${T.bg0}; }
      ::selection { background: ${T.violet}55; color: #fff; }
      ::-webkit-scrollbar       { width: 3px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: linear-gradient(${T.violet}, ${T.magenta}); border-radius: 99px; }

      @keyframes spin        { to { transform: rotate(360deg); } }
      @keyframes pulse       { 0%,100%{opacity:1} 50%{opacity:0.5} }
      @keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      @keyframes shimmer     { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
      @keyframes glitch-blur { 0%,100%{opacity:0.4;filter:blur(8px)} 50%{opacity:0.7;filter:blur(12px)} }
      @keyframes border-glow { 0%,100%{box-shadow:0 0 10px ${T.violet}44} 50%{box-shadow:0 0 30px ${T.magenta}66,0 0 60px ${T.violet}33} }
      @keyframes ticker      { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes orbit       { to{transform:rotate(360deg) translateX(80px) rotate(-360deg)} }
      @keyframes scanline    { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
      @keyframes blink       { 0%,100%{opacity:1} 50%{opacity:0} }
    `}</style>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  LOADING SCREEN
// ═══════════════════════════════════════════════════════════════════════════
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
    <div style={{
      minHeight: "100vh", background: T.bg0,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'JetBrains Mono',monospace", gap: 32,
    }}>
      <GlobalStyles />

      {/* Spinning hexagon rings */}
      <div style={{ position: "relative", width: 100, height: 100 }}>
        <svg viewBox="0 0 100 100" style={{ width: 100, height: 100, animation: "spin 3s linear infinite", position: "absolute" }}>
          <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
            fill="none" stroke={T.violet} strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
        <svg viewBox="0 0 100 100" style={{ width: 100, height: 100, animation: "spin 2s linear infinite reverse", position: "absolute" }}>
          <polygon points="50,15 85,32.5 85,67.5 50,85 15,67.5 15,32.5"
            fill="none" stroke={T.magenta} strokeWidth="1" strokeDasharray="2 4" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 28, animation: "pulse 1s ease-in-out infinite" }}>⚡</span>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <div style={{ width: "100%", height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
          <div style={{
            height: "100%", width: `${pct}%`,
            background: GRAD.full,
            transition: "width 0.1s", borderRadius: 99,
            boxShadow: `0 0 10px ${T.magenta}`,
          }} />
        </div>
        <span style={{ fontSize: 11, color: T.muted, letterSpacing: "0.2em" }}>LOADING — {pct}%</span>
      </div>

      <p style={{ fontSize: 13, color: T.violet, letterSpacing: "0.3em", animation: "pulse 2s ease-in-out infinite" }}>
        VLSI PORTFOLIO
      </p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  NAVBAR
// ═══════════════════════════════════════════════════════════════════════════
function Navbar({ scrollY, scrollTo }) {
  const [hov, setHov] = useState(null);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      backdropFilter: "blur(8px)",
      background: scrollY > 50 ? "linear-gradient(90deg, rgba(30,28,48,0.96), rgba(20,22,56,0.90))" : "transparent",
      borderBottom: scrollY > 50 ? `1px solid ${T.violet}33` : "none",
      transition: "all 0.4s",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 28px",
        height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo — change "AH" to your initials */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: GRAD.primary,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, color: "#fff",
            fontFamily: "'Syne',sans-serif",
            boxShadow: `0 0 20px ${T.violet}55`,
          }}>
            AH
          </div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#fff" }}>
            Abdul
            <span style={{ background: GRAD.text, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {" "}Hakeem
            </span>
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              onMouseEnter={() => setHov(link)}
              onMouseLeave={() => setHov(null)}
              style={{
                background: hov === link ? `${T.violet}18` : "transparent",
                border: `1px solid ${hov === link ? T.violet + "55" : "transparent"}`,
                borderRadius: 8, cursor: "pointer",
                padding: "8px 16px",
                fontSize: 14, fontFamily: "'JetBrains Mono',monospace",
                letterSpacing: "0.08em",
                color: hov === link ? "#fff" : "#e6eefc",
                transition: "all 0.25s",
              }}
            >
              {link}
            </button>
          ))}

          {/* Hire Me CTA */}
          <button
            onClick={() => scrollTo("Contact")}
            style={{
              marginLeft: 8, padding: "7px 18px", borderRadius: 99,
              background: GRAD.primary, border: "none",
              fontSize: 12, fontWeight: 700, color: "#fff", cursor: "pointer",
              fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.06em",
              boxShadow: `0 0 20px ${T.violet}44`,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = `0 0 30px ${T.magenta}66`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 0 20px ${T.violet}44`; }}
          >
            Hire Me ⚡
          </button>
        </div>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  TICKER TAPE — scrolling keyword belt
// ═══════════════════════════════════════════════════════════════════════════
function TickerTape() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]; // duplicate for seamless loop
  return (
    <div style={{
      overflow: "hidden", padding: "12px 0",
      borderTop: `1px solid ${T.violet}18`,
      borderBottom: `1px solid ${T.violet}18`,
      background: `${T.violet}08`, position: "relative", zIndex: 1,
    }}>
      <div style={{ display: "flex", gap: 40, whiteSpace: "nowrap", animation: "ticker 20s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontSize: 12, fontFamily: "'JetBrains Mono',monospace",
            color: T.muted, letterSpacing: "0.12em",
            flexShrink: 0, display: "flex", alignItems: "center", gap: 16,
          }}>
            <span style={{ color: T.violet, fontSize: 8 }}>◆</span>
            {item.toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  HERO SECTION
// ═══════════════════════════════════════════════════════════════════════════
function HeroSection({ scrollTo }) {
  // Typing animation state
  const [typed, setTyped] = useState("");
  const wordIndex  = useRef(0);
  const charIndex  = useRef(0);
  const isDeleting = useRef(false);

  useEffect(() => {
    const tick = setInterval(() => {
      const word = TYPED_WORDS[wordIndex.current];
      if (!isDeleting.current) {
        charIndex.current++;
        setTyped(word.slice(0, charIndex.current));
        if (charIndex.current === word.length) isDeleting.current = true;
      } else {
        charIndex.current--;
        setTyped(word.slice(0, charIndex.current));
        if (charIndex.current === 0) {
          isDeleting.current = false;
          wordIndex.current = (wordIndex.current + 1) % TYPED_WORDS.length;
        }
      }
    }, 100);
    return () => clearInterval(tick);
  }, []);

  return (
    <section id="about" style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "120px 60px 40px",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background radial glows */}
      <div style={{ position: "absolute", top: "15%", left: "8%",  width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${T.violet}14 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 4s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${T.magenta}10 0%, transparent 70%)`, pointerEvents: "none", animation: "pulse 5s ease-in-out infinite 1s" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, ${T.cyan}06 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* CRT scanline sweep */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", opacity: 0.03 }}>
        <div style={{ position: "absolute", width: "100%", height: 2, background: `linear-gradient(transparent, ${T.cyan}, transparent)`, animation: "scanline 6s linear infinite" }} />
      </div>

      {/* Two-column layout */}
      <div style={{
        maxWidth: 1400, width: "100%",
        display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
        gap: 80, alignItems: "center", position: "relative", zIndex: 1,
      }}>

        {/* ── LEFT: Text content ───────────────────────────────────── */}
        <div>
          {/* Status badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 28,
            background: `linear-gradient(135deg, ${T.violet}18, ${T.magenta}10)`,
            border: `1px solid ${T.violet}44`, borderRadius: 99, padding: "6px 16px",
            animation: "border-glow 3s ease-in-out infinite",
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.green, boxShadow: `0 0 10px ${T.green}`, display: "inline-block" }} />
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono',monospace", color: T.violet, letterSpacing: "0.14em" }}>
            OPEN TO INTERNSHIPS
            </span>
          </div>

          {/* Name — change "Abdul" and "Hakeem" to your name */}
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,5.5vw,72px)", lineHeight: 1.05, marginBottom: 4, color: T.white }}>
            Abdul
          </h1>
          <h1 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(42px,5.5vw,72px)", lineHeight: 1.05, marginBottom: 24 }}>
            <GlitchText>Hakeem</GlitchText>
          </h1>

          {/* Typed role */}
          <div style={{ fontSize: "clamp(16px,2vw,20px)", fontFamily: "'JetBrains Mono',monospace", color: T.cyan, marginBottom: 20, height: 30, display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ color: T.white }}>// </span>
            {typed}
            <span style={{ width: 2, height: "1.1em", background: T.cyan, display: "inline-block", animation: "blink 0.8s step-end infinite", boxShadow: `0 0 8px ${T.cyan}` }} />
          </div>

          {/* Bio — edit freely */}
          <p style={{ maxWidth: 480, lineHeight: 1.8, color: "#6b7db3", fontSize: 14.5, marginBottom: 40 }}>
           Aspiring VLSI Engineer and Electrical & Electronics Engineering student at Sri Eshwar College of Engineering. Passionate about RTL Design, Verilog HDL, Digital Electronics, FPGA Development and Semiconductor Technology. Actively building projects and preparing for VLSI core internships and placements.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 52 }}>
            {/* Replace href="#" with your actual resume PDF URL */}
            <a href="https://drive.google.com/file/d/1cmnYJTQfNyaIeKk7_wixxoWsoNOHYYwv/view?usp=drivesdk" style={{
              padding: "13px 30px", borderRadius: 12,
              background: GRAD.primary, color: "#fff",
              textDecoration: "none", fontSize: 13, fontWeight: 700,
              fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.06em",
              boxShadow: `0 0 30px ${T.violet}55`,
              transition: "all 0.3s", display: "inline-block",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 0 50px ${T.magenta}77`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 0 30px ${T.violet}55`; }}
            >
              ⬇ Download Resume
            </a>
            <button onClick={() => scrollTo("Contact")} style={{
              padding: "13px 30px", borderRadius: 12, cursor: "pointer",
              background: "transparent",
              border: `1px solid ${T.cyan}44`, color: T.cyan,
              fontSize: 13, fontWeight: 700,
              fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.06em",
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = `${T.cyan}12`; e.currentTarget.style.borderColor = T.cyan; e.currentTarget.style.boxShadow = `0 0 20px ${T.cyan}33`; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = `${T.cyan}44`; e.currentTarget.style.boxShadow = ""; }}
            >
              Contact Me →
            </button>
          </div>
          

          {/* Stats row — edit HERO_STATS at top of file */}
          <div style={{ display: "flex", gap: 0 }}>
            {HERO_STATS.map(([value, label], i) => (
              <div key={label} style={{
                flex: 1,
                borderRight: i < HERO_STATS.length - 1 ? `1px solid ${T.violet}18` : "none",
                paddingRight: 20, paddingLeft: i > 0 ? 20 : 0,
              }}>
                <div style={{
                  fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: 28,
                  background: i % 2 === 0 ? GRAD.primary : GRAD.cyber,
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  lineHeight: 1,
                }}>
                  {value}
                </div>
                <div style={{ fontSize: 10, color: T.muted, letterSpacing: "0.1em", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Profile visual ─────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, animation: "float 6s ease-in-out infinite" }}>
          <div style={{ position: "relative", width: 380, height: 380 }}>
            {/* Orbit rings */}
            <div style={{ position: "absolute", inset: -30, borderRadius: "50%", border: `1px solid ${T.violet}22`, animation: "spin 15s linear infinite" }} />
            <div style={{ position: "absolute", inset: -55, borderRadius: "50%", border: `1px dashed ${T.magenta}18`, animation: "spin 25s linear infinite reverse" }} />

            {/* Orbiting colored dots */}
            {[T.violet, T.cyan, T.amber, T.magenta].map((color, i) => (
              <div key={i} style={{
                position: "absolute", top: "50%", left: "50%",
                width: 10, height: 10, borderRadius: "50%",
                background: color, boxShadow: `0 0 12px ${color}`,
                marginLeft: -5, marginTop: -5,
                animation: `orbit ${4 + i * 1.5}s linear infinite`,
                animationDelay: `${i * 0.8}s`,
                transformOrigin: "0 0",
              }} />
            ))}

            {/* Profile circle */}
            <div style={{
              position: "absolute", inset: 0, borderRadius: "50%",
              background: `linear-gradient(135deg, ${T.violet}22, ${T.magenta}18, ${T.cyan}12)`,
              border: `2px solid ${T.violet}44`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 60px ${T.violet}33, inset 0 0 40px ${T.violet}11`,
            }}>
              {/*
                ── TO ADD YOUR REAL PHOTO ──────────────────────────────
                Replace the emoji div below with:
                <img
                  src="/your-photo.jpg"
                  alt="Abdul Hakeem"
                  style={{ width: 220, height: 220, borderRadius: "50%", objectFit: "cover" }}
                />
              */}
              <img
  src="/image.jpeg"
  alt="Abdul Hakeem"
  style={{
    width: 320,
    height: 320,
    borderRadius: "50%",
    objectFit: "cover",
    border: `2px solid ${T.violet}`,
  }}
/>
            </div>

            {/* Floating skill badges — change labels and positions freely */}
            {[
              { label: "Verilog", pos: { top: 0, right: -10 },    color: T.violet  },
              { label: "ESP32",   pos: { bottom: 10, left: -20 }, color: T.cyan    },
              { label: "FPGA",    pos: { bottom: 20, right: -15 },color: T.amber   },
            ].map(b => (
              <div key={b.label} style={{
                position: "absolute", ...b.pos,
                padding: "4px 10px", borderRadius: 99,
                background: `${b.color}18`, border: `1px solid ${b.color}44`,
                fontSize: 10, fontFamily: "'JetBrains Mono',monospace",
                color: b.color, letterSpacing: "0.08em",
                boxShadow: `0 0 12px ${b.color}33`,
                whiteSpace: "nowrap",
              }}>
                {b.label}
              </div>
            ))}
          </div>

          {/* Name plate card */}
          <NeonCard glow={T.violet} style={{ padding: "14px 24px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white }}>
              Abdul Hakeem A
            </div>
            <div style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginTop: 3 }}>
              Sri Eshwar College of Engineering
            </div>
            <div style={{ fontSize: 11, color: T.violet, fontFamily: "'JetBrains Mono',monospace", marginTop: 2, letterSpacing: "0.08em" }}>
              B.E EEE · 2024–2028
            </div>
          </NeonCard>
        </div>
      </div>
      

      {/* Scroll cue */}
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.45, zIndex: 1 }}>
        <span style={{ fontSize: 9, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.2em", color: T.muted }}>SCROLL DOWN</span>
        <div style={{ width: 1, height: 36, background: `linear-gradient(to bottom, ${T.violet}, transparent)` }} />
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: T.violet, boxShadow: `0 0 8px ${T.violet}` }} />
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  SKILLS SECTION
// ═══════════════════════════════════════════════════════════════════════════
function SkillsSection() {
  return (
    <section id="skills" style={{ padding: "110px 28px", position: "relative" }}>
      {/* Left accent bar */}
      <div style={{ position: "absolute", left: 0, top: "50%", width: 3, height: "40%", background: GRAD.primary, borderRadius: "0 4px 4px 0", transform: "translateY(-50%)", opacity: 0.5 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.cyan}>Technical Arsenal</SectionTag>
          <SectionHeading>Skills & Expertise</SectionHeading>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 24 }}>
          {Object.entries(SKILLS).map(([category, data], ci) => (
            <Reveal key={category} delay={ci * 0.1}>
              <NeonCard glow={data.color} style={{ height: "100%" }}>
                <div style={{ padding: "24px 22px" }}>
                  {/* Card header */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 12,
                      background: `${data.color}18`,
                      border: `1px solid ${data.color}33`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 20, boxShadow: `0 0 16px ${data.color}22`,
                    }}>
                      {data.icon}
                    </div>
                    <div>
                      <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white, marginBottom: 2 }}>
                        {category}
                      </h3>
                      <div style={{ fontSize: 10, color: data.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em" }}>
                        {data.skills.length} SKILLS
                      </div>
                    </div>
                  </div>
                  {/* Skill bars */}
                  {data.skills.map((skill, i) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} color={data.color} delay={i * 0.07} />
                  ))}
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  PROJECTS SECTION
// ═══════════════════════════════════════════════════════════════════════════
function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const FILTERS = ["All", "VLSI", "Embedded"]; // add more if you add more project tags
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  return (
    <section id="projects" style={{ padding: "110px 28px", background: `linear-gradient(180deg, transparent, ${T.bg2}88, transparent)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.magenta}>What I've Built</SectionTag>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 48 }}>
            <SectionHeading>Featured Projects</SectionHeading>
            {/* Filter buttons */}
            <div style={{ display: "flex", gap: 8, marginBottom: 48 }}>
              {FILTERS.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "7px 20px", borderRadius: 99, fontSize: 12, cursor: "pointer",
                  fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.08em",
                  background: filter === f ? GRAD.primary : "transparent",
                  color: filter === f ? "#fff" : T.muted,
                  border: `1px solid ${filter === f ? "transparent" : T.violet + "28"}`,
                  boxShadow: filter === f ? `0 0 20px ${T.violet}44` : "none",
                  transition: "all 0.3s",
                }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 28 }}>
          {shown.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.12}>
              <NeonCard glow={project.glow} style={{ height: "100%" }}>
                {/* Project banner */}
                <div style={{
                  height: 180,
                  background: `linear-gradient(135deg, ${project.glow}18, ${project.glow}08, transparent)`,
                  borderBottom: `1px solid ${project.glow}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "visible",
                }}>
                  {/* Grid texture */}
                  <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: `linear-gradient(${project.glow}08 1px, transparent 1px), linear-gradient(90deg, ${project.glow}08 1px, transparent 1px)`,
                    backgroundSize: "24px 24px",
                  }} />
                  <img
  src={project.image}
  alt={project.title}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "12px",
    position: "relative",
    zIndex: 1,
  }}
/>
                  {/* Tag badge */}
                  <span style={{
                    position: "absolute", top: 14, right: 14,
                    fontSize: 10, fontFamily: "'JetBrains Mono',monospace",
                    background: `${project.glow}18`, color: project.glow,
                    border: `1px solid ${project.glow}44`,
                    padding: "3px 12px", borderRadius: 99, letterSpacing: "0.1em",
                    boxShadow: `0 0 10px ${project.glow}33`,
                  }}>
                    {project.tag}
                  </span>
                </div>

                {/* Card body */}
                <div style={{ padding: "22px 24px 26px" }}>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 17, color: T.white, marginBottom: 5 }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: 11, color: project.glow, fontFamily: "'JetBrains Mono',monospace", marginBottom: 12, letterSpacing: "0.04em" }}>
                    {project.subtitle}
                  </p>
                  <p style={{ fontSize: 13.5, lineHeight: 1.7, color: "#6b7db3", marginBottom: 18 }}>
                    {project.desc}
                  </p>

                  {/* Tech pills */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 22 }}>
                    {project.tech.map(t => (
                      <span key={t} style={{
                        fontSize: 10, padding: "4px 10px", borderRadius: 99,
                        background: `${project.glow}0e`, color: project.glow,
                        border: `1px solid ${project.glow}28`,
                        fontFamily: "'JetBrains Mono',monospace",
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href={project.github} style={{
                      flex: 1, textAlign: "center", padding: "9px", borderRadius: 10,
                      fontSize: 12, fontFamily: "'JetBrains Mono',monospace",
                      background: "transparent",
                      border: `1px solid ${T.muted}44`, color: T.muted,
                      textDecoration: "none", transition: "all 0.25s", display: "block",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = T.white + "44"; e.currentTarget.style.color = T.white; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = T.muted + "44"; e.currentTarget.style.color = T.muted; }}
                    >
                      ⎔ GitHub
                    </a>
                    <a href={project.demo} style={{
                      flex: 1, textAlign: "center", padding: "9px", borderRadius: 10,
                      fontSize: 12, fontFamily: "'JetBrains Mono',monospace",
                      background: project.grad, color: "#fff",
                      textDecoration: "none",
                      boxShadow: `0 0 16px ${project.glow}44`,
                      transition: "all 0.25s", display: "block",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 28px ${project.glow}77`; e.currentTarget.style.transform = "scale(1.02)"; }}
                      onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 16px ${project.glow}44`; e.currentTarget.style.transform = ""; }}
                    >
                      ↗ Live Demo
                    </a>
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
function LearningPlatformsSection() {
  const platforms = [
  {
    name: "HDLBits",
    desc: "Daily Verilog puzzles and small RTL challenges.",
    highlight: "HDL practice & RTL patterns",
    link: "https://hdlbits.01xz.net/wiki/Special:VlgStats/Me",
    icon: "🧠",
    color: T.violet,
  },

  {
    name: "GitHub",
    desc: "Projects & Source Code",
    highlight: "Verilog RTL Projects",
    link: "https://github.com/Hakeemfarvez/Car-Parking-System-Verilog",
    icon: "💻",
    color: T.cyan,
  },

  {
    name: "NPTEL",
    desc: "Electronics & Engineering Courses",
    highlight: "Certified Learner",
    link: "#",
    icon: "📚",
    color: T.amber,
  },

  {
    name: "Xilinx ISE",
    desc: "FPGA & RTL Development",
    highlight: "FSM & Waveform Simulation",
    link: "#",
    icon: "🔧",
    color: T.green,
  },
];

  return (
    <section style={{ padding: "100px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.green}>Continuous Learning</SectionTag>
          <SectionHeading>VLSI Learning Journey</SectionHeading>
        </Reveal>

        <div
         style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(360px, 1fr))',
        columnGap: 48,
        rowGap: 92,
        justifyContent: 'center',
        alignItems: 'start',
        padding: '20px 28px'
      }}
        >
          {platforms.map((platform) => (
            <NeonCard
  key={platform.name}
  glow={platform.color}
  style={{
    width: "420px",
    margin: '8px',
    transform: 'translateZ(0)',
    willChange: 'transform',
    boxShadow: `0 12px 40px ${platform.color}11`
  }}
>
           <div style={{ padding: "24px" }}>
  <div style={{ fontSize: 34, marginBottom: 12 }}>
    {platform.icon}
  </div>

  <div
    style={{
      display: "inline-block",
      padding: "5px 12px",
      borderRadius: 999,
      background: `${platform.color}15`,
      border: `1px solid ${platform.color}40`,
      color: platform.color,
      fontSize: 11,
      marginBottom: 12,
      fontFamily: "'JetBrains Mono',monospace",
    }}
  >
    {platform.highlight}
  </div>

  <h3
    style={{
      color: T.white,
      marginBottom: 8,
      fontFamily: "'Syne',sans-serif",
      fontSize: 18,
    }}
  >
    {platform.name}
  </h3>

  <p
    style={{
      color: T.muted,
      fontSize: 13,
      marginBottom: 18,
      lineHeight: 1.7,
    }}
  >
    {platform.desc}
  </p>

  <a
    href={platform.link}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      color: platform.color,
      textDecoration: "none",
      fontSize: 12,
      fontWeight: 700,
    }}
  >
    Explore →
  </a>
</div> 
            </NeonCard>
          ))}
        </div>
      </div>
    </section>
  );
}
// ═══════════════════════════════════════════════════════════════════════════
//  EDUCATION SECTION
// ═══════════════════════════════════════════════════════════════════════════
function EducationSection() {
  return (
    <section id="education" style={{ padding: "110px 28px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.cyan}>Academic Path</SectionTag>
          <SectionHeading>Education</SectionHeading>
        </Reveal>

        <div style={{ position: "relative", paddingLeft: 40 }}>
          {/* Vertical timeline line */}
          <div style={{
            position: "absolute", left: 12, top: 0, bottom: 0, width: 2,
            background: `linear-gradient(to bottom, ${T.violet}, ${T.magenta}, ${T.cyan}44, transparent)`,
            borderRadius: 2,
          }} />

          {EDUCATION.map((edu, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <div style={{ position: "relative", marginBottom: 32 }}>
                {/* Timeline dot */}
                <div style={{
                  position: "absolute", left: -35, top: 20,
                  width: 16, height: 16, borderRadius: "50%",
                  background: edu.current ? `linear-gradient(135deg, ${edu.color}, ${T.magenta})` : T.bg1,
                  border: `2px solid ${edu.color}`,
                  boxShadow: edu.current ? `0 0 20px ${edu.color}77, 0 0 40px ${edu.color}33` : "none",
                }} />

                <NeonCard glow={edu.color}>
                  <div style={{ padding: "22px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                          <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: T.white }}>
                            {edu.degree}
                          </h3>
                          {edu.current && (
                            <span style={{
                              fontSize: 9, padding: "2px 9px", borderRadius: 99,
                              background: `${edu.color}18`, color: edu.color,
                              border: `1px solid ${edu.color}44`,
                              fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em",
                              boxShadow: `0 0 8px ${edu.color}33`,
                            }}>
                              CURRENT
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: 13, color: edu.color, marginBottom: 5 }}>{edu.inst}</p>
                        <p style={{ fontSize: 12, color: T.muted }}>{edu.note}</p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <div style={{ fontSize: 11, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginBottom: 6 }}>{edu.year}</div>
                        <div style={{
                          fontSize: 20, fontFamily: "'Clash Display',sans-serif", fontWeight: 700,
                          background: `linear-gradient(135deg, ${edu.color}, #fff)`,
                          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                        }}>
                          {edu.grade}
                        </div>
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

// ═══════════════════════════════════════════════════════════════════════════
//  CERTIFICATE MODAL — full-screen viewer
// ═══════════════════════════════════════════════════════════════════════════
function CertModal({ cert, onClose, progress = 0, setProgress }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(4,5,13,0.92)",
        backdropFilter: "blur(16px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
        animation: "fadeIn 0.25s ease",
      }}
    >
      <style>{`@keyframes fadeIn { from{opacity:0} to{opacity:1} }`}</style>

      {/* Modal card — stop click from closing */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg, rgba(13,16,37,0.98), rgba(8,11,24,0.99))",
          border: `1px solid ${cert.color}44`,
          borderRadius: 24,
          padding: "40px 36px",
          maxWidth: 560,
          width: "100%",
          position: "relative",
          boxShadow: `0 0 0 1px ${cert.color}22, 0 40px 100px ${cert.color}22`,
          animation: "slideUp 0.3s cubic-bezier(0.23,1,0.32,1)",
        }}
      >
        <style>{`@keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }`}</style>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: 16, right: 16,
            width: 32, height: 32, borderRadius: "50%",
            background: `${cert.color}14`,
            border: `1px solid ${cert.color}33`,
            color: cert.color, fontSize: 16,
            cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = `${cert.color}28`; e.currentTarget.style.transform = "scale(1.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = `${cert.color}14`; e.currentTarget.style.transform = ""; }}
        >
          ✕
        </button>

        {/* Top glow line */}
        <div style={{
          position: "absolute", top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: "60%", height: 2,
          background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`,
          borderRadius: 99,
        }} />

        {/* Icon */}
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: `${cert.color}14`,
          border: `1px solid ${cert.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 38, marginBottom: 24,
          boxShadow: `0 0 30px ${cert.color}33`,
        }}>
          {cert.icon}
        </div>

        {/* Certificate image / preview area */}
          <div style={{
            width: "100%",
            aspectRatio: "16/9",
            borderRadius: 14,
            background: `linear-gradient(135deg, ${cert.color}10, ${cert.color}05)`,
            border: `1px solid ${cert.color}28`,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            marginBottom: 28, overflow: "hidden",
            position: "relative",
          }}>
            {/* Grid texture */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: `linear-gradient(${cert.color}08 1px, transparent 1px), linear-gradient(90deg, ${cert.color}08 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }} />

            {cert.image ? (
              <img
                src={`/certificates/${cert.image}`}
                alt={cert.title}
                style={{ width: "100%", height: "100%", objectFit: "contain", position: "relative", zIndex: 1 }}
              />
            ) : (
              <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📜</div>
                <p style={{ fontSize: 12, color: cert.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em" }}>
                  CERTIFICATE PREVIEW
                </p>
                <p style={{ fontSize: 11, color: "#4a5270", fontFamily: "'JetBrains Mono',monospace", marginTop: 6 }}>
                  Add image path to show certificate
                </p>
              </div>
            )}
          </div>

        {/* Certificate details */}
        <h2 style={{
          fontFamily: "'Syne',sans-serif", fontWeight: 700,
          fontSize: 20, color: "#f0f4ff",
          marginBottom: 10, lineHeight: 1.3,
        }}>
          {cert.title}
        </h2>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{
            fontSize: 13, color: cert.color,
            fontFamily: "'JetBrains Mono',monospace",
          }}>
            {cert.issuer}
          </span>
          <span style={{ color: "#4a5270" }}>·</span>
          <span style={{
            fontSize: 12, color: "#4a5270",
            fontFamily: "'JetBrains Mono',monospace",
          }}>
            {cert.date}
          </span>
        </div>

        {/* Progress controls */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.04)', overflow: 'hidden', marginBottom: 8 }}>
            <div style={{ height: '100%', width: `${progress}%`, background: `linear-gradient(90deg, ${cert.color}, ${T.violet})`, transition: 'width 0.4s' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setProgress(cert.title, Math.min(100, progress + 10))} style={{ padding: '9px 12px', borderRadius: 10, background: `${cert.color}12`, border: `1px solid ${cert.color}22`, color: cert.color, cursor: 'pointer' }}>+10%</button>
            <button onClick={() => setProgress(cert.title, 100)} style={{ padding: '9px 12px', borderRadius: 10, background: `linear-gradient(135deg, ${cert.color}cc, ${cert.color})`, border: 'none', color: '#fff', cursor: 'pointer' }}>Mark Complete</button>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: '#8892b0' }}>{progress}% complete</div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `linear-gradient(90deg, ${cert.color}22, transparent)`, marginBottom: 20 }} />

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 12 }}>
          {/*
            ── TO LINK TO YOUR REAL CERTIFICATE ────────────────────────
            Add a `link` field to each cert in CERTIFICATIONS:
            { ..., link: "https://nptel.ac.in/verify/..." }
            Then the button below will open it.
          */}
          <a
            href={cert.image ? `/certificates/${cert.image}` : (cert.link || "#")}
            target={cert.image ? "_self" : "_blank"}
            rel={cert.image ? undefined : "noopener noreferrer"}
            download={cert.image ? cert.image : undefined}
            style={{
              flex: 1, textAlign: "center",
              padding: "11px", borderRadius: 12,
              background: `linear-gradient(135deg, ${cert.color}cc, ${cert.color})`,
              color: "#fff", textDecoration: "none",
              fontSize: 13, fontWeight: 700,
              fontFamily: "'JetBrains Mono',monospace",
              letterSpacing: "0.06em",
              boxShadow: `0 0 20px ${cert.color}44`,
              transition: "all 0.25s", display: "block",
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 35px ${cert.color}77`; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 20px ${cert.color}44`; e.currentTarget.style.transform = ""; }}
          >
            ↗ View Certificate
          </a>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: "11px", borderRadius: 12,
              background: "transparent",
              border: `1px solid ${cert.color}28`,
              color: "#4a5270", fontSize: 13,
              fontFamily: "'JetBrains Mono',monospace",
              letterSpacing: "0.06em", cursor: "pointer",
              transition: "all 0.25s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${cert.color}66`; e.currentTarget.style.color = cert.color; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = `${cert.color}28`; e.currentTarget.style.color = "#4a5270"; }}
          >
            ✕ Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  CERTIFICATIONS SECTION — click any card to open the modal
// ═══════════════════════════════════════════════════════════════════════════
function CertificationsSection() {
  const [selected, setSelected] = useState(null); // holds the cert object when modal is open
  // progress map: { title: percent }
  const [progressMap, setProgressMap] = useState(() => {
    try {
      const raw = localStorage.getItem('cert-progress');
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  });

  useEffect(() => {
    try { localStorage.setItem('cert-progress', JSON.stringify(progressMap)); } catch (e) {}
  }, [progressMap]);

  const setProgress = (title, pct) => {
    setProgressMap(m => ({ ...m, [title]: Math.max(0, Math.min(100, Math.round(pct))) }));
  };

  const incProgress = (title, delta = 10) => setProgress(title, (progressMap[title] || 0) + delta);

  return (
    <>
      <section id="certifications" style={{ padding: "110px 28px", background: `linear-gradient(180deg, transparent, rgba(13,16,37,0.66), transparent)` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Reveal>
            <SectionTag color={T.amber}>Verified Skills</SectionTag>
            <SectionHeading>Certifications</SectionHeading>
            <p style={{ fontSize: 12, color: T.muted, fontFamily: "'JetBrains Mono',monospace", marginTop: -36, marginBottom: 40, letterSpacing: "0.08em" }}>
              CLICK ANY CARD TO VIEW CERTIFICATE
            </p>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 22 }}>
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.1}>
                <div
                  onClick={() => setSelected(cert)}
                  style={{ cursor: "pointer" }}
                >
                  <NeonCard glow={cert.color}>
                    <div style={{ padding: "26px 22px" }}>

                      {/* Icon */}
                      <div style={{
                        width: 52, height: 52, borderRadius: 16,
                        background: `${cert.color}14`,
                        border: `1px solid ${cert.color}33`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 26, marginBottom: 18,
                        boxShadow: `0 0 20px ${cert.color}22`,
                      }}>
                        {cert.icon}
                      </div>

                      <h3 style={{
                        fontFamily: "'Syne',sans-serif", fontWeight: 700,
                        fontSize: 14, color: "#f0f4ff",
                        marginBottom: 8, lineHeight: 1.4,
                      }}>
                        {cert.title}
                      </h3>

                      <p style={{ fontSize: 12, color: cert.color, marginBottom: 14, fontFamily: "'JetBrains Mono',monospace" }}>
                        {cert.issuer}
                      </p>

                      {/* Date + click hint row */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{
                          display: "inline-flex", alignItems: "center", gap: 6,
                          padding: "4px 12px", borderRadius: 99,
                          background: `${cert.color}0e`,
                          border: `1px solid ${cert.color}28`,
                        }}>
                          <span style={{ fontSize: 8, color: cert.color }}>◆</span>
                          <span style={{ fontSize: 10, color: cert.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.06em" }}>
                            {cert.date}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 120 }}>
                            <div style={{ height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.04)', overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${progressMap[cert.title] || 0}%`, background: `linear-gradient(90deg, ${cert.color}, ${T.violet})`, transition: 'width 0.5s' }} />
                            </div>
                            <div style={{ fontSize: 10, color: '#8892b0', marginTop: 6, textAlign: 'right' }}>{(progressMap[cert.title] || 0)}%</div>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); incProgress(cert.title, 10); }} style={{ padding: '6px 8px', borderRadius: 8, background: `${cert.color}12`, border: `1px solid ${cert.color}22`, color: cert.color, cursor: 'pointer' }}>+10%</button>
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

      {/* Modal renders here — outside the section so it overlays everything */}
      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} progress={(progressMap[selected.title] || 0)} setProgress={setProgress} />}
    </>
  );
}
// ═══════════════════════════════════════════════════════════════════════════
//  ACHIEVEMENTS SECTION
// ═══════════════════════════════════════════════════════════════════════════
function AchievementsSection() {
  return (
    <section style={{ padding: "80px 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <SectionTag color={T.green}>Recognition</SectionTag>
          <SectionHeading>Achievements</SectionHeading>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 22 }}>
          {ACHIEVEMENTS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <NeonCard glow={item.color}>
                <div style={{ padding: "24px 20px" }}>
                  <div style={{ fontSize: 34, marginBottom: 14 }}>{item.icon}</div>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: T.white, marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 13, color: T.muted, lineHeight: 1.7 }}>{item.desc}</p>
                  {/* Bottom accent line */}
                  <div style={{ marginTop: 16, height: 2, borderRadius: 2, background: `linear-gradient(90deg, ${item.color}, transparent)` }} />
                </div>
              </NeonCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  CONTACT SECTION
// ═══════════════════════════════════════════════════════════════════════════
function ContactSection() {
  const sendMessage = (name, email, subject, text) => {
    // persist to localStorage as simple outbox (no inbox displayed)
    try {
      const out = JSON.parse(localStorage.getItem('outbox-messages') || '[]');
      out.unshift({ id: Date.now(), name, email, subject, text });
      localStorage.setItem('outbox-messages', JSON.stringify(out));
    } catch (e) {}
  };

  return (
    <section id="contact" style={{ padding: "110px 28px 80px", position: "relative", overflow: "hidden" }}>
      {/* Background glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 400, background: `radial-gradient(ellipse, ${T.violet}0d 0%, transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <Reveal>
          <SectionTag color={T.magenta}>Get In Touch</SectionTag>
          <h2 style={{ fontFamily: "'Clash Display',sans-serif", fontWeight: 700, fontSize: "clamp(30px,5vw,52px)", color: T.white, marginBottom: 14, lineHeight: 1.1 }}>
            Let's Build<br />
            <GlitchText>Something Great</GlitchText>
          </h2>
          {/* Edit this bio */}
          <p style={{ color: "#6b7db3", fontSize: 15, lineHeight: 1.8, marginBottom: 56, maxWidth: 520, margin: "0 auto 56px" }}>
            Actively seeking internship opportunities in VLSI Design Verification and Embedded Systems.
            Open to collaborations, mentorships, and semiconductor conversations.
          </p>
        </Reveal>

        {/* Contact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 18, marginBottom: 48 }}>
          {CONTACTS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <a href={item.href} style={{ textDecoration: "none", display: "block" }}>
                <NeonCard glow={item.color}>
                  <div style={{ padding: "20px 16px", textAlign: "center" }}>
                    <div style={{ fontSize: 26, marginBottom: 10 }}>{item.icon}</div>
                    <div style={{ fontSize: 10, color: item.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.12em", marginBottom: 5 }}>
                      {item.label.toUpperCase()}
                    </div>
                    <div style={{ fontSize: 11, color: T.muted, wordBreak: "break-all", fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.5 }}>
                      {item.value}
                    </div>
                  </div>
                </NeonCard>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Contact form — enlarged full-width */}
        <Reveal>
          <div style={{ maxWidth: 980, margin: '0 auto 28px' }}>
            <NeonCard glow={T.magenta}>
              <div style={{ padding: 26 }}>
                <h3 style={{ color: T.white, marginBottom: 8 }}>Send a Message</h3>
                <div style={{ marginTop: 8 }}>
                  <ContactForm onSend={sendMessage} />
                </div>
              </div>
            </NeonCard>
          </div>
        </Reveal>

        {/* Location tag */}
        <Reveal>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 22px", borderRadius: 99, background: `${T.violet}10`, border: `1px solid ${T.violet}28` }}>
            <span style={{ fontSize: 14 }}>📍</span>
            <span style={{ fontSize: 13, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>
              Tamil Nadu, India · Open to Remote & Bangalore Roles
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  FOOTER
// ═══════════════════════════════════════════════════════════════════════════
function Footer({ scrollTo }) {
  return (
    <footer style={{ borderTop: `1px solid ${T.violet}14`, padding: "28px", position: "relative" }}>
      {/* Gradient top line */}
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "60%", height: 1, background: GRAD.full, opacity: 0.4 }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: GRAD.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff", fontFamily: "'Syne',sans-serif", boxShadow: `0 0 12px ${T.violet}44` }}>
            AH
          </div>
          <span style={{ fontSize: 12, color: T.muted, fontFamily: "'JetBrains Mono',monospace" }}>
            © 2026 Abdul Hakeem A · Crafted with ⚡
          </span>
        </div>

        <div style={{ display: "flex", gap: 20 }}>
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => scrollTo(link)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 11, fontFamily: "'JetBrains Mono',monospace",
              color: T.muted, transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = T.violet}
              onMouseLeave={e => e.target.style.color = T.muted}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
//  ROOT APP — assembles everything
// ═══════════════════════════════════════════════════════════════════════════
export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const scrollY = useScrollY();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  if (!loaded) return <LoadingScreen />;

  return (
    <div style={{ background: T.bg0, color: T.white, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      <GlobalStyles />

      {/* Custom cursor */}
      <Cursor />

      {/* Fixed particle network — renders behind everything */}
      <ParticleCanvas />

      {/* All page content sits above particles */}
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

      {/* Back-to-top button — appears after scrolling 400px */}
      {scrollY > 400 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            position: "fixed", bottom: 28, right: 28, zIndex: 300,
            width: 46, height: 46, borderRadius: "50%",
            background: GRAD.primary, border: "none",
            cursor: "pointer", color: "#fff", fontSize: 16,
            boxShadow: `0 0 24px ${T.violet}66`,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "transform 0.2s, box-shadow 0.2s",
            fontWeight: 700,
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.15)"; e.currentTarget.style.boxShadow = `0 0 40px ${T.magenta}88`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `0 0 24px ${T.violet}66`; }}
        >
          ↑
        </button>
      )}
    </div>
  );
}

// Simple custom cursor: a small circle that follows the pointer
function Cursor() {
  // trailing dots implementation
  const leadRef = useRef(null);
  const trailRefs = useRef([]);
  const outerRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const raf = useRef(null);

  const magneticRef = useRef(null);

  useEffect(() => {
    const lead = leadRef.current;
    if (!lead) return;
    let magneticTarget = null; // {x,y,strength}
    const magneticSet = (t) => { magneticTarget = t; magneticRef.current = t; };
    const onMove = (e) => { pos.current.x = e.clientX; pos.current.y = e.clientY; };
    window.addEventListener('mousemove', onMove);

    // initialize trail positions
    const trails = trailRefs.current;
    for (let i = 0; i < 6; i++) {
      if (!trails[i]) continue;
      trails[i].style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    }

    const lerp = (a, b, t) => a + (b - a) * t;
    const loop = () => {
      let x = pos.current.x;
      let y = pos.current.y;

      // if magnetic target active, pull lead toward target center
      const activeMag = magneticRef.current || magneticTarget;
      if (activeMag) {
        const dx = activeMag.x - x;
        const dy = activeMag.y - y;
        const dist = Math.hypot(dx, dy);
        const pull = Math.min(1, activeMag.strength / (dist + 20));
        x += dx * pull * 0.25;
        y += dy * pull * 0.25;
      }

        // lead follows
        lead.style.transform = `translate3d(${x - 6}px, ${y - 6}px, 0)`;
        // outer ring follows slightly smoother
        if (outerRef.current) {
          outerRef.current.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0)`;
        }

      // each trail follows previous with easing
      for (let i = 0; i < 6; i++) {
        const node = trails[i];
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nx = lerp(cx, x, 0.22 - i * 0.02);
        const ny = lerp(cy, y, 0.22 - i * 0.02);
        node.style.transform = `translate3d(${nx - 4}px, ${ny - 4}px, 0)`;
        x = nx; y = ny;
      }

      raf.current = requestAnimationFrame(loop);
    };

    raf.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  // Option G: pulsing halo + auto-hide on inactivity
  useEffect(() => {
    // inject pulse keyframes once
    if (!document.getElementById('cursor-pulse-styles')) {
      const s = document.createElement('style');
      s.id = 'cursor-pulse-styles';
      s.innerHTML = `@keyframes cursor-pulse { 0%{box-shadow:0 0 0 0 rgba(0,200,255,0.18)} 70%{box-shadow:0 0 0 18px rgba(0,200,255,0)} 100%{box-shadow:0 0 0 0 rgba(0,200,255,0)} }`;
      document.head.appendChild(s);
    }

    let hideTimer = null;
    const resetHide = () => {
      if (outerRef.current) {
        outerRef.current.style.opacity = '1';
        outerRef.current.style.transition = 'opacity 220ms ease';
      }
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (outerRef.current) outerRef.current.style.opacity = '0';
      }, 1800);
    };

    // enable pulse animation
    if (outerRef.current) {
      outerRef.current.style.animation = 'cursor-pulse 1.8s infinite ease-out';
      outerRef.current.style.boxShadow = '0 0 0 0 rgba(0,200,255,0.18)';
    }

    window.addEventListener('mousemove', resetHide);
    window.addEventListener('pointerdown', resetHide);
    resetHide();
    return () => {
      window.removeEventListener('mousemove', resetHide);
      window.removeEventListener('pointerdown', resetHide);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  // click ripple: create expanding circle at click position
  useEffect(() => {
    const onClick = (e) => {
      const el = document.createElement('div');
      const size = 20; // initial size
      el.style.position = 'fixed';
      el.style.left = e.clientX - size / 2 + 'px';
      el.style.top = e.clientY - size / 2 + 'px';
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.borderRadius = '50%';
      el.style.background = 'rgba(255,255,255,0.22)';
      el.style.pointerEvents = 'none';
      el.style.zIndex = 9997;
      el.style.transform = 'scale(0.6)';
      el.style.transition = 'transform 420ms cubic-bezier(.2,.8,.2,1), opacity 420ms ease';
      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = 'scale(6)';
        el.style.opacity = '0';
      });
      setTimeout(() => el.remove(), 520);
    };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  // hover enlarge on interactive elements
  useEffect(() => {
    const interactive = 'a, button, input, textarea, select, [role="button"]';
    const els = Array.from(document.querySelectorAll(interactive));
    const lead = leadRef.current;
    if (!lead) return;

    const enter = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const tx = rect.left + rect.width / 2;
      const ty = rect.top + rect.height / 2;
      // set magnetic target
      magneticRef.current = { x: tx, y: ty, strength: Math.max(rect.width, rect.height) };
      lead.style.transition = 'transform 0.12s ease';
      lead.style.transform += ' scale(1.8)';
    };
    const leave = (e) => {
      magneticRef.current = null;
      lead.style.transform = lead.style.transform.replace(' scale(1.8)', '');
    };
    els.forEach(el => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave); });
    return () => els.forEach(el => { el.removeEventListener('mouseenter', enter); el.removeEventListener('mouseleave', leave); });
  }, []);

  return (
    <>
      <div ref={outerRef} style={{ position: 'fixed', top: 0, left: 0, width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.85)', pointerEvents: 'none', zIndex: 10001, transform: 'translate3d(-100px,-100px,0)', transition: 'transform 0.12s linear, width 0.18s ease, height 0.18s ease' }} />
      <div ref={leadRef} style={{ position: 'fixed', top: 0, left: 0, width: 12, height: 12, borderRadius: '50%', background: 'rgba(255,255,255,0.95)', pointerEvents: 'none', zIndex: 10000, transform: 'translate3d(-100px,-100px,0)', transition: 'transform 0.08s linear' }} />
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          ref={el => trailRefs.current[i] = el}
          style={{ position: 'fixed', top: 0, left: 0, width: 8 - i * 0.6, height: 8 - i * 0.6, borderRadius: '50%', background: `rgba(255,255,255,${0.75 - i * 0.09})`, pointerEvents: 'none', zIndex: 9998 - i, transform: 'translate3d(-100px,-100px,0)', transition: 'transform 0.12s linear' }}
        />
      ))}
    </>
  );
}

function ContactForm({ onSend }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(name || 'Anonymous', email || 'no-reply', text.trim());
    setSent(true);
    setName(''); setEmail(''); setText('');
    setTimeout(() => setSent(false), 1400);
  };

  return (
    <form onSubmit={submit}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" style={{ flex:1, padding:'14px 16px', borderRadius:10, border:'1px solid rgba(255,255,255,0.04)', background:'rgba(255,255,255,0.02)', color:'#fff', outline:'none' }} />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" style={{ width:260, padding:'14px 16px', borderRadius:10, border:'1px solid rgba(255,255,255,0.04)', background:'rgba(255,255,255,0.02)', color:'#fff', outline:'none' }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="What's this about?" style={{ width:'100%', padding:'12px 14px', borderRadius:10, border:'1px solid rgba(255,255,255,0.04)', background:'rgba(255,255,255,0.02)', color:'#fff', outline:'none' }} />
      </div>

      <div>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Tell me about your project or idea..." style={{ width:'100%', minHeight:160, padding:16, borderRadius:12, border:'1px solid rgba(255,255,255,0.04)', background:'rgba(255,255,255,0.02)', color:'#fff', outline:'none' }} />
      </div>

      <div style={{ display:'flex', gap:8, marginTop:14 }}>
        <button type="submit" style={{ flex:1, padding:'14px 18px', borderRadius:14, background:`linear-gradient(90deg, ${T.cyan}, ${T.violet})`, border:'none', color:'#041826', fontWeight:800, fontSize:15 }}>Send Message ✈️</button>
        {sent && <div style={{ color:T.green, alignSelf:'center' }}>Sent ✓</div>}
      </div>
    </form>
  );
}