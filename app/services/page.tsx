import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "We build modern, responsive web applications using cutting-edge technologies like Next.js, React, and TypeScript. Our solutions are fast, secure, and scalable.",
      features: [
        "Full-stack web applications",
        "Progressive Web Apps (PWA)",
        "E-commerce platforms",
        "Content management systems",
        "Real-time applications",
        "API development",
      ],
      icon: "🌐",
    },
    {
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that engage users and drive business results. We create intuitive, performant apps for iOS and Android.",
      features: [
        "Native iOS development",
        "Native Android development",
        "Cross-platform apps",
        "App store optimization",
        "Push notifications",
        "Offline functionality",
      ],
      icon: "📱",
    },
    {
      title: "Automation & Integration",
      description:
        "Streamline your workflows with intelligent automation solutions. We integrate your systems, automate repetitive tasks, and save you time and money.",
      features: [
        "Workflow automation",
        "API integrations",
        "Data synchronization",
        "Business process automation",
        "Custom scripts",
        "System monitoring",
      ],
      icon: "⚙️",
    },
    {
      title: "UI/UX Design",
      description:
        "Beautiful, user-centered design that converts. We create interfaces that are not only visually stunning but also intuitive and accessible.",
      features: [
        "User research",
        "Wireframing & prototyping",
        "Visual design",
        "Interaction design",
        "Accessibility audits",
        "Design systems",
      ],
      icon: "🎨",
    },
    {
      title: "Consulting & Strategy",
      description:
        "Expert guidance on technology choices, architecture, and best practices. We help you make informed decisions for your digital transformation.",
      features: [
        "Technology assessment",
        "Architecture planning",
        "Performance optimization",
        "Security audits",
        "Team training",
        "Code reviews",
      ],
      icon: "💡",
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing support to keep your applications running smoothly. We provide monitoring, updates, bug fixes, and performance optimization.",
      features: [
        "24/7 monitoring",
        "Bug fixes & patches",
        "Performance optimization",
        "Security updates",
        "Backup & recovery",
        "Technical support",
      ],
      icon: "🛠️",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive digital solutions tailored to your business needs. From web development to automation, we've
              got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                <div className="space-y-2 flex-1">
                  <p className="text-sm font-semibold text-foreground">Key Features:</p>
                  <ul className="space-y-1">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">→</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              We follow a proven methodology to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", description: "We understand your goals, challenges, and requirements" },
              { step: "02", title: "Planning", description: "We create a detailed roadmap and technical architecture" },
              {
                step: "03",
                title: "Development",
                description: "We build your solution with quality and best practices",
              },
              { step: "04", title: "Launch", description: "We deploy and support your application in production" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-accent mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">Ready to Get Started?</h2>
          <p className="text-lg opacity-90 text-balance">
            Let's discuss which services are right for your project and how we can help you succeed.
          </p>
          <Link href="/contact">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8 py-6 text-base font-medium">
              Schedule a Consultation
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
