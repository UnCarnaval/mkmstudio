"use client"

import { useEffect, useState } from "react"

interface SoundWaveProps {
  bars?: number
  className?: string
  color?: "primary" | "secondary"
}

export function SoundWave({ bars = 5, className = "", color = "primary" }: SoundWaveProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const colorClass = color === "primary" ? "bg-primary" : "bg-secondary"

  return (
    <div className={`flex items-center justify-center gap-1 h-12 ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={`w-1 rounded-full ${colorClass}`}
          style={{
            animation: i % 2 === 0 ? "wave 1.2s ease-in-out infinite" : "waveAlt 1.5s ease-in-out infinite",
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  )
}
