"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

// ──────────────────────────────────────────────
// Dados reais do Jungle Fight 145 (JFC 145 – 28/02/2026)
// Recordes & stats baseados no Tapology/Sherdog (fev/2026)
// ──────────────────────────────────────────────
const fights = [
  {
    id: 1,
    isMain: true,
    category: "Main Event – Cinturão Peso Leve",
    fighter1: {
      name: "Marcelo Medeiros",
      nickname: "Campeão",
      record: "7-1-0",
      image: "/images/real/marcelo-medeiros.jpg",
      country: "BRA",
      city: "São Paulo, SP",
      stats: {
        wins: 7,
        losses: 1,
        draws: 0,
        byKO: 2,
        bySub: 3,
        byDec: 2,
      },
      lastResult: "W – Arcangelo Oliveira (Decisão Unânime, JFC 141)",
      highlight: "Campeão do Fight do Milhão 2025 · R$ 500 mil",
    },
    fighter2: {
      name: "Arcangelo 'Anjo' Oliveira",
      nickname: "Caboclo Voador",
      record: "14-5-0",
      image: "/images/real/arcangelo-oliveira.jpg",
      country: "BRA",
      city: "Manaus, AM",
      stats: {
        wins: 14,
        losses: 5,
        draws: 0,
        byKO: 5,
        bySub: 6,
        byDec: 3,
      },
      lastResult: "L – Marcelo Medeiros (Decisão Unânime, JFC 141)",
      highlight: "Ex-campeão peso leve JFC · 6 finalizações na carreira",
    },
  },
  {
    id: 2,
    isMain: false,
    category: "Co-Main Event – Cinturão Peso Mosca Feminino",
    fighter1: {
      name: "Leidiane Fernandes",
      nickname: "Rainha da Selva",
      record: "7-2-0",
      image: "/images/real/leidiane-fernandes.jpg",
      country: "BRA",
      city: "Rio de Janeiro, RJ",
      stats: null,
      lastResult: "W – Brena Cardozo (KO R3, JFC 141)",
      highlight: "Campeã do Fight do Milhão 2025",
    },
    fighter2: {
      name: "Brena Cardozo",
      nickname: "Guerreira",
      record: "11-5-0",
      image: "/images/real/brena-cardozo.jpg",
      country: "BRA",
      city: "Itaboraí, RJ",
      stats: null,
      lastResult: "L – Leidiane Fernandes (KO R3, JFC 141)",
      highlight: "#7 P4P feminino do Brasil (Tapology)",
    },
  },
  {
    id: 3,
    isMain: false,
    category: "Peso Pena",
    fighter1: {
      name: "Carlos 'Mistoca' Alexandre",
      nickname: "Mister M",
      record: "22-6-0",
      image: "/images/real/carlos-mistoca.jpg",
      country: "BRA",
      city: "Brasília, DF",
      stats: null,
      lastResult: "L – Marcelo Medeiros (Decisão, JFC 139)",
      highlight: "Ex-campeão peso leve e peso pena JFC",
    },
    fighter2: {
      name: "Emerson Apache",
      nickname: "Apache",
      record: "10-3-0",
      image: "/images/real/emerson-apache.jpg",
      country: "BRA",
      city: "Brasília, DF",
      stats: null,
      lastResult: "W – Ygor Bueno (Decisão, JFC 141)",
      highlight: "3 vitórias consecutivas em 2025",
    },
  },
  {
    id: 4,
    isMain: false,
    category: "Peso Galo Feminino",
    fighter1: {
      name: "Layze Cerqueira",
      nickname: "Pantera",
      record: "9-3-0",
      image: "/images/real/layze-cerqueira.jpg",
      country: "BRA",
      city: "Salvador, BA",
      stats: null,
      lastResult: "W – Fernanda Barbosa (Decisão, JFC 138)",
      highlight: "Especialista em grappling · faixa preta de BJJ",
    },
    fighter2: {
      name: "Raiane Vinuto",
      nickname: "Guerreira",
      record: "7-2-0",
      image: "/images/real/raiane-vinuto.jpg",
      country: "BRA",
      city: "Brasília, DF",
      stats: null,
      lastResult: "W – Laura Fontoura (Decisão, JFC 139)",
      highlight: "Em sequência de 3 vitórias",
    },
  },
]

