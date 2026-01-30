'use client'

import { Card } from "@/components/ui/card"
import { Mail, Phone, Github, Linkedin } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "rajsatyam.6428@gmail.com",
    href: "mailto:rajsatyam.6428@gmail.com",
    color: "neon-green"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 7766895909",
    href: "tel:+917766895909",
    color: "neon-cyan"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    value: "Connect professionally",
    href: "https://linkedin.com/in/satyamraj",
    color: "neon-purple"
  },
  {
    icon: Github,
    title: "GitHub",
    value: "View my code",
    href: "https://github.com/Rajsatyam6428",
    color: "neon-green"
  }
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-dark">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20 animate-grid-move" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-neon-green">&lt;</span>
            Let's Connect
            <span className="text-neon-green">/&gt;</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Open to opportunities, collaborations, and interesting conversations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <a
                key={index}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group"
              >
                <Card className="h-full bg-gray-900/50 backdrop-blur-sm border-gray-700/50 hover:border-${method.color}/50 transition-all duration-500 p-6 text-center group-hover:scale-105 group-hover:rotate-1">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-${method.color}/10 border border-${method.color}/30 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 text-${method.color} group-hover:rotate-12 transition-transform duration-300`} />
                  </div>
                  <h3 className={`text-xl font-bold text-${method.color} mb-2`}>
                    {method.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {method.value}
                  </p>
                </Card>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
