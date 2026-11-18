"use client"

import { useEffect, useRef } from "react"

type Star = {
  angle: number
  radius: number
  speed: number
  size: number
  opacity: number
  colorShift: number
}

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let stars: Star[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()

      canvas.width = rect.width
      canvas.height = rect.height

      const maxRadius = Math.min(canvas.width, canvas.height) * 0.55

      stars = Array.from({ length: 900 }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.pow(Math.random(), 0.7) * maxRadius + 30,
        speed: 0.0005 + Math.random() * 0.002,
        size: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.7 + 0.2,
        colorShift: Math.random(),
      }))
    }

    resize()

    window.addEventListener("resize", resize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cx = canvas.width / 2
      const cy = canvas.height / 2

      // Background
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(canvas.width, canvas.height))

      bg.addColorStop(0, "#050816")
      bg.addColorStop(0.4, "#070b1c")
      bg.addColorStop(1, "#02030a")

      ctx.fillStyle = bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Galaxy glow
      const galaxyGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.min(canvas.width, canvas.height) * 0.45)

      galaxyGlow.addColorStop(0, "rgba(120, 70, 255, 0.38)")
      galaxyGlow.addColorStop(0.25, "rgba(50, 90, 255, 0.22)")
      galaxyGlow.addColorStop(0.65, "rgba(40, 20, 120, 0.08)")
      galaxyGlow.addColorStop(1, "rgba(0,0,0,0)")

      ctx.fillStyle = galaxyGlow
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Stars / galaxy particles
      stars.forEach((star) => {
        star.angle += star.speed

        const spiral = star.radius * 0.012
        const a = star.angle + spiral

        const stretchX = 1.45
        const stretchY = 0.65

        const x = cx + Math.cos(a) * star.radius * stretchX

        const y = cy + Math.sin(a) * star.radius * stretchY

        const color =
          star.colorShift > 0.6 ? `rgba(168, 85, 247, ${star.opacity})` : `rgba(59, 130, 246, ${star.opacity})`

        ctx.beginPath()
        ctx.arc(x, y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
      })

      // Bright accretion ring
      ctx.save()
      ctx.translate(cx, cy)
      ctx.scale(1.5, 0.45)

      const ring = ctx.createRadialGradient(0, 0, 45, 0, 0, 150)

      ring.addColorStop(0.2, "rgba(0,0,0,0)")
      ring.addColorStop(0.45, "rgba(139,92,246,0.55)")
      ring.addColorStop(0.6, "rgba(59,130,246,0.65)")
      ring.addColorStop(0.75, "rgba(168,85,247,0.25)")
      ring.addColorStop(1, "rgba(0,0,0,0)")

      ctx.fillStyle = ring

      ctx.beginPath()
      ctx.arc(0, 0, 160, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()

      // Black hole center
      const hole = ctx.createRadialGradient(cx, cy, 0, cx, cy, 85)

      hole.addColorStop(0, "rgba(0,0,0,1)")
      hole.addColorStop(0.7, "rgba(0,0,0,0.98)")
      hole.addColorStop(1, "rgba(0,0,0,0)")

      ctx.fillStyle = hole
      ctx.beginPath()
      ctx.arc(cx, cy, 95, 0, Math.PI * 2)
      ctx.fill()

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resize)
    }
  }, [])
  //className="absolute inset-0 w-full h-full pointer-events-none"
  return <canvas ref={canvasRef} className="absolute inset-0 z-[1] w-full h-full pointer-events-none" />
}
