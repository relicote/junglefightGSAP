"use client"

import { useEffect, useRef } from "react"

export function CombatDivider() {
  const containerRef = useRef<HTMLDivElement>(null)
  const fistLeftRef = useRef<SVGSVGElement>(null)
  const fistRightRef = useRef<SVGSVGElement>(null)
  const impactRef = useRef<HTMLDivElement>(null)
  const sparkRefs = useRef<(HTMLDivElement | null)[]>([])
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const initAnimation = async () => {
      const gsapModule = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      const gsap = gsapModule.gsap
      gsap.registerPlugin(ScrollTrigger)

      if (!containerRef.current) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      })

      // Fists come in from sides
      tl.fromTo(
        fistLeftRef.current,
        { x: -200, opacity: 0, rotation: -30 },
        { x: 0, opacity: 1, rotation: 0, duration: 0.5, ease: "power4.in" }
      )
        .fromTo(
          fistRightRef.current,
          { x: 200, opacity: 0, rotation: 30 },
          { x: 0, opacity: 1, rotation: 0, duration: 0.5, ease: "power4.in" },
          "-=0.5"
        )
        // Impact flash
        .fromTo(
          impactRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1.5, opacity: 1, duration: 0.15, ease: "power4.out" }
        )
        .to(impactRef.current, {
          scale: 3,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        })
        // Sparks fly out
        .fromTo(
          sparkRefs.current,
          { scale: 0, opacity: 1 },
          {
            scale: 1,
            opacity: 0,
            duration: 0.6,
            stagger: { each: 0.03, from: "center" },
            ease: "power2.out",
          },
          "-=0.4"
        )
        // Text reveal
        .fromTo(
          textRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        )

      // Subtle floating animation for fists after the main timeline
      gsap.to(fistLeftRef.current, {
        y: -5,
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 1.5,
      })
      gsap.to(fistRightRef.current, {
        y: -5,
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 1.7,
      })
    }

    initAnimation()
  }, [])

  const sparkAngles = Array.from({ length: 12 }, (_, i) => (i * 30) * (Math.PI / 180))

  return (
    <div ref={containerRef} className="relative py-16 sm:py-24 overflow-hidden">
      <div className="flex items-center justify-center gap-4 sm:gap-8">
        {/* Left Fist */}
        <svg
          ref={fistLeftRef}
          viewBox="0 0 64 64"
          className="w-16 h-16 sm:w-24 sm:h-24 text-primary"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 40 L20 20 L28 16 L32 20 L36 14 L40 20 L44 16 L46 24 L46 36 L40 44 L28 48 L16 44 Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M20 20 L28 16 L32 20 M32 20 L36 14 L40 20 M40 20 L44 16 L46 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>

        {/* Impact zone */}
        <div className="relative flex items-center justify-center">
          {/* Impact flash */}
          <div
            ref={impactRef}
            className="absolute w-8 h-8 bg-primary rounded-full opacity-0"
          />

          {/* Sparks */}
          {sparkAngles.map((angle, i) => (
            <div
              key={i}
              ref={(el) => { sparkRefs.current[i] = el }}
              className="absolute w-1.5 h-1.5 bg-primary rounded-full opacity-0"
              style={{
                left: `${50 + Math.cos(angle) * 40}%`,
                top: `${50 + Math.sin(angle) * 40}%`,
              }}
            />
          ))}

          {/* VS text */}
          <span
            ref={textRef}
            className="relative font-sans text-xl sm:text-3xl font-black text-primary uppercase tracking-widest"
          >
            FIGHT
          </span>
        </div>

        {/* Right Fist (mirrored) */}
        <svg
          ref={fistRightRef}
          viewBox="0 0 64 64"
          className="w-16 h-16 sm:w-24 sm:h-24 text-primary -scale-x-100"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 40 L20 20 L28 16 L32 20 L36 14 L40 20 L44 16 L46 24 L46 36 L40 44 L28 48 L16 44 Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M20 20 L28 16 L32 20 M32 20 L36 14 L40 20 M40 20 L44 16 L46 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex items-center gap-2 -z-10">
        <div className="flex-1 h-px bg-border" />
        <div className="w-32" />
        <div className="flex-1 h-px bg-border" />
      </div>
    </div>
  )
}