export function FightCardSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const headingRef  = useRef<HTMLDivElement>(null)
  const fightRefs   = useRef<(HTMLDivElement | null)[]>([])
  const [expanded, setExpanded] = useState<number | null>(null)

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
            x: 0, opacity: 1, duration: 0.8,
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      }

      fightRefs.current.forEach((fightEl) => {
        if (!fightEl) return
        const fighterLeft = fightEl.querySelector(".fighter-left")
        const fighterRight = fightEl.querySelector(".fighter-right")
        const vsElement = fightEl.querySelector(".vs-badge")

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: fightEl,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        })

        tl.fromTo(
          fighterLeft,
          { x: -120, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
        )
          .fromTo(
            fighterRight,
            { x: 120, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.5"
          )
          .fromTo(
            vsElement,
            { scale: 0, rotation: -180, opacity: 0 },
            { scale: 1, rotation: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
            "-=0.3"
          )
      })
    }

    initAnimation()
  }, [])

  return (
    <section ref={sectionRef} id="card" className="relative py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={headingRef}>
          <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">
            Jungle FC 145 · 28 Fev 2026
          </span>
          <h2 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tighter mt-2 text-foreground">
            Fight Card
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          {fights.map((fight, index) => (
            <div key={fight.id}>
              {/* ── Card principal da luta ── */}
              <div
                ref={(el) => { fightRefs.current[index] = el }}
                className={`relative flex items-center justify-between overflow-hidden cursor-pointer ${
                  fight.isMain
                    ? "bg-card border-2 border-primary p-6 sm:p-8 glow-border"
                    : "bg-card border border-border p-4 sm:p-6 hover:border-primary/30 transition-colors"
                }`}
                onClick={() => setExpanded(expanded === fight.id ? null : fight.id)}
              >
                {fight.isMain && (
                  <div className="absolute top-0 left-0 bg-primary px-3 py-1">
                    <span className="text-primary-foreground text-[10px] font-sans font-bold uppercase tracking-wider">
                      Main Event
                    </span>
                  </div>
                )}

                {/* Fighter 1 */}
                <div className="fighter-left flex items-center gap-3 sm:gap-6 flex-1">
                  <div className="relative w-14 h-14 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-full border-2 border-border">
                    <Image src={fight.fighter1.image} alt={fight.fighter1.name} fill className="object-cover" />
                  </div>
                  <div className="text-left">
                    <h3 className={`font-sans font-bold uppercase tracking-tight text-foreground ${
                      fight.isMain ? "text-lg sm:text-2xl" : "text-sm sm:text-lg"
                    }`}>
                      {fight.fighter1.name}
                    </h3>
                    <span className="font-serif text-xs sm:text-sm text-primary font-semibold">
                      {fight.fighter1.record}
                    </span>
                    <p className="font-serif text-[10px] text-muted-foreground hidden sm:block mt-0.5">
                      {fight.fighter1.city}
                    </p>
                  </div>
                </div>

                {/* VS Badge */}
                <div className="vs-badge shrink-0 mx-2 sm:mx-6 flex flex-col items-center gap-1">
                  <div className={`flex items-center justify-center bg-primary rounded-full ${
                    fight.isMain ? "w-14 h-14 sm:w-16 sm:h-16" : "w-10 h-10 sm:w-12 sm:h-12"
                  }`}>
                    <span className={`font-sans font-black text-primary-foreground ${
                      fight.isMain ? "text-lg sm:text-xl" : "text-xs sm:text-sm"
                    }`}>
                      VS
                    </span>
                  </div>
                  <span className="text-muted-foreground text-[10px] font-serif">
                    {expanded === fight.id ? "▲" : "▼"}
                  </span>
                </div>

                {/* Fighter 2 */}
                <div className="fighter-right flex items-center gap-3 sm:gap-6 flex-1 justify-end">
                  <div className="text-right">
                    <h3 className={`font-sans font-bold uppercase tracking-tight text-foreground ${
                      fight.isMain ? "text-lg sm:text-2xl" : "text-sm sm:text-lg"
                    }`}>
                      {fight.fighter2.name}
                    </h3>
                    <span className="font-serif text-xs sm:text-sm text-primary font-semibold">
                      {fight.fighter2.record}
                    </span>
                    <p className="font-serif text-[10px] text-muted-foreground hidden sm:block mt-0.5">
                      {fight.fighter2.city}
                    </p>
                  </div>
                  <div className="relative w-14 h-14 sm:w-20 sm:h-20 shrink-0 overflow-hidden rounded-full border-2 border-border">
                    <Image src={fight.fighter2.image} alt={fight.fighter2.name} fill className="object-cover" />
                  </div>
                </div>

                {/* Category label */}
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-serif text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                  {fight.category}
                </span>
              </div>

              {/* ── Painel expandido com stats ── */}
              {expanded === fight.id && (
                <div className="bg-card/80 border border-primary/20 border-t-0 p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 animate-in fade-in duration-300">
                  <FighterStats fighter={fight.fighter1} />
                  <FighterStats fighter={fight.fighter2} align="right" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Nota de fonte */}
        <p className="mt-6 font-serif text-xs text-muted-foreground/50 text-right">
          Records & stats: Tapology / Sherdog (fev 2026) · Card sujeito a alterações
        </p>
      </div>
    </section>
  )
}

// ── Componente de stats do lutador ──
interface FighterData {
  name: string
  nickname?: string
  record: string
  city?: string
  stats?: {
    wins: number
    losses: number
    draws: number
    byKO: number
    bySub: number
    byDec: number
  } | null
  lastResult?: string
  highlight?: string
}

function FighterStats({ fighter, align = "left" }: { fighter: FighterData; align?: "left" | "right" }) {
  const isRight = align === "right"
  const [w, l] = fighter.record.split("-").map(Number)
  const total = w + l || 1

  return (
    <div className={`flex flex-col gap-3 ${isRight ? "sm:items-end sm:text-right" : ""}`}>
      <div>
        <h4 className="font-sans font-black uppercase text-foreground text-base">{fighter.name}</h4>
        {fighter.nickname && (
          <p className="font-serif text-xs text-primary italic">"{fighter.nickname}"</p>
        )}
        {fighter.city && (
          <p className="font-serif text-xs text-muted-foreground">{fighter.city}</p>
        )}
      </div>

      {/* Barra vitórias x derrotas */}
      <div className="w-full">
        <div className="flex justify-between text-[10px] font-serif text-muted-foreground mb-1">
          <span>{w}V</span>
          <span>{l}D</span>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${(w / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Mini-stats só para o main event */}
      {fighter.stats && (
        <div className={`flex gap-4 ${isRight ? "sm:justify-end" : ""}`}>
          <StatPill label="KO/TKO" value={fighter.stats.byKO} />
          <StatPill label="Sub"    value={fighter.stats.bySub} />
          <StatPill label="Dec"    value={fighter.stats.byDec} />
        </div>
      )}

      {fighter.lastResult && (
        <p className="font-serif text-[11px] text-muted-foreground">
          <span className="text-primary font-bold">Último: </span>{fighter.lastResult}
        </p>
      )}
      {fighter.highlight && (
        <p className="font-serif text-[11px] text-primary/80 font-medium">{fighter.highlight}</p>
      )}
    </div>
  )
}

function StatPill({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center bg-secondary/60 px-3 py-1.5 rounded">
      <span className="font-sans font-black text-foreground text-lg leading-none">{value}</span>
      <span className="font-serif text-[10px] text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
  )
}
