import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Work() {
  const projects = [
    {
      title: "TechCorp Platform",
      category: "Web Development",
      description:
        "A comprehensive SaaS platform for enterprise resource planning. Built with Next.js, featuring real-time collaboration and advanced analytics.",
      image: "/enterprise-saas-dashboard.jpg",
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    },
    {
      title: "StartupHub Mobile App",
      category: "Mobile Development",
      description:
        "Cross-platform mobile app connecting entrepreneurs with investors. Features include profile management, pitch presentations, and messaging.",
      image: "/mobile-app-interface.jpg",
      tags: ["React Native", "Firebase", "Stripe"],
    },
    {
      title: "InnovateLabs Automation",
      category: "Automation",
      description:
        "Automated workflow system that reduced manual processes by 80%. Integrated with existing tools and databases for seamless operation.",
      image: "/workflow-automation-dashboard.jpg",
      tags: ["Node.js", "Python", "AWS", "Zapier"],
    },
    {
      title: "GrowthCo E-commerce",
      category: "Web Development",
      description:
        "Full-featured e-commerce platform with inventory management, payment processing, and customer analytics. Handles 10k+ daily transactions.",
      image: "/ecommerce-store-interface.jpg",
      tags: ["Next.js", "Stripe", "PostgreSQL", "Vercel"],
    },
    {
      title: "DesignStudio Portal",
      category: "Web Development",
      description:
        "Client portal for design agency with project management, file sharing, and approval workflows. Improved client satisfaction by 45%.",
      image: "/project-management-portal.jpg",
      tags: ["React", "Node.js", "MongoDB", "AWS S3"],
    },
    {
      title: "HealthTech App",
      category: "Mobile Development",
      description:
        "Healthcare mobile application with appointment scheduling, telemedicine, and patient records. HIPAA compliant and secure.",
      image: "/healthcare-mobile-app.jpg",
      tags: ["Flutter", "Firebase", "HIPAA", "Stripe"],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">Our Work</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore the projects we've built for innovative companies. From concept to launch, we deliver results.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <div className="relative h-48 bg-muted overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tidx) => (
                      <span key={tidx} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50+", label: "Projects Completed" },
              { number: "40+", label: "Happy Clients" },
              { number: "8+", label: "Years Experience" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">Impressed by Our Work?</h2>
          <p className="text-lg opacity-90 text-balance">
            Let's discuss your project and how we can help bring your vision to life.
          </p>
          <Link href="/contact">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8 py-6 text-base font-medium">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">Instancesys</h3>
              <p className="text-sm text-muted-foreground">Modern software solutions for growing businesses.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/services" className="hover:text-accent transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-accent transition-colors">
                    Mobile Apps
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-accent transition-colors">
                    Automation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-accent transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-accent transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 Instancesys. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
