import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Satyam Raj - Data Scientist & AI Engineer",
  description: "Portfolio of Satyam Raj, an Applied Data Scientist specializing in Generative AI, NLP, and LLM-powered applications. Building innovative solutions with Python, PyTorch, and modern web technologies.",
  keywords: ["Data Science", "AI", "Machine Learning", "NLP", "LLMs", "Python", "Next.js", "React"],
  authors: [{ name: "Satyam Raj" }],
  openGraph: {
    title: "Satyam Raj - Data Scientist & AI Engineer",
    description: "Applied Data Scientist specializing in Generative AI, NLP, and LLM-powered applications",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.variable} font-mono antialiased`}>
        {children}
      </body>
    </html>
  )
}
