"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

// ──────────────────────────────────────────────────────────────────
// Lutadores reais do Jungle Fight – JFC 145 (fev 2026)
//
// IMAGENS: Baixe as fotos e salve em /public/images/ com os nomes
// indicados abaixo. Fontes sugeridas:
//   • Sherdog.com/fighter/{nome}
//   • Tapology.com/fightcenter/fighters/{id}-{nome}
//   • Instagram oficial @junglefight / perfil do lutador
// ──────────────────────────────────────────────────────────────────
const fighters = [
  {
    id: 1,
    name: "Marcelo Medeiros",
    nickname: "Campeão",
    category: "Peso Leve",
    record: "7-1-0",
    // Salve como: /public/images/real/marcelo-medeiros.jpg
    // Fonte: https://www.sherdog.com/fighter/Marcelo-Medeiros-397566
    image: "/images/real/marcelo-medeiros.jpg",
    fallback: "/images/fighter-1.jpg",
    country: "BRA",
    city: "Jandira, SP",
    tapologyId: "295868",
    sherdogId: "397566",
    highlight: "Fight do Milhão 2025",
  },
  {
    id: 2,
    name: "Arcangelo Oliveira",
    nickname: "Caboclo Voador",
    category: "Peso Leve",
    record: "13-5-0",
    // Salve como: /public/images/real/arcangelo-oliveira.jpg
    // Fonte: https://www.tapology.com/fightcenter/fighters/215388-arcangelo-oliveira
    image: "/images/real/arcangelo-oliveira.jpg",
    fallback: "/images/fighter-3.jpg",
    country: "BRA",
    city: "Três Rios, RJ",
    tapologyId: "215388",
    sherdogId: "286711",
    highlight: "Ex-campeão JFC peso leve",
  },
  {
    id: 3,
    name: "Leidiane Fernandes",
    nickname: "Rainha da Selva",
    category: "Peso Mosca F.",
    record: "7-2-0",
    // Salve como: /public/images/real/leidiane-fernandes.jpg
    // Fonte: https://www.sherdog.com/fighter/Leidiane-Fernandes-376517
    image: "/images/real/leidiane-fernandes.jpg",
    fallback: "/images/fighter-2.jpg",
    country: "BRA",
    city: "Rio de Janeiro, RJ",
    tapologyId: "271498",
    sherdogId: "376517",
    highlight: "Fight do Milhão 2025",
  },
  {
    id: 4,
    name: "Brena Cardozo",
    nickname: "Guerreira",
    category: "Peso Mosca F.",
    record: "11-5-0",
    // Salve como: /public/images/real/brena-cardozo.jpg
    // Fonte: https://www.tapology.com/fightcenter/fighters/brena-cardozo
    image: "/images/real/brena-cardozo.jpg",
    fallback: "/images/fighter-4.jpg",
    country: "BRA",
    city: "Itaboraí, RJ",
    tapologyId: "brena-cardozo",
    sherdogId: "",
    highlight: "#7 P4P feminino Brasil",
  },
  {
    id: 5,
    name: "Carlos Alexandre",
    nickname: "Mistoca",
    category: "Peso Pena",
    record: "22-6-0",
    // Salve como: /public/images/real/carlos-mistoca.jpg
    // Fonte: https://www.sherdog.com/fighter/Carlos-Alexandre-Mistoca
    image: "/images/real/carlos-mistoca.jpg",
    fallback: "/images/fighter-3.jpg",
    country: "BRA",
    city: "Brasília, DF",
    tapologyId: "",
    sherdogId: "",
    highlight: "Ex-campeão peso leve e pena JFC",
  },
  {
    id: 6,
    name: "Emerson Apache",
    nickname: "Apache",
    category: "Peso Pena",
    record: "10-3-0",
    // Salve como: /public/images/real/emerson-apache.jpg
    // Fonte: https://www.tapology.com/fightcenter/fighters/emerson-apache
    image: "/images/real/emerson-apache.jpg",
    fallback: "/images/fighter-1.jpg",
    country: "BRA",
    city: "Brasília, DF",
    tapologyId: "",
    sherdogId: "",
    highlight: "3 vitórias consecutivas em 2025",
  },
  {
    id: 7,
    name: "Layze Cerqueira",
    nickname: "Pantera",
    category: "Peso Galo F.",
    record: "9-3-0",
    // Salve como: /public/images/real/layze-cerqueira.jpg
    // Fonte: https://www.tapology.com/fightcenter/fighters/layze-cerqueira
    image: "/images/real/layze-cerqueira.jpg",
    fallback: "/images/fighter-2.jpg",
    country: "BRA",
    city: "Salvador, BA",
    tapologyId: "",
    sherdogId: "",
    highlight: "Faixa preta BJJ · Especialista em grappling",
  },
  {
    id: 8,
    name: "Raiane Vinuto",
    nickname: "Guerreira",
    category: "Peso Galo F.",
    record: "7-2-0",
    // Salve como: /public/images/real/raiane-vinuto.jpg
    // Fonte: https://www.tapology.com/fightcenter/fighters/raiane-vinuto
    image: "/images/real/raiane-vinuto.jpg",
    fallback: "/images/fighter-4.jpg",
    country: "BRA",
    city: "Brasília, DF",
    tapologyId: "",
    sherdogId: "",
    highlight: "Sequência de 3 vitórias",
  },
]

