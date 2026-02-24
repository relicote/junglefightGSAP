"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Eventos", href: "#eventos" },
  { label: "Lutadores", href: "#lutadores" },
  { label: "Card", href: "#card" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl font-sans font-bold tracking-tighter text-primary uppercase">
            Jungle
          </span>
          <span className="text-2xl font-sans font-bold tracking-tighter text-foreground uppercase">
            FC
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="animated-underline font-serif text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#ingressos"
            className="bg-primary text-primary-foreground px-6 py-2 text-sm font-sans font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            Ingressos
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
          <div className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-serif text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ingressos"
              className="bg-primary text-primary-foreground px-6 py-2 text-sm font-sans font-bold uppercase tracking-wider text-center hover:bg-primary/90 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Ingressos
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
