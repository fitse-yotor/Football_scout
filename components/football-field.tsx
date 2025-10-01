"use client"

import { useEffect, useRef } from "react"

export function FootballField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ballRef = useRef({
    x: 50,
    y: 50,
    vx: 1.2,
    vy: 0.8,
    radius: 20,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const drawField = () => {
      const width = canvas.width
      const height = canvas.height

      // Grass pattern with stripes
      const stripeWidth = 40
      for (let i = 0; i < width; i += stripeWidth) {
        ctx.fillStyle = i % (stripeWidth * 2) === 0 ? "#16a34a" : "#15803d"
        ctx.fillRect(i, 0, stripeWidth, height)
      }

      // Field lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)"
      ctx.lineWidth = 3

      // Outer boundary
      const margin = 30
      ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2)

      // Center line
      ctx.beginPath()
      ctx.moveTo(width / 2, margin)
      ctx.lineTo(width / 2, height - margin)
      ctx.stroke()

      // Center circle
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, 60, 0, Math.PI * 2)
      ctx.stroke()

      // Center spot
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
      ctx.beginPath()
      ctx.arc(width / 2, height / 2, 4, 0, Math.PI * 2)
      ctx.fill()

      // Penalty areas
      const penaltyWidth = 140
      const penaltyHeight = 100

      // Left penalty area
      ctx.strokeRect(margin, height / 2 - penaltyHeight / 2, penaltyWidth, penaltyHeight)

      // Left penalty spot
      ctx.beginPath()
      ctx.arc(margin + 90, height / 2, 4, 0, Math.PI * 2)
      ctx.fill()

      // Right penalty area
      ctx.strokeRect(width - margin - penaltyWidth, height / 2 - penaltyHeight / 2, penaltyWidth, penaltyHeight)

      // Right penalty spot
      ctx.beginPath()
      ctx.arc(width - margin - 90, height / 2, 4, 0, Math.PI * 2)
      ctx.fill()

      // Goal areas
      const goalWidth = 50
      const goalHeight = 50

      // Left goal area
      ctx.strokeRect(margin, height / 2 - goalHeight / 2, goalWidth, goalHeight)

      // Right goal area
      ctx.strokeRect(width - margin - goalWidth, height / 2 - goalHeight / 2, goalWidth, goalHeight)

      // Corner arcs
      const cornerRadius = 20

      // Top-left
      ctx.beginPath()
      ctx.arc(margin, margin, cornerRadius, 0, Math.PI / 2)
      ctx.stroke()

      // Top-right
      ctx.beginPath()
      ctx.arc(width - margin, margin, cornerRadius, Math.PI / 2, Math.PI)
      ctx.stroke()

      // Bottom-left
      ctx.beginPath()
      ctx.arc(margin, height - margin, cornerRadius, -Math.PI / 2, 0)
      ctx.stroke()

      // Bottom-right
      ctx.beginPath()
      ctx.arc(width - margin, height - margin, cornerRadius, Math.PI, Math.PI * 1.5)
      ctx.stroke()
    }

    const drawBall = () => {
      const ball = ballRef.current
      const width = canvas.width
      const height = canvas.height

      // Update ball position
      ball.x += ball.vx
      ball.y += ball.vy

      // Bounce off walls with margin
      if (ball.x - ball.radius < 30 || ball.x + ball.radius > width - 30) {
        ball.vx *= -1
      }
      if (ball.y - ball.radius < 30 || ball.y + ball.radius > height - 30) {
        ball.vy *= -1
      }

      // Draw ball emoji
      ctx.font = `${ball.radius * 2}px Arial`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText("⚽", ball.x, ball.y)
    }

    const animate = () => {
      drawField()
      drawBall()
      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ width: "100%", height: "100%" }} />
}
