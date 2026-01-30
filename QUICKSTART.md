# 🚀 Quick Start Guide

## Get Your Portfolio Running in 5 Minutes!

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Visit [nodejs.org](https://nodejs.org)
2. Download and install the LTS version (18+)
3. Verify installation:
```bash
node --version
npm --version
```

### Step 2: Setup Project
```bash
# Navigate to the portfolio directory
cd portfolio-nextjs

# Install all dependencies
npm install

# Install the animation package
npm install tailwindcss-animate
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser 🎉

### Step 4: Build for Production
```bash
npm run build
npm start
```

## 🎨 First Customizations

### 1. Change Your Name and Info
Edit `components/hero-section.tsx` - Line 15-25

### 2. Update Projects
Edit `components/projects-section.tsx` - Lines 6-40

### 3. Modify Contact Info
Edit `components/contact-section.tsx` - Lines 6-30

### 4. Replace 3D Scene (Optional)
1. Go to [spline.design](https://spline.design)
2. Create or choose a scene
3. Export and copy the URL
4. Replace URL in `components/hero-section.tsx` - Line 92

## 📤 Deploy to Vercel (Free!)

### Option 1: GitHub + Vercel (Recommended)
1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Click "Deploy" - Done! ✨

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

## 🐛 Common Issues

### "Module not found" error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Spline not loading
- Check internet connection
- Verify scene URL is correct
- Try a different Spline scene URL

## 📱 Test on Mobile
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Access from phone: `http://YOUR_IP:3000`

## 🎯 Next Steps
1. ✅ Customize content with your info
2. ✅ Add your own projects
3. ✅ Create a custom Spline 3D scene
4. ✅ Deploy to Vercel
5. ✅ Share your portfolio!

Need help? Check README.md for detailed documentation.
