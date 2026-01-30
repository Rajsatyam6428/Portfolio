'use client'

import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Data Analyst Intern",
    company: "Elevate Labs",
    period: "Jun 2025 – Jul 2025",
    highlights: [
      "Improved data quality by 40% through comprehensive data cleaning, preprocessing, and validation workflows",
      "Performed EDA using Python (Pandas, NumPy, Matplotlib, Seaborn) and Excel",
      "Enabled 30% faster insights and 100% better data visibility through advanced analytics"
    ]
  },
  {
    title: "Human Resource Intern & Campus Ambassador",
    company: "Devtown",
    period: "May 2024 – Jul 2024",
    highlights: [
      "Improved recruitment and intern communication workflows by approximately 25%",
      "Increased campus outreach and student participation by around 30%",
      "Coordinated events and managed stakeholder communications"
    ]
  }
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden bg-darker">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-neon-green">&lt;</span>
            Experience
            <span className="text-neon-green">/&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Professional journey in data analytics and technology
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-green via-neon-cyan to-neon-purple" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="relative pl-8 md:pl-20 group"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-8 top-2 -translate-x-1/2 w-4 h-4 bg-neon-green rounded-full border-4 border-darker shadow-lg shadow-neon-green/50 group-hover:scale-125 transition-transform duration-300" />

                {/* Content Card */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-lg p-6 hover:border-neon-green/50 transition-all duration-500 hover:transform hover:translate-x-2">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-neon-green flex items-center gap-2">
                        <Briefcase className="w-5 h-5" />
                        {exp.title}
                      </h3>
                      <p className="text-lg text-white mt-1">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <span className="text-neon-green mt-1 flex-shrink-0">→</span>
                        <span className="text-sm md:text-base">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
