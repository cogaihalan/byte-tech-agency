"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomepage = pathname === "/"

  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setIsScrolled(scrollPosition > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Giới thiệu", href: "about" },
    { label: "Giải pháp", href: "solutions" },
    { label: "Tại sao chọn chúng tôi", href: "why-us" },
    { label: "Bảng giá", href: "pricing" },
    { label: "Portfolio", href: "portfolio" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-250 ${
        isHomepage ? (isScrolled || isOpen)
          ? "bg-white backdrop-blur-md shadow-md"
          : "bg-transparent"
        : "bg-white backdrop-blur-md shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="text-2xl font-bold bg-linear-to-r from-accent to-primary bg-clip-text text-transparent"
          >
            <Image src="/images/logo.png" alt="BYTE" width={100} height={100} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200
                ${isHomepage ? (isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80") : "text-foreground hover:text-primary"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="contact"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 text-sm font-medium"
            >
              Liên hệ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 transition-colors ${
              isHomepage ? (isScrolled || isOpen ? "text-foreground" : "text-white") : "text-foreground"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0 pb-0"
          }`}
        >
          <div className="space-y-2">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                className={`block px-4 py-2 text-sm font-medium rounded transition-colors ${
                  isScrolled
                    ? "text-foreground hover:bg-secondary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="contact"
              className="block px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors mt-2 text-center text-sm font-medium"
            >
              Liên hệ
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
