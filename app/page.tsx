"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Sparkles, Rocket } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ExperienceSection } from "@/components/experience-section"
import { BackgroundElements } from "@/components/background-elements"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const skills = [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Redux",
    "Redux-Saga",
    "Redux-Toolkit",
    "React Native",
    "MicroFrontends",
    "Module Federation",
    "Spring Boot",
    "Node.js",
    "Express",
    "HTML/CSS",
    "jQuery",
    "Unit Testing",
    "Jest",
    "Storybook",
    "Microservices",
    "REST API",
    "OAuth",
    "JWT",
    "Keycloak",
    "CI/CD",
    "GitHub Actions",
    "Azure DevOps",
    "Jenkins",
    "Docker",
    "SonarQube",
    "Webpack",
    "PostgreSQL",
    "Oracle",
  ]

  const projects = [
    {
      title: "QuickApply Business Banking",
      description:
        "Executed a rule-driven journey with prefilled fields based on customer's KYC documents. Integrated OCR and EFR SDKs into onboarding, resulting in a 60% reduction in account opening TAT.",
      image: "/placeholder.svg?height=200&width=300",
      technologies: ["React", "Redux-Saga", "Material UI", "Spring Boot", "Oracle", "Google Analytics"],
      github: "#",
      live: "https://quickapply.rakbank.ae/digitalbank",
    },
    {
      title: "LIS.analytics: Live Performance Monitoring",
      description:
        "Real-time visualization of production data with custom dashboard featuring drag-and-drop capabilities and SVG rendering for comprehensive performance monitoring.",
      image: "/placeholder.svg?height=200&width=300",
      technologies: ["React", "Redux-Toolkit", "Chart.js", "Custom Drag & Drop", "SVG"],
      github: "#",
      live: "https://www.lisec.com/solutions/software/detail/data-insight/lisanalytics",
    },
    {
      title: "LIS.dispatch",
      description:
        "Innovative delivery logistics solution that digitally maps the entire process of delivery planning and delivery with optimized routing and real-time tracking.",
      image: "/placeholder.svg?height=200&width=300",
      technologies: ["React", "Redux-Toolkit", "Google Maps API", "Custom Drag & Drop"],
      github: "#",
      live: "https://blog.lisec.com/lis-dispatch",
    }
  ]

  return (
    <div className="min-h-screen bg-background relative">
      <BackgroundElements />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-primary/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold gradient-text">Portfolio</div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <Link href="#home" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#experience" className="text-foreground hover:text-primary transition-colors">
                Experience
              </Link>
              <Link href="#projects" className="text-foreground hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-primary/20">
              <div className="flex flex-col space-y-4">
                <Link href="#home" className="text-foreground hover:text-primary transition-colors">
                  Home
                </Link>
                <Link href="#about" className="text-foreground hover:text-primary transition-colors">
                  About
                </Link>
                <Link href="#experience" className="text-foreground hover:text-primary transition-colors">
                  Experience
                </Link>
                <Link href="#projects" className="text-foreground hover:text-primary transition-colors">
                  Projects
                </Link>
                <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 hero-pattern relative">
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center py-20">
            <div className="mb-8">
              <div className="relative inline-block">
                <Image
                  src="/ME.jpeg?height=150&width=150"
                  alt="Profile"
                  width={150}
                  height={150}
                  className="rounded-full mx-auto mb-8 border-4 border-primary/50 animate-pulse-glow"
                />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center animate-bounce">
                  <Sparkles className="h-4 w-4 text-background" />
                </div>
              </div>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Shyam Kumar</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Lead Engineer with 8+ years in frontend and backend development, specializing in React, React Native, and
              scalable microfrontend architectures
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-blue-500 hover:from-primary/80 hover:to-blue-500/80 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="#projects" className="flex items-center gap-2">
                  <Rocket className="h-4 w-4" />
                  View My Work
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 bg-transparent"
                asChild
              >
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 gradient-bg relative">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Code className="h-8 w-8 text-primary" />
              <h2 className="text-3xl sm:text-4xl font-bold gradient-text">About Me</h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Results-driven developer with 8+ years in frontend and backend development. Proficient in React, React
              Native, JavaScript, TypeScript, Spring Boot, and microfrontends. Experienced in Agile teams, stakeholder
              collaboration, and AI- driven development to enhance code quality, accelerate delivery, and drive
              innovative software solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Card className="card-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">My Journey</h3>
                <p className="text-muted-foreground mb-6">
                  Currently serving as Lead Engineer at RAKBANK, leading a team of five on scalable React and React
                  Native projects. With 8+ years of experience spanning from CMS development to modern microfrontend
                  architectures, I've consistently delivered innovative solutions that drive business value. My
                  expertise includes implementing AI-driven development practices, establishing coding standards, and
                  mentoring teams to achieve excellence in software delivery.
                </p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/50 hover:bg-primary/10 bg-transparent"
                    asChild
                  >
                    <Link href="https://github.com/loop-infinitly94" className="flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      GitHub
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-primary/50 hover:bg-primary/10 bg-transparent"
                    asChild
                  >
                    <Link href="https://www.linkedin.com/in/shyam-kumar94" className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="card-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 gradient-text">Skills & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="text-sm py-1 px-3 bg-primary/20 text-primary border-primary/30 hover:bg-primary/30 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <ExperienceSection />

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 gradient-bg relative">
        <div className="absolute inset-0 hero-pattern opacity-30" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Here are some of my recent projects that showcase my skills and experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="card-glow overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.05] group"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="gradient-text">{project.title}</span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="hover:bg-primary/20" asChild>
                        <Link href={project.github}>
                          <Github className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button size="sm" variant="ghost" className="hover:bg-primary/20" asChild>
                        <Link href={project.live}>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-primary/30 text-primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              I'm always interested in new opportunities and collaborations. Let's discuss how we can work together!
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="card-glow">
              <CardContent className="p-8">
                <div className="text-center space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2 gradient-text">Let's Connect</h3>
                    <p className="text-muted-foreground">
                      Feel free to reach out for collaborations or just a friendly hello!
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      className="bg-gradient-to-r from-primary to-blue-500 hover:from-primary/80 hover:to-blue-500/80 text-white"
                      asChild
                    >
                      <Link href="mailto:shyamkumar2794@gmail.com" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        shyamkumar2794@gmail.com
                      </Link>
                    </Button>
                    <Button variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent" asChild>
                      <Link href="https://www.linkedin.com/in/shyam-kumar94" className="flex items-center gap-2">
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-primary/20 gradient-bg">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">© 2024 Shyam Kumar. Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  )
}
