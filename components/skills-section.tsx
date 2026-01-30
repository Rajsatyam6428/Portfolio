'use client'

import { Card } from "@/components/ui/card"
import { Code2, Brain, Database, Cloud, Award, Wrench } from "lucide-react"

const skillCategories = [
  {
    icon: Code2,
    title: "Languages",
    skills: ["Python", "C/C++", "Java", "ReactJS", "SQL"],
    color: "neon-green"
  },
  {
    icon: Brain,
    title: "AI & ML Frameworks",
    skills: ["PyTorch", "TensorFlow", "HuggingFace", "LangChain", "OpenCV"],
    color: "neon-cyan"
  },
  {
    icon: Database,
    title: "Data Science",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "SciPy"],
    color: "neon-purple"
  },
  {
    icon: Cloud,
    title: "Tools & Platforms",
    skills: ["Docker", "Kubernetes", "MLflow", "MySQL", "Neo4j", "Postman"],
    color: "neon-green"
  },
  {
    icon: Wrench,
    title: "Specializations",
    skills: ["NLP", "LLMs", "RAG", "Agentic AI", "Deep Learning", "MLOps"],
    color: "neon-cyan"
  },
  {
    icon: Award,
    title: "Certifications",
    skills: ["Oracle Cloud Data Science", "IBM Data Science 101"],
    color: "neon-purple"
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-dark">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20 animate-grid-move" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-neon-green">&lt;</span>
            Technical Arsenal
            <span className="text-neon-green">/&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent, data-driven solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card 
                key={index}
                className="group bg-gray-900/50 backdrop-blur-sm border-gray-700/50 hover:border-${category.color}/50 transition-all duration-500 overflow-hidden"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="p-6 space-y-4">
                  {/* Icon and Title */}
                  <div className="flex items-center gap-3">
                    <div className={`p-3 bg-${category.color}/10 border border-${category.color}/30 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-6 h-6 text-${category.color}`} />
                    </div>
                    <h3 className={`text-xl font-bold text-${category.color}`}>
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span 
                        key={i}
                        className={`px-3 py-1.5 bg-${category.color}/5 border border-${category.color}/20 text-gray-300 text-sm rounded-md hover:bg-${category.color}/10 hover:text-${category.color} hover:scale-105 transition-all duration-300 cursor-default`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
