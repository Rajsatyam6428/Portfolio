'use client'

import { Card } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Saarthi (सारथी)",
    subtitle: "Tourist Safety System",
    date: "November 2025",
    description: "A cutting-edge Tourist Monitoring and Emergency Response System revolutionizing travel safety in India.",
    tags: ["Next.js 14", "React 19", "TypeScript", "Mapbox GL", "Globe.gl", "MongoDB", "Three.js", "Tailwind CSS"],
    highlights: [
      "Built dual-role platform: Interactive 3D globe guide for tourists with one-tap SOS",
      "Implemented real-time geolocation tracking and geofencing alerts for high-risk zones",
      "Developed live heatmaps and zone management tools reducing response time by 40%",
      "Integrated Aadhaar/Passport verification with JWT authentication",
      "Created Android APK prototypes with functional backend integration"
    ],
    github: "https://github.com/Rajsatyam6428/Saarthi",
    gradient: "from-neon-green to-neon-cyan"
  },
  {
    title: "Superstore Sales Analytics",
    subtitle: "Power BI Dashboard",
    date: "June 2024",
    description: "Comprehensive business intelligence dashboard analyzing sales data with interactive visualizations and KPI tracking.",
    tags: ["Power BI", "DAX", "Excel", "Data Cleaning", "Visual Analytics"],
    highlights: [
      "Built interactive Power BI dashboard with time-series analysis and category comparisons",
      "Implemented DAX measures for real-time KPI monitoring with 100% improved visibility",
      "Created dynamic slicers for Region, Segment, and Date filtering",
      "Performed data cleaning reducing inconsistencies by 35%",
      "Delivered insights showing Technology as highest-performing category"
    ],
    github: "https://github.com/Rajsatyam6428/Data-Analytics---Sales-Dashboard-design-",
    gradient: "from-neon-cyan to-neon-purple"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-darker">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-neon-green">&lt;</span>
            Featured Projects
            <span className="text-neon-green">/&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Showcasing impactful projects in data science, AI, and web development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border-gray-700/50 hover:border-neon-green/50 transition-all duration-500 overflow-hidden"
            >
              {/* Top gradient bar */}
              <div className={`h-1 bg-gradient-to-r ${project.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              
              <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-2xl font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">{project.subtitle}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{project.date}</span>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs rounded-md hover:bg-blue-500/20 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-neon-green mt-1 flex-shrink-0">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Button */}
                <div className="pt-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-neon-green/10 border border-neon-green/30 text-neon-green rounded-lg hover:bg-neon-green/20 hover:border-neon-green transition-all duration-300 group/btn"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm font-medium">View on GitHub</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
