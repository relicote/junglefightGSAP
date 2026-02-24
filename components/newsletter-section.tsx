"use client"

import { useEffect, useRef, useState } from "react"

export function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState("")

  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(ScrollTrigger)

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: contentRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }
    }

    initAnimation()
  }, [])

  return (
    <section ref={sectionRef} id="contato" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={contentRef}
          className="relative bg-card border border-border p-8 sm:p-16 overflow-hidden"
        >
          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary" />

          <div className="max-w-xl mx-auto text-center">
            <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">
              @junglefcoficial
            </span>
            <h2 className="font-sans text-3xl sm:text-5xl font-black uppercase tracking-tighter mt-3 text-foreground text-balance">
              Fique por dentro de tudo que rola nessa Selva
            </h2>
            <p className="font-serif text-base text-muted-foreground mt-4">
              Digite seu e-mail e receba novidades sobre eventos, lutadores e muito mais.
            </p>

            <form
              className="mt-8 flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault()
                setEmail("")
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="flex-1 bg-secondary border border-border px-6 py-3 font-serif text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-8 py-3 font-sans text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors shrink-0"
              >
                Inscrever
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
