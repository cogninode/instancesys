import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
                  Modern Software Solutions
                </div>
                <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight text-balance">
                  Build Your Digital Future
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                  We craft beautiful, scalable web applications, mobile apps, and automation solutions that drive growth
                  for startups and SMEs.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base font-medium">
                    Get a Quote
                  </Button>
                </Link>
                <Link href="/work">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-medium border-2 border-foreground hover:bg-foreground hover:text-background bg-transparent"
                  >
                    View Work
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Visual - Replaced placeholder with modern isometric illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full h-full min-h-96 flex items-center justify-center">
                {/* Subtle animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-accent/5 rounded-3xl blur-3xl animate-pulse"></div>

                {/* Image container with modern styling */}
                <div className="relative z-10 w-full max-w-md">
                  <div className="relative group">
                    {/* Floating shadow effect */}
                    <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Image with subtle border and shadow */}
                    {/* <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-accent/10"> */}
                    <div className="relative backdrop-blur-none rounded-3xl p-6 shadow-2xl border border-accent/10">
                      <Image
                        src="/hero.png"
                        alt="Software development illustration"
                        width={400}
                        height={400}
                        className="w-full h-auto drop-shadow-lg"
                        priority
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">What We Offer</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                description:
                  "Modern, responsive web applications built with cutting-edge technologies. Fast, secure, and scalable.",
                icon: "🌐",
              },
              {
                title: "Mobile Apps",
                description:
                  "Native and cross-platform mobile applications that engage users and drive business results.",
                icon: "📱",
              },
              {
                title: "Automation",
                description:
                  "Streamline your workflows with intelligent automation solutions that save time and reduce costs.",
                icon: "⚙️",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button
                variant="outline"
                className="rounded-full px-8 py-6 text-base font-medium border-2 border-foreground hover:bg-foreground hover:text-background bg-transparent"
              >
                Explore All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Instancesys transformed our business with a beautiful, fast web application. Their team was professional and responsive throughout.",
                author: "Sarah Chen",
                role: "CEO, TechCorp",
              },
              {
                quote:
                  "The mobile app they built exceeded our expectations. It's intuitive, performant, and our users love it.",
                author: "Marcus Johnson",
                role: "Founder, StartupHub",
              },
              {
                quote:
                  "Their automation solution saved us hundreds of hours per month. Highly recommended for any growing business.",
                author: "Elena Rodriguez",
                role: "Operations Lead, GrowthCo",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-card border border-border rounded-2xl p-8 space-y-4">
                <p className="text-foreground italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="pt-4 border-t border-border">
                  <p className="font-bold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">Ready to Start Your Project?</h2>
          <p className="text-lg opacity-90 text-balance">
            Let's discuss how we can help you achieve your business goals with modern technology solutions.
          </p>
          <Link href="/contact">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-8 py-6 text-base font-medium">
              Get in Touch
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
