"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-gray-100 rounded-full px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-foreground hover:text-accent transition-colors"
          >

            <div className="w-7 h-7 bg-foreground rounded-full flex items-center justify-center overflow-hidden">
              <img src="/instancesys1.png" alt="logo" className="w-full h-full object-cover" />
            </div>
            
            <span className="hidden sm:inline">Instancesys</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/services"
              className={`text-sm font-medium transition-colors ${
                isActive("/services") ? "text-foreground font-semibold" : "text-gray-600 hover:text-foreground"
              }`}
            >
              Services
            </Link>
            <Link
              href="/work"
              className={`text-sm font-medium transition-colors ${
                isActive("/work") ? "text-foreground font-semibold" : "text-gray-600 hover:text-foreground"
              }`}
            >
              Work
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors ${
                isActive("/about") ? "text-foreground font-semibold" : "text-gray-600 hover:text-foreground"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`text-sm font-medium transition-colors ${
                isActive("/contact") ? "text-foreground font-semibold" : "text-gray-600 hover:text-foreground"
              }`}
            >
              Contact
            </Link>
          </div>

          <Link href="/contact">
            <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 text-sm font-medium">
              Get a Quote
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
