"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const highlights = [
  { text: "NOCAUTE BRUTAL", subtext: "JFC 127 - Round 1" },
  { text: "FINALIZACAO RELAMPAGO", subtext: "JFC 126 - Round 2" },
  { text: "LUTA DO ANO", subtext: "JFC 125 - Decisao Unanime" },
  { text: "REVELACAO DA NOITE", subtext: "JFC 124 - Nocaute Tecnico" },
]

export function HighlightReel() {
  const sectionRef = useRef<HTMLElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(ScrollTrigger)

      // Infinite marquee
      if (marqueeRef.current) {
        const marqueeWidth = marqueeRef.current.scrollWidth / 2
        gsap.to(marqueeRef.current, {
          x: -marqueeWidth,
          duration: 20,
          ease: "none",
          repeat: -1,
        })
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { x: -100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }

      // Parallax on highlight image
      if (cardsRef.current) {
        const cards = cardsRef.current.children
        gsap.fromTo(
          cards,
          { x: 100, opacity: 0, rotateY: 15 },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }
    }

    initAnimation()
  }, [])

  const marqueeTexts = ["JUNGLE FC", "ONDE NASCEM OS CAMPEOES", "MMA", "A SELVA CHAMA", "FIGHT NIGHT"]
  const repeatedTexts = [...marqueeTexts, ...marqueeTexts, ...marqueeTexts]

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Scrolling marquee */}
      <div className="overflow-hidden mb-16">
        <div ref={marqueeRef} className="flex items-center gap-8 whitespace-nowrap">
          {repeatedTexts.map((text, i) => (
            <span
              key={i}
              className="font-sans text-6xl sm:text-8xl font-black uppercase tracking-tighter text-foreground/5 shrink-0"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div ref={headingRef}>
          <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">Destaques</span>
          <h2 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tighter mt-2 text-foreground">
            Melhores Momentos
          </h2>
        </div>

        <div ref={cardsRef} className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden bg-card border border-border hover:border-primary/40 transition-all duration-500"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={i % 2 === 0 ? "/images/fight-action.jpg" : "/images/event-arena.jpg"}
                  alt={item.text}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/60 group-hover:bg-background/40 transition-colors" />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="ml-1 text-primary-foreground">
                      <path d="M5 3L17 10L5 17V3Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-sans text-sm sm:text-base font-bold uppercase tracking-tight text-foreground">
                  {item.text}
                </h3>
                <p className="font-serif text-xs text-muted-foreground mt-1">{item.subtext}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
