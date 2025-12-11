import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function About() {
  const team = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      bio: "Full-stack developer with 10+ years of experience building scalable web applications.",
      image: "/professional-headshot-man.jpg",
    },
    {
      name: "Sarah Chen",
      role: "Lead Designer",
      bio: "UX/UI specialist passionate about creating beautiful and intuitive user experiences.",
      image: "/professional-headshot-woman.jpg",
    },
    {
      name: "Marcus Williams",
      role: "Mobile Lead",
      bio: "Expert in cross-platform mobile development with a track record of successful app launches.",
      image: "/professional-headshot-man-2.jpg",
    },
    {
      name: "Elena Rodriguez",
      role: "DevOps Engineer",
      bio: "Cloud infrastructure specialist ensuring our applications are secure, fast, and reliable.",
      image: "/professional-headshot-woman-2.jpg",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-6">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">About Instancesys</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              We're a team of passionate developers, designers, and strategists dedicated to building exceptional
              digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Instancesys was founded in 2017 with a simple mission: to help businesses leverage technology to achieve
                their goals. What started as a small team of developers has grown into a full-service digital agency
                serving clients across various industries.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe in building long-term partnerships with our clients, understanding their unique challenges,
                and delivering solutions that drive real business value. Our commitment to quality, innovation, and
                customer success has made us a trusted partner for startups and established companies alike.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Excellence",
                    description: "We strive for excellence in everything we do, from code quality to customer service.",
                  },
                  {
                    title: "Innovation",
                    description: "We stay ahead of the curve, adopting new technologies and best practices.",
                  },
                  {
                    title: "Integrity",
                    description: "We operate with transparency and honesty in all our business relationships.",
                  },
                ].map((value, idx) => (
                  <div key={idx} className="bg-card border border-border rounded-xl p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Talented professionals dedicated to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative h-48 bg-muted overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm text-accent font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center text-balance">Why Choose Instancesys?</h2>

          <div className="space-y-6">
            {[
              {
                title: "Proven Track Record",
                description:
                  "50+ successful projects delivered for clients across various industries. We have the experience and expertise to handle projects of any size.",
              },
              {
                title: "Expert Team",
                description:
                  "Our team consists of experienced developers, designers, and strategists with deep knowledge of modern technologies and best practices.",
              },
              {
                title: "Client-Focused Approach",
                description:
                  "We prioritize understanding your business goals and delivering solutions that drive real value. Your success is our success.",
              },
              {
                title: "Quality & Performance",
                description:
                  "We follow industry best practices and rigorous testing to ensure your applications are fast, secure, and reliable.",
              },
              {
                title: "Ongoing Support",
                description:
                  "We don't just build and leave. We provide ongoing support, maintenance, and optimization to keep your applications running smoothly.",
              },
              {
                title: "Transparent Communication",
                description:
                  "We keep you informed every step of the way with regular updates, clear timelines, and honest assessments of progress.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-accent text-accent-foreground font-bold">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-balance">Let's Work Together</h2>
          <p className="text-lg opacity-90 text-balance">
            Ready to partner with us? Let's discuss your project and how we can help you succeed.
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
