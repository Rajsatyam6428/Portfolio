'use client'

export function Footer() {
  return (
    <footer className="bg-darker/95 border-t border-gray-800 py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center">
          <p className="text-gray-400 text-sm md:text-base">
            © {new Date().getFullYear()} Satyam Raj. Crafted with{' '}
            <span className="text-neon-green">data</span> &{' '}
            <span className="text-neon-cyan">passion</span>
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with Next.js, TypeScript, Tailwind CSS & Spline 3D
          </p>
        </div>
      </div>
    </footer>
  )
}
