"use client"

import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  Floating petal / sparkle particles                                 */
/* ------------------------------------------------------------------ */
interface Particle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  delay: number
  duration: number
  type: "petal" | "sparkle" | "dot"
}

export function FloatingParticles({
  count = 12,
  className,
}: {
  count?: number
  className?: string
}) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const types: Particle["type"][] = ["petal", "sparkle", "dot"]
    const ps: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 10,
      opacity: 0.15 + Math.random() * 0.25,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 15,
      type: types[i % 3],
    }))
    setParticles(ps)
  }, [count])

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.type === "petal" && (
            <svg
              width={p.size * 1.8}
              height={p.size * 2.2}
              viewBox="0 0 18 22"
              fill="none"
              style={{ opacity: p.opacity }}
            >
              <path
                d="M9 0C9 0 2 6 2 12c0 4.5 3.1 8 7 8s7-3.5 7-8C16 6 9 0 9 0z"
                fill="currentColor"
                className="text-primary/30"
              />
            </svg>
          )}
          {p.type === "sparkle" && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 12 12"
              fill="none"
              style={{ opacity: p.opacity }}
            >
              <path
                d="M6 0L7 4.5L12 6L7 7.5L6 12L5 7.5L0 6L5 4.5Z"
                fill="currentColor"
                className="text-primary/25"
              />
            </svg>
          )}
          {p.type === "dot" && (
            <div
              className="rounded-full bg-primary/15"
              style={{
                width: p.size * 0.6,
                height: p.size * 0.6,
                opacity: p.opacity,
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Elegant ribbon decoration                                          */
/* ------------------------------------------------------------------ */
export function BalletRibbon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 60"
      fill="none"
      className={cn("text-primary/15", className)}
      aria-hidden="true"
    >
      <path
        d="M0 30 C30 10, 60 50, 100 30 C140 10, 170 50, 200 30"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        className="animate-ribbon-draw"
      />
      <path
        d="M10 35 C40 55, 70 15, 110 35 C150 55, 180 15, 195 35"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        className="animate-ribbon-draw"
        style={{ animationDelay: "0.5s" }}
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Ballet slipper icon                                                */
/* ------------------------------------------------------------------ */
export function BalletSlipperIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("text-primary/40", className)}
      aria-hidden="true"
    >
      <path
        d="M8 22c0-5 4-14 8-14s8 9 8 14c0 2-3 4-8 4s-8-2-8-4z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M12 22c0-1 2-2 4-2s4 1 4 2"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
      />
      <path
        d="M16 8v-3M16 5c-1-1.5-2-2-2-2M16 5c1-1.5 2-2 2-2"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Elegant divider with center ornament                               */
/* ------------------------------------------------------------------ */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary/30">
        <path
          d="M8 1L9.5 6.5L15 8L9.5 9.5L8 15L6.5 9.5L1 8L6.5 6.5Z"
          fill="currentColor"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated entrance wrapper                                          */
/* ------------------------------------------------------------------ */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0",
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Pulsing glow ring (behind result header)                           */
/* ------------------------------------------------------------------ */
export function GlowRing({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      <div className="absolute inset-0 animate-glow-pulse rounded-full bg-primary/10 blur-2xl" />
      <div
        className="absolute inset-2 animate-glow-pulse rounded-full bg-primary/5 blur-xl"
        style={{ animationDelay: "1s" }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Tutu skirt decorative line                                         */
/* ------------------------------------------------------------------ */
export function TutuLines({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 40"
      fill="none"
      className={cn("text-primary/10", className)}
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M0 ${8 + i * 7} Q75 ${i % 2 === 0 ? 0 : 16 + i * 7} 150 ${8 + i * 7} Q225 ${i % 2 === 0 ? 16 + i * 7 : 0} 300 ${8 + i * 7}`}
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
          className="animate-ribbon-draw"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </svg>
  )
}
