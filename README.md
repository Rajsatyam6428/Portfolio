# 🚀 Satyam Raj - Portfolio (Next.js + 3D Spline)

A modern, interactive portfolio website featuring 3D elements built with Next.js, TypeScript, Tailwind CSS, and Spline 3D.

## ✨ Features

- **3D Interactive Hero Section** - Spline 3D scene with mouse-tracking spotlight effect
- **Animated Grid Background** - Dynamic cyberpunk-style grid animation
- **Responsive Design** - Mobile-first approach with smooth transitions
- **Modern Tech Stack** - Next.js 14, TypeScript, Tailwind CSS
- **Performance Optimized** - Lazy loading, code splitting, and optimized assets
- **SEO Ready** - Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **3D Graphics:** Spline (@splinetool/react-spline)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **UI Components:** shadcn/ui

## 📦 Installation

### Prerequisites

- Node.js 18+ installed
- npm or pnpm package manager

### Steps

1. **Navigate to the project directory:**
```bash
cd portfolio-nextjs
```

2. **Install dependencies:**
```bash
npm install
# or
pnpm install
```

3. **Install additional required package:**
```bash
npm install tailwindcss-animate
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Change 3D Scene

To use your own Spline scene:

1. Create your 3D scene at [spline.design](https://spline.design)
2. Export and get the scene URL
3. Update the scene URL in `components/hero-section.tsx`:

```tsx
<SplineScene 
  scene="YOUR_SPLINE_SCENE_URL"
  className="w-full h-full"
/>
```

### Modify Colors

Colors are defined in `tailwind.config.ts`:

```typescript
colors: {
  'neon-green': '#00ff88',
  'neon-cyan': '#06b6d4',
  'neon-purple': '#a855f7',
  'dark': '#0a0e17',
  'darker': '#050810',
}
```

### Update Content

- **Personal Info:** Edit `components/hero-section.tsx`
- **Projects:** Modify `components/projects-section.tsx`
- **Skills:** Update `components/skills-section.tsx`
- **Experience:** Change `components/experience-section.tsx`
- **Contact:** Adjust `components/contact-section.tsx`

## 📁 Project Structure

```
portfolio-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── ui/
│   │   ├── card.tsx        # Card component (shadcn)
│   │   ├── spline.tsx      # 3D Spline wrapper
│   │   └── spotlight.tsx   # Interactive spotlight effect
│   ├── hero-section.tsx    # Hero with 3D scene
│   ├── skills-section.tsx  # Skills showcase
│   ├── projects-section.tsx # Projects display
│   ├── experience-section.tsx # Work experience
│   ├── contact-section.tsx # Contact information
│   ├── navigation.tsx      # Navigation bar
│   └── footer.tsx          # Footer component
├── lib/
│   └── utils.ts            # Utility functions
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `out` folder to Netlify

### Environment Variables

No environment variables are required for basic functionality.

## 🎯 Performance Tips

1. **Optimize Spline Scene:**
   - Keep polygon count low
   - Compress textures
   - Use simple materials

2. **Image Optimization:**
   - Use Next.js Image component
   - Provide proper width/height
   - Use WebP format

3. **Code Splitting:**
   - Already implemented with lazy loading
   - Spline loads only when needed

## 🐛 Troubleshooting

### Spline Not Loading

- Check your internet connection
- Verify the scene URL is correct
- Ensure @splinetool packages are installed

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### TypeScript Errors

```bash
# Regenerate types
npm run build
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Satyam Raj**
- GitHub: [@Rajsatyam6428](https://github.com/Rajsatyam6428)
- LinkedIn: [Satyam Raj](https://linkedin.com/in/satyamraj)
- Email: rajsatyam.6428@gmail.com

## 🙏 Acknowledgments

- [Spline](https://spline.design) for 3D graphics
- [shadcn/ui](https://ui.shadcn.com) for UI components
- [Vercel](https://vercel.com) for hosting
- [Lucide](https://lucide.dev) for icons

---

⭐ Star this repo if you found it helpful!
