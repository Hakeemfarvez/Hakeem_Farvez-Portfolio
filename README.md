# Abdul Hakeem - Portfolio Website

A modern, animated portfolio website for Abdul Hakeem, an aspiring VLSI Engineer and EEE student. Built with React and Vite, featuring smooth animations, dark/light theme toggle, and comprehensive sections showcasing skills, projects, education, and achievements.

## Features

✨ **Modern Design**
- Smooth scroll animations and transitions
- Dark/Light theme toggle
- Responsive grid layouts
- Glassmorphism UI elements

🎯 **Sections Included**
- Hero section with quick stats
- Skills showcase with animated progress bars
- Featured projects with filtering
- Education timeline
- Certifications display
- Achievements highlights
- Contact information

⚡ **Performance**
- Built with Vite for fast development
- Optimized animations using CSS
- Intersection Observer for lazy animations
- No external CSS libraries (pure inline styles)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The site will open automatically at `http://localhost:3000`

## Build for Production

Create an optimized production build:
```bash
npm run build
```

The output will be in the `dist/` folder.

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
portfolio/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── App.jsx             # Main portfolio component
│   └── index.jsx           # React entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── .gitignore              # Git ignore rules
```

## Customization

### Update Personal Information

Edit `src/App.jsx` and update:

- **Name**: Change "Abdul Hakeem" in `HeroSection`
- **Email/Contact**: Update `CONTACT_INFO` array
- **Skills**: Modify `SKILLS` object
- **Projects**: Update `PROJECTS` array
- **Education**: Edit `EDUCATION` array
- **Certifications**: Modify `CERTIFICATIONS` array

### Theme Colors

Change colors in the `THEME` object:
```javascript
const THEME = {
  accent: "#2563eb",       // Primary blue
  accent2: "#00c8ff",      // Cyan highlight
  darkBg: "#060d1a",       // Dark background
  lightBg: "#f8fafc",      // Light background
};
```

### Add Profile Photo

Replace the emoji (👨‍💻) in the hero section with your actual photo:

Find this line in `HeroSection`:
```jsx
<div style={{ fontSize: 72 }}>👨‍💻</div>
```

Replace with:
```jsx
<img 
  src="/your-photo.jpg" 
  alt="Your Name"
  style={{ width: 190, height: 190, borderRadius: "50%", objectFit: "cover" }} 
/>
```

Place your photo in the `public/` folder.

### Update Resume Link

In the hero section, find the download resume button and update the href:
```jsx
<a href="./your-resume.pdf" ...>
```

Place your resume PDF in the `public/` folder.

## Features Explained

### Animations
- **Scroll Reveal**: Sections fade in as you scroll using Intersection Observer
- **Skill Bars**: Progress bars animate on scroll with staggered delays
- **Hover Effects**: Cards and buttons have smooth hover transitions
- **Loading Screen**: Animated spinner on page load

### Dark/Light Mode
- Toggle button in navbar
- Persists across all components
- Different color schemes for readability

### Navigation
- Smooth scrolling to sections
- Fixed navbar with blur effect
- Responsive design for all screen sizes

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to Netlify
3. Or connect your GitHub repository

### Deploy to GitHub Pages

Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
});
```

Then build and push the `dist/` folder.

## Performance Tips

- **Optimize Images**: Compress hero background and project images
- **Lazy Load**: Load images as needed
- **Font Optimization**: Google Fonts are already configured
- **Code Splitting**: Vite automatically handles this

## Troubleshooting

### Port 3000 already in use
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3001, // or any available port
}
```

### Styles not applying
Clear browser cache (Ctrl+Shift+Delete) and restart dev server

### Animations too slow/fast
Adjust transition times in the style properties (measured in seconds)

## Technologies Used

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **CSS-in-JS**: Inline styles for components
- **Google Fonts**: Syne and IBM Plex Mono

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions about this portfolio template, feel free to reach out!

---

**Made with ❤️ for Abdul Hakeem**
