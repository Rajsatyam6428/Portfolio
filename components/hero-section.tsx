'use client'

import { SplineScene } from "@/components/ui/spline"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { Github, Linkedin, Mail, Phone, FileText } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-darker">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30 animate-grid-move" />
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-darker/50 to-darker" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-neon-green via-neon-cyan to-neon-purple bg-clip-text text-transparent animate-in fade-in slide-in-from-left duration-700">
                Satyam Raj
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-gray-300 animate-in fade-in slide-in-from-left duration-700 delay-100">
                Data Scientist & AI Engineer
              </p>
              <p className="text-gray-400 text-lg max-w-lg animate-in fade-in slide-in-from-left duration-700 delay-200">
                Transforming data into actionable insights through advanced analytics, 
                Generative AI, and NLP. Building LLM-powered applications that solve real-world problems.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 animate-in fade-in slide-in-from-left duration-700 delay-300">
              <div className="text-center p-4 bg-neon-green/5 border border-neon-green/20 rounded-lg hover:bg-neon-green/10 transition-all duration-300">
                <div className="text-3xl font-bold text-neon-green">8.88</div>
                <div className="text-sm text-gray-400 mt-1">CGPA</div>
              </div>
              <div className="text-center p-4 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg hover:bg-neon-cyan/10 transition-all duration-300">
                <div className="text-3xl font-bold text-neon-cyan">Top 10</div>
                <div className="text-sm text-gray-400 mt-1">SIH 2025</div>
              </div>
              <div className="text-center p-4 bg-neon-purple/5 border border-neon-purple/20 rounded-lg hover:bg-neon-purple/10 transition-all duration-300">
                <div className="text-3xl font-bold text-neon-purple">3+</div>
                <div className="text-sm text-gray-400 mt-1">Projects</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in slide-in-from-left duration-700 delay-400">
              <a 
                href="#projects"
                className="px-6 py-3 bg-neon-green text-dark font-semibold rounded-lg hover:bg-neon-cyan transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon-green/50"
              >
                View Projects
              </a>
              <a 
                href="#contact"
                className="px-6 py-3 bg-transparent text-neon-green border-2 border-neon-green font-semibold rounded-lg hover:bg-neon-green/10 transition-all duration-300 hover:scale-105"
              >
                Get in Touch
              </a>
              <a 
                href="/Satyam Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-transparent text-neon-purple border-2 border-neon-purple font-semibold rounded-lg hover:bg-neon-purple/10 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2 animate-in fade-in slide-in-from-left duration-700 delay-500">
              <a href="https://github.com/Rajsatyam6428" target="_blank" className="p-3 bg-gray-800/50 hover:bg-neon-green/20 border border-gray-700 hover:border-neon-green rounded-lg transition-all duration-300">
                <Github className="w-5 h-5 text-gray-300" />
              </a>
              <a href="https://linkedin.com/in/satyamraj" target="_blank" className="p-3 bg-gray-800/50 hover:bg-neon-cyan/20 border border-gray-700 hover:border-neon-cyan rounded-lg transition-all duration-300">
                <Linkedin className="w-5 h-5 text-gray-300" />
              </a>
              <a href="mailto:rajsatyam.6428@gmail.com" className="p-3 bg-gray-800/50 hover:bg-neon-purple/20 border border-gray-700 hover:border-neon-purple rounded-lg transition-all duration-300">
                <Mail className="w-5 h-5 text-gray-300" />
              </a>
              <a href="tel:+917766895909" className="p-3 bg-gray-800/50 hover:bg-neon-green/20 border border-gray-700 hover:border-neon-green rounded-lg transition-all duration-300">
                <Phone className="w-5 h-5 text-gray-300" />
              </a>
            </div>
          </div>

          {/* Right: 3D Spline Scene */}
          <div className="animate-in fade-in slide-in-from-right duration-700 delay-300">
            <Card className="h-[500px] md:h-[600px] bg-black/50 backdrop-blur-sm border-neon-green/20 relative overflow-hidden hover:border-neon-green/40 transition-all duration-500">
              <Spotlight
                size={300}
                className="top-0 left-0"
              />
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
