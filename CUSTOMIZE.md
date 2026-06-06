# 🎨 Customization Cheat Sheet

Quick reference for common customizations to your portfolio.

## Update Your Name

In `src/App.jsx`, find the Hero Section and update:

```javascript
// Line ~450 - Change name
<h1 style={{ ... }}>
  Your First<br />
  <span>Your Last</span>
</h1>
```

## Update Profile Photo

Replace the emoji in `HeroSection`:

```javascript
// Find this (around line 1100):
<div style={{ fontSize: 72 }}>👨‍💻</div>

// Replace with:
<img 
  src="/your-photo.jpg" 
  alt="Your Name"
  style={{ width: 190, height: 190, borderRadius: "50%", objectFit: "cover" }} 
/>
```

Then place `your-photo.jpg` in the `public/` folder.

## Change Theme Colors

In `src/App.jsx`, modify `THEME` object (lines 15-20):

```javascript
const THEME = {
  accent: "#2563eb",       // Main blue - change this
  accent2: "#00c8ff",      // Cyan accent - change this
  darkBg: "#060d1a",       // Dark mode background
  lightBg: "#f8fafc",      // Light mode background
};
```

**Color Ideas:**
- Blue → `#3b82f6`
- Purple → `#a855f7`
- Green → `#10b981`
- Pink → `#ec4899`
- Cyan → `#06b6d4`

## Add/Edit Skills

In `src/App.jsx`, update `SKILLS` object:

```javascript
const SKILLS = {
  "Your Category": [
    { name: "Skill Name", level: 85 },
    { name: "Another Skill", level: 90 },
    // level: 0-100 (percentage)
  ],
  // Add more categories...
};
```

## Add Projects

In `src/App.jsx`, update `PROJECTS` array:

```javascript
{
  tag: "VLSI",           // or "Embedded"
  title: "Project Name",
  subtitle: "Tech Stack",
  desc: "Project description...",
  tech: ["Tech1", "Tech2", "Tech3"],
  color: "#ff6b6b",      // Project color
  githubUrl: "https://github.com/...",
  demoUrl: "https://...",
}
```

## Update Contact Info

In `src/App.jsx`, edit `CONTACT_INFO` array:

```javascript
const CONTACT_INFO = [
  { 
    icon: "📧", 
    label: "Email", 
    value: "your.email@example.com", 
    href: "mailto:your.email@example.com" 
  },
  // Add more...
];
```

## Edit Education

In `src/App.jsx`, modify `EDUCATION` array:

```javascript
{
  degree: "Your Degree",
  inst: "Your Institution",
  year: "2024 – 2028",
  grade: "Your GPA/Grade",
  note: "Specialization",
  current: true,  // Set to true for current education
}
```

## Add Certifications

In `src/App.jsx`, update `CERTIFICATIONS` array:

```javascript
{
  title: "Certification Name",
  issuer: "Issuer Name · Organization",
  date: "Month Year",
  icon: "🎓"  // Use any emoji
}
```

## Change Navigation Links

In `src/App.jsx`, update `NAV_LINKS` array:

```javascript
const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Certifications", "Contact"];
```

**Note**: Section IDs must match lowercase link names.

## Update Biography

Find the bio paragraph in `HeroSection`:

```javascript
<p style={{ ... }}>
  Your bio text goes here. Edit this to describe yourself...
</p>
```

## Add Download Resume Link

In `HeroSection`, update the resume button:

```javascript
<a href="./your-resume.pdf" style={{ ... }}>
  ⬇ Download Resume
</a>
```

Place your PDF in the `public/` folder.

## Adjust Animation Speeds

Change transition times in component styles:

```javascript
transition: "opacity 0.7s ease, transform 0.7s ease"
         // Change 0.7s to your preferred duration
```

Common times:
- Fast: `0.3s`
- Normal: `0.5s` 
- Slow: `1s`

## Change Navbar Logo

In `Navbar` component, update:

```javascript
<span style={{ ... }}>
  AH<span style={{ color: THEME.accent2 }}>.</span>
</span>
```

Replace `AH` with your initials.

## Update Footer Year

In `Footer` component, update copyright:

```javascript
© 2026 Your Name · All rights reserved
```

## Add New Section

1. Create a new component function (e.g., `MyNewSection`)
2. Return JSX with `<Section id="mysection">` wrapper
3. Add to `NAV_LINKS` array
4. Import and render in the main `Portfolio` component

## Colors Reference

**Blues**: `#2563eb`, `#3b82f6`, `#1d4ed8`
**Cyans**: `#00c8ff`, `#06b6d4`, `#22d3ee`
**Purples**: `#7c3aed`, `#a855f7`, `#d946ef`
**Golds**: `#ffd700`, `#f59e0b`, `#ff9800`
**Grays**: `#64748b`, `#94a3b8`, `#cbd5e1`

---

**💡 Pro Tips:**
- Keep color scheme to 2-3 main colors
- Test both dark and light modes after changes
- Keep skill levels realistic (60-95 range)
- Update projects as you complete new ones
- Keep contact info current and working
