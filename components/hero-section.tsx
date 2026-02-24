"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

// ── Data do próximo evento: JFC 145 – 28/02/2026 às 20h (BRT = UTC-3) ──
const EVENT_DATE = new Date("2026-02-28T20:00:00-03:00")

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTimeLeft(): TimeLeft {
  const diff = EVENT_DATE.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  const totalSeconds = Math.floor(diff / 1000)
  const days    = Math.floor(totalSeconds / 86400)
  const hours   = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds }
}

function pad(n: number) {
  return String(n).padStart(2, "0")
}

export function HeroSection() {
  const sectionRef   = useRef<HTMLElement>(null)
  const titleRef     = useRef<HTMLHeadingElement>(null)
  const subtitleRef  = useRef<HTMLParagraphElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)
  const overlayRef   = useRef<HTMLDivElement>(null)
  const countdownRef = useRef<HTMLDivElement>(null)

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft)

  // Ticker – atualiza a cada segundo
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  // Animações GSAP de entrada
  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const gsap = gsapModule.gsap

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

      tl.fromTo(
        overlayRef.current,
        { scaleX: 1 },
        { scaleX: 0, duration: 1.2, transformOrigin: "right center" }
      )
      .fromTo(
        titleRef.current,
        { y: 120, opacity: 0, skewY: 8 },
        { y: 0, opacity: 1, skewY: 0, duration: 1 },
        "-=0.6"
      )
      .fromTo(
        subtitleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.5"
      )
      .fromTo(
        countdownRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.3"
      )
      .fromTo(
        ctaRef.current,
        { y: 40, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6 },
        "-=0.3"
      )
    }

    initAnimation()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-fighter.jpg"
          alt="Lutador de MMA em posicao de combate"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>

      {/* Reveal overlay */}
      <div ref={overlayRef} className="absolute inset-0 bg-primary z-10" />

      {/* Noise */}
      <div className="noise-overlay absolute inset-0 z-[2]" />

      {/* Content */}
      <div className="relative z-[3] mx-auto max-w-7xl px-6 text-center">
        <div className="overflow-hidden">
          <h1
            ref={titleRef}
            className="text-6xl sm:text-8xl lg:text-[10rem] font-sans font-black uppercase leading-none tracking-tighter"
          >
            <span className="text-stroke block">Onde Nascem</span>
            <span className="text-foreground block">Os Campeoes</span>
          </h1>
        </div>

        <p
          ref={subtitleRef}
          className="font-serif text-lg sm:text-xl text-muted-foreground mt-6 max-w-2xl mx-auto tracking-wide"
        >
          O Maior Evento de MMA da America Latina
        </p>

        {/* ── Countdown funcional ── */}
        <div ref={countdownRef} className="mt-10">
          <p className="font-serif text-xs uppercase tracking-[0.25em] text-primary mb-4">
            JFC 145 · 28 Fev · Velódromo – Rio de Janeiro
          </p>
          <div className="flex items-center justify-center gap-6 sm:gap-10">
            <CountdownUnit value={pad(timeLeft.days)}    label="Dias"  />
            <span className="text-primary text-3xl font-bold">:</span>
            <CountdownUnit value={pad(timeLeft.hours)}   label="Horas" />
            <span className="text-primary text-3xl font-bold">:</span>
            <CountdownUnit value={pad(timeLeft.minutes)} label="Min"   />
            <span className="text-primary text-3xl font-bold">:</span>
            <CountdownUnit value={pad(timeLeft.seconds)} label="Seg"   />
          </div>
        </div>

        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#card"
            className="bg-primary text-primary-foreground px-10 py-4 font-sans text-lg font-bold uppercase tracking-wider hover:bg-primary/90 transition-all hover:scale-105"
          >
            Ver Card Completo
          </a>
          <a
            href="#ingressos"
            className="border-2 border-foreground text-foreground px-10 py-4 font-sans text-lg font-bold uppercase tracking-wider hover:bg-foreground hover:text-background transition-all"
          >
            Comprar Ingressos
          </a>
        </div>
      </div>

      {/* Bottom diagonal cut */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-background"
        style={{ clipPath: "polygon(0 100%, 100% 40%, 100% 100%)" }}
      />
    </section>
  )
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[3rem]">
      <span className="font-sans text-4xl sm:text-5xl font-black text-foreground tabular-nums">
        {value}
      </span>
      <span className="font-serif text-xs sm:text-sm uppercase tracking-widest text-muted-foreground mt-1">
        {label}
      </span>
    </div>
  )
}
