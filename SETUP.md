# 🚀 Quick Setup Guide

## Step 1: Install Node.js

Your system doesn't have Node.js installed yet. Follow these steps:

### Windows (Recommended)

1. Go to https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts:
   - Accept the license agreement
   - Click "Next" through all defaults
   - Make sure "Add to PATH" is checked
   - Complete installation

4. Restart your terminal/PowerShell
5. Verify installation by running:
   ```
   node --version
   npm --version
   ```

## Step 2: Install Dependencies

Once Node.js is installed, open PowerShell/Terminal and run:

```powershell
cd "C:\Users\My system\OneDrive\Desktop\portfolio"
npm install
```

This will download and install all required packages (~200MB).

## Step 3: Start Development Server

```powershell
npm run dev
```

Your portfolio will automatically open in your browser at `http://localhost:3000`

## Step 4: Make Changes

- Edit `src/App.jsx` to customize your portfolio
- Changes will hot-reload automatically in the browser
- Use the dark/light toggle to test both themes

## Step 5: Build for Production

When ready to deploy:

```powershell
npm run build
```

This creates optimized files in the `dist/` folder.

## Helpful Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start development server (use during development) |
| `npm run build` | Create production build in `dist/` folder |
| `npm run preview` | Preview production build locally |

## Common Issues

### Issue: npm is not recognized
- **Solution**: Node.js wasn't added to PATH. Restart your terminal or reinstall Node.js ensuring "Add to PATH" is checked.

### Issue: Port 3000 is already in use
- **Solution**: Edit `vite.config.js` and change port to 3001 or another number

### Issue: Something not working
- **Solution**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

## Next Steps After Setup

1. **Update your info**: Edit `src/App.jsx` constants at the top
2. **Add your photo**: Replace the emoji with an actual image
3. **Link GitHub/LinkedIn**: Update the `CONTACT_INFO` URLs
4. **Deploy**: Choose a platform (Vercel, Netlify, GitHub Pages)

## Questions?

Check the main README.md for more details on customization and deployment!
