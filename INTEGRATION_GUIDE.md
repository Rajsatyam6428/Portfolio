# Portfolio Integration Guide - 3D Spline Component

## Overview
This guide will help you convert your current HTML portfolio to a Next.js project with shadcn/ui and integrate the interactive 3D Spline component.

## Step 1: Create New Next.js Project with shadcn

```bash
# Create a new Next.js project
npx create-next-app@latest portfolio-nextjs --typescript --tailwind --app

# Navigate to project directory
cd portfolio-nextjs

# Initialize shadcn/ui
npx shadcn@latest init
```

When prompted, select:
- TypeScript: Yes
- Style: Default
- Base color: Slate
- CSS variables: Yes
- React Server Components: Yes
- Write configuration files: Yes
- Import alias: @/*

## Step 2: Install Required Dependencies

```bash
# Install Spline and animation libraries
npm install @splinetool/runtime @splinetool/react-spline framer-motion

# Install shadcn components
npx shadcn@latest add card
```

## Step 3: Project Structure

Your project should have this structure:

```
portfolio-nextjs/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── ui/
│       ├── card.tsx          # shadcn card component
│       ├── spotlight.tsx     # Spotlight effect component
│       └── spline.tsx        # Spline 3D component
├── lib/
│   └── utils.ts
├── public/
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Step 4: Install Components

### 4.1 Create Spline Component
Create `components/ui/spline.tsx`:

```tsx
'use client'

import { Suspense, lazy } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense 
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00ff88]"></div>
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
      />
    </Suspense>
  )
}
```

### 4.2 Create Spotlight Component
Create `components/ui/spotlight.tsx`:

You can choose between two spotlight variants:

**Option A: Aceternity Spotlight** (Static SVG effect)
**Option B: Ibelick Spotlight** (Mouse-tracking effect) - RECOMMENDED for interactive feel

Use the ibelick version for the interactive 3D experience.

### 4.3 Card Component
Already installed via `npx shadcn@latest add card`

## Step 5: Integration Points in Portfolio

### Where to Use the 3D Spline Component:

1. **Hero Section Enhancement**
   - Replace the code window with an interactive 3D scene
   - Shows your skills in an immersive way

2. **Skills Section**
   - Add 3D icons or visualizations for each tech stack
   - Interactive hover effects

3. **Projects Showcase**
   - 3D preview of project architecture
   - Interactive demo of Saarthi's 3D globe

4. **About Section**
   - Animated 3D avatar or abstract representation
   - Personal branding element

## Step 6: Example Implementation

Here's how to integrate into your portfolio:

### Hero Section with 3D
```tsx
import { SplineScene } from "@/components/ui/spline"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[#050810]">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Text Content */}
          <div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#00ff88] via-[#06b6d4] to-[#a855f7] bg-clip-text text-transparent">
              Satyam Raj
            </h1>
            <p className="text-xl text-gray-400 mt-4">
              Data Scientist & AI Engineer
            </p>
            <p className="text-gray-500 mt-4 max-w-lg">
              Transforming data into actionable insights through advanced analytics, 
              Generative AI, and NLP.
            </p>
          </div>

          {/* Right: 3D Spline Scene */}
          <Card className="h-[500px] bg-black/50 backdrop-blur-sm border-[#00ff88]/20 relative overflow-hidden">
            <Spotlight
              className="top-0 left-0"
              size={300}
            />
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </Card>
        </div>
      </div>
    </section>
  )
}
```

## Step 7: Spline Scene Options

You can create your own 3D scenes at [spline.design](https://spline.design) or use these examples:

1. **Tech/Data Visualization**: For showcasing your data science work
2. **Abstract Geometry**: For modern, professional aesthetic
3. **Custom Scene**: Create your own at spline.design

### Recommended Scenes for Your Portfolio:
- Data visualization with charts/graphs in 3D
- AI/ML themed abstract shapes
- Interactive code editor 3D representation
- Globe for Saarthi project showcase

## Step 8: Tailwind Configuration

Add these to your `tailwind.config.ts`:

```typescript
module.exports = {
  theme: {
    extend: {
      animation: {
        'spotlight': 'spotlight 2s ease .75s 1 forwards',
      },
      keyframes: {
        spotlight: {
          "0%": {
            opacity: 0,
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: 1,
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
      },
      colors: {
        'accent': '#00ff88',
        'accent-dim': '#00ff8833',
        'dark': '#0a0e17',
        'darker': '#050810',
      }
    },
  },
}
```

## Step 9: Performance Optimization

```tsx
// Add loading states
const [isLoading, setIsLoading] = useState(true)

// Lazy load Spline only when in viewport
import { useInView } from 'framer-motion'
const ref = useRef(null)
const isInView = useInView(ref, { once: true })

{isInView && <SplineScene scene={sceneUrl} />}
```

## Step 10: Migration Checklist

- [ ] Create Next.js project
- [ ] Install shadcn/ui
- [ ] Install Spline dependencies
- [ ] Create component files
- [ ] Convert HTML sections to React components
- [ ] Integrate 3D scenes strategically
- [ ] Test responsive behavior
- [ ] Optimize performance
- [ ] Deploy to Vercel/Netlify

## Benefits of This Integration

1. **Interactive Experience**: Users can interact with 3D elements
2. **Modern Stack**: React/Next.js is industry standard
3. **Better Performance**: Code splitting, lazy loading
4. **SEO Friendly**: Next.js SSR capabilities
5. **Easy Updates**: Component-based architecture
6. **Portfolio Showcase**: Shows you can work with modern 3D web tech

## Next Steps

1. Create a new repository for the Next.js version
2. Follow setup steps above
3. Migrate sections incrementally
4. Test thoroughly
5. Deploy and share both versions

Would you like me to create the complete Next.js portfolio with the 3D integration?
