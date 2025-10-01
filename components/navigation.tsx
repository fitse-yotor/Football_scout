"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-bold text-xl text-primary" style={{ fontFamily: "var(--font-montserrat)" }}>
            Ethiopian Football Analytics
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="#players" className="text-foreground hover:text-primary transition-colors">
              Players
            </Link>
            <Link href="#analytics" className="text-foreground hover:text-primary transition-colors">
              Analytics
            </Link>
            <Link href="#comparison" className="text-foreground hover:text-primary transition-colors">
              Comparison Tool
            </Link>
            <Link href="#media" className="text-foreground hover:text-primary transition-colors">
              Media
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Join Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link href="#home" className="block text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="#about" className="block text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="#players" className="block text-foreground hover:text-primary transition-colors">
              Players
            </Link>
            <Link href="#analytics" className="block text-foreground hover:text-primary transition-colors">
              Analytics
            </Link>
            <Link href="#comparison" className="block text-foreground hover:text-primary transition-colors">
              Comparison Tool
            </Link>
            <Link href="#media" className="block text-foreground hover:text-primary transition-colors">
              Media
            </Link>
            <Link href="#contact" className="block text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/login">Sign In</Link>
              </Button>
              <Button asChild className="w-full">
                <Link href="/register">Join Now</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
