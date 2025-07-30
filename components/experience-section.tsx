import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Award, Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Lead Engineer",
    company: "RAKBANK",
    location: "Dubai",
    period: "Jan 2024 - Present",
    description:
      "Leading a team of five on scalable React and React Native projects. Skilled in microfrontend architecture, NX, Yarn/PNPM, Spring Boot, and Keycloak-based OIDC/OAuth2.",
    achievements: [
      "Implemented team-wide coding standards and engineering best practices",
      "Integrated SonarQube for code quality checks using shift-left approach",
      "Conducted thorough code reviews for vendor SDKs",
      "Driving AI integration in development processes",
    ],
  },
  {
    title: "Senior Engineer",
    company: "RAKBANK",
    location: "Dubai",
    period: "Apr 2023 - Dec 2023",
    description:
      "Spearheaded the BBG onboarding journey, crafting UIs with React, JavaScript (Redux toolkit/Redux-Saga), and Spring Boot.",
    achievements: [
      "Reduced account opening TAT by 60% through OCR and EFR SDK integration",
      "Executed rule-driven journey with prefilled fields based on KYC documents",
      "Enhanced user-centric design and seamless PO/PM collaboration",
    ],
  },
  {
    title: "Team Lead",
    company: "Lisec Automation FZ LLC",
    location: "Dubai",
    period: "Aug 2021 - Apr 2023",
    description:
      "Frontend Architect translating product requirements into scalable React solutions. Leading development, managing Git workflows, and driving Agile practices.",
    achievements: [
      "Delivered customer solutions through SaaS product platform",
      "Developed custom dashboard with drag-and-drop functionality",
      "Integrated various SDKs and chart libraries",
    ],
  },
]

const awards = [
  {
    title: "Winning Performance Award",
    company: "RAKBANK",
    date: "Jan 2025",
    description:
      "Successfully delivered the customer satisfaction module, enhancing user engagement and feedback collection.",
  },
  {
    title: "Best Performer",
    company: "RAKBANK",
    date: "Mar 2024",
    description:
      "Awarded for successfully revamping the onboarding journey for business banking customers, resulting in improved user experience and streamlined processes.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Briefcase className="h-8 w-8 text-primary" />
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Work Experience</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            8+ years of progressive experience in frontend and backend development
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <Card key={index} className="card-glow hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl text-primary">{exp.title}</CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.company}, {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{exp.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-primary">Key Achievements:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Awards Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold gradient-text mb-8">Recognition & Awards</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {awards.map((award, index) => (
            <Card key={index} className="card-glow border-primary/30 animate-pulse-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Award className="h-5 w-5 text-primary" />
                  <span className="gradient-text">{award.title}</span>
                </CardTitle>
                <CardDescription>
                  {award.company} • {award.date}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{award.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