export function FightersSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef    = useRef<HTMLDivElement>(null)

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

      if (gridRef.current) {
        const cards = gridRef.current.children
        gsap.fromTo(
          cards,
          { y: 100, opacity: 0, scale: 0.9 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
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
    <section ref={sectionRef} id="lutadores" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div ref={headingRef} className="flex items-end justify-between">
          <div>
            <span className="font-serif text-sm uppercase tracking-[0.3em] text-primary">Elenco</span>
            <h2 className="font-sans text-5xl sm:text-7xl font-black uppercase tracking-tighter mt-2 text-foreground">
              Lutadores
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:block font-serif text-sm uppercase tracking-widest text-primary hover:text-foreground transition-colors animated-underline"
          >
            Ver Elenco Completo
          </a>
        </div>

        <div ref={gridRef} className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {fighters.map((fighter) => (
            <FighterCard key={fighter.id} fighter={fighter} />
          ))}
        </div>

        <a
          href="#"
          className="sm:hidden block text-center font-serif text-sm uppercase tracking-widest text-primary hover:text-foreground transition-colors mt-8"
        >
          Ver Elenco Completo
        </a>
      </div>
    </section>
  )
}

// Componente de card com fallback de imagem
function FighterCard({ fighter }: { fighter: typeof fighters[0] }) {
  return (
    <article className="group relative overflow-hidden bg-card border border-border fighter-card cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden">
        <FighterImage
          src={fighter.image}
          fallback={fighter.fallback}
          alt={fighter.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-0.5 text-[10px] font-sans font-bold uppercase tracking-wider">
          {fighter.category}
        </span>

        {/* Highlight badge */}
        {fighter.highlight && (
          <span className="absolute top-3 right-3 bg-background/80 text-foreground px-2 py-0.5 text-[9px] font-serif text-right max-w-[120px] leading-tight hidden sm:block">
            {fighter.highlight}
          </span>
        )}

        {/* Fighter info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="font-serif text-xs text-primary uppercase tracking-widest">
            {`"${fighter.nickname}"`}
          </p>
          <h3 className="font-sans text-lg sm:text-xl font-bold uppercase tracking-tight text-foreground mt-1 leading-tight">
            {fighter.name}
          </h3>
          <div className="flex items-center gap-3 mt-2">
            <span className="font-serif text-xs text-muted-foreground font-semibold">{fighter.record}</span>
            <span className="font-serif text-[10px] text-muted-foreground/70">{fighter.city}</span>
          </div>

          {/* Links rápidos */}
          <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {fighter.sherdogId && (
              <a
                href={`https://www.sherdog.com/fighter/${fighter.name.replace(/ /g, "-")}-${fighter.sherdogId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-serif text-primary underline hover:text-foreground"
                onClick={(e) => e.stopPropagation()}
              >
                Sherdog
              </a>
            )}
            {fighter.tapologyId && (
              <a
                href={`https://www.tapology.com/fightcenter/fighters/${fighter.tapologyId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-serif text-primary underline hover:text-foreground"
                onClick={(e) => e.stopPropagation()}
              >
                Tapology
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

// Componente com fallback automático se a imagem real não existir
function FighterImage({ src, fallback, alt }: { src: string; fallback: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      onError={(e) => {
        const target = e.target as HTMLImageElement
        if (target.src !== fallback) {
          target.src = fallback
        }
      }}
    />
  )
}
