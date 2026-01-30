#!/bin/bash

# Portfolio Setup Script
# This script will set up your Next.js portfolio with 3D Spline integration

echo "🚀 Setting up Satyam Raj's Portfolio..."
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Navigate to portfolio directory
cd portfolio-nextjs || exit

echo "📦 Installing dependencies..."
echo "This may take a few minutes..."
echo ""

npm install

echo ""
echo "📦 Installing additional packages..."
npm install tailwindcss-animate

echo ""
echo "=================================="
echo "✅ Setup Complete!"
echo "=================================="
echo ""
echo "🎯 Next Steps:"
echo ""
echo "1. Start development server:"
echo "   cd portfolio-nextjs"
echo "   npm run dev"
echo ""
echo "2. Open browser to:"
echo "   http://localhost:3000"
echo ""
echo "3. Customize your portfolio:"
echo "   - Edit components/hero-section.tsx for personal info"
echo "   - Update components/projects-section.tsx for projects"
echo "   - Modify components/skills-section.tsx for skills"
echo ""
echo "4. Deploy to Vercel:"
echo "   - Push to GitHub"
echo "   - Connect at vercel.com"
echo "   - Deploy with one click!"
echo ""
echo "📚 Read QUICKSTART.md for detailed instructions"
echo ""
echo "Happy coding! 🎨✨"
