"use client"

import { useEffect, useRef } from "react"
import { Trophy, Users, Calendar, Zap } from "lucide-react"

const stats = [
  { icon: Trophy, value: "128+", label: "Eventos Realizados" },
  { icon: Users, value: "3.000+", label: "Lutadores" },
  { icon: Calendar, value: "20+", label: "Anos de Historia" },
  { icon: Zap, value: "500+", label: "Nocautes" },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(ScrollTrigger)

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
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

      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }

      if (statsRef.current) {
        const items = statsRef.current.children
        gsap.fromTo(
          items,
          { y: 60, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }
    }

    initAnimation()
  }, [])

  return (
    <section ref={sectionRef} id="sobre" className="relative py-24 sm:py-32 bg-secondary/30 overflow-hidden">
      {/* Large background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-sans text-[20rem] sm:text-[30rem] font-black uppercase text-foreground/[0.02] leading-none whitespace-nowrap">
          JFC
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div ref={headingRef}>
            <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">Sobre Nos</span>
            <h2 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tighter mt-2 text-foreground">
              A Selva<br />do MMA
            </h2>
          </div>

          <div ref={textRef} className="mt-8">
            <p className="font-serif text-lg leading-relaxed text-muted-foreground">
              O Jungle Fight e o maior evento de MMA da America Latina, 
              sendo responsavel por revelar grandes talentos para o cenario mundial das artes marciais mistas. 
              Com mais de 20 anos de historia, ja formamos centenas de campeoes que hoje 
              brilham nos maiores eventos do mundo.
            </p>
            <p className="font-serif text-lg leading-relaxed text-muted-foreground mt-4">
              Nascemos na selva, onde so os mais fortes sobrevivem. 
              Aqui, cada luta e uma batalha pela sobrevivencia e pela gloria.
            </p>
          </div>
        </div>

        <div ref={statsRef} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center p-6 sm:p-8 bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <Icon size={28} className="text-primary mb-4" />
                <span className="font-sans text-4xl sm:text-5xl font-black text-foreground">{stat.value}</span>
                <span className="font-serif text-xs sm:text-sm uppercase tracking-wider text-muted-foreground mt-2 text-center">
                  {stat.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
