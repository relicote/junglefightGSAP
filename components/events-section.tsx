"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { CalendarDays, MapPin } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Jungle FC 128",
    subtitle: "A Selva Chama",
    date: "15 Mar 2026",
    location: "Ginasio do Ibirapuera, SP",
    image: "/images/event-arena.jpg",
    status: "Proximo Evento" as const,
  },
  {
    id: 2,
    title: "Jungle FC 127",
    subtitle: "Instinto Selvagem",
    date: "08 Fev 2026",
    location: "Arena Carioca, RJ",
    image: "/images/fight-action.jpg",
    status: "Encerrado" as const,
  },
  {
    id: 3,
    title: "Jungle FC 126",
    subtitle: "Lei da Selva",
    date: "12 Jan 2026",
    location: "Centro de Convencoes, BH",
    image: "/images/hero-fighter.jpg",
    status: "Encerrado" as const,
  },
]

export function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(ScrollTrigger)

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
              end: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.children
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, rotateX: 15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              end: "top 40%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }
    }

    initAnimation()
  }, [])

  return (
    <section ref={sectionRef} id="eventos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={headingRef}>
          <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">Proximos Eventos</span>
          <h2 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tighter mt-2 text-foreground">
            2026 Eventos
          </h2>
        </div>

        <div ref={cardsRef} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <article
              key={event.id}
              className="group relative overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-500 fighter-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 text-xs font-sans font-bold uppercase tracking-wider ${
                    event.status === "Proximo Evento"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {event.status}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-sans text-2xl font-bold uppercase tracking-tight text-foreground">
                  {event.title}
                </h3>
                <p className="font-serif text-sm text-primary mt-1 uppercase tracking-wider">
                  {event.subtitle}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <CalendarDays size={14} />
                    <span className="font-serif text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin size={14} />
                    <span className="font-serif text-sm">{event.location}</span>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href="#"
                    className="flex-1 text-center bg-primary text-primary-foreground py-2 text-xs font-sans font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  >
                    {event.status === "Proximo Evento" ? "Ingressos" : "Resultados"}
                  </a>
                  <a
                    href="#"
                    className="flex-1 text-center border border-border text-foreground py-2 text-xs font-sans font-bold uppercase tracking-wider hover:bg-secondary transition-colors"
                  >
                    Detalhes
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
