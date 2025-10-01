"use client"

import { useEffect, useRef } from "react"

interface RadarDataPoint {
  category: string
  value: number
}

interface PlayerRadarData {
  name: string
  data: RadarDataPoint[]
  color: string
}

interface RadarChartProps {
  players: PlayerRadarData[]
}

export function RadarChart({ players }: RadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || players.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (!container) return

      const size = Math.min(container.clientWidth, 400)
      canvas.width = size
      canvas.height = size
      drawRadarChart()
    }

    const drawRadarChart = () => {
      const width = canvas.width
      const height = canvas.height
      const centerX = width / 2
      const centerY = height / 2
      const radius = Math.min(width, height) / 2 - 60

      // Clear canvas
      ctx.clearRect(0, 0, width, height)

      const categories = players[0].data
      const numCategories = categories.length
      const angleStep = (Math.PI * 2) / numCategories

      // Draw background circles
      ctx.strokeStyle = "rgba(148, 163, 184, 0.2)"
      ctx.lineWidth = 1

      for (let i = 1; i <= 5; i++) {
        ctx.beginPath()
        const r = (radius / 5) * i
        for (let j = 0; j <= numCategories; j++) {
          const angle = angleStep * j - Math.PI / 2
          const x = centerX + r * Math.cos(angle)
          const y = centerY + r * Math.sin(angle)
          if (j === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.closePath()
        ctx.stroke()
      }

      // Draw axes
      ctx.strokeStyle = "rgba(148, 163, 184, 0.3)"
      ctx.lineWidth = 1

      for (let i = 0; i < numCategories; i++) {
        const angle = angleStep * i - Math.PI / 2
        const x = centerX + radius * Math.cos(angle)
        const y = centerY + radius * Math.sin(angle)

        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(x, y)
        ctx.stroke()
      }

      // Draw category labels
      ctx.fillStyle = "#475569"
      ctx.font = "bold 12px sans-serif"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      for (let i = 0; i < numCategories; i++) {
        const angle = angleStep * i - Math.PI / 2
        const labelRadius = radius + 30
        const x = centerX + labelRadius * Math.cos(angle)
        const y = centerY + labelRadius * Math.sin(angle)

        ctx.fillText(categories[i].category, x, y)
      }

      // Draw player data
      players.forEach((player) => {
        ctx.strokeStyle = player.color
        ctx.fillStyle = player.color + "40"
        ctx.lineWidth = 2

        ctx.beginPath()
        player.data.forEach((point, i) => {
          const angle = angleStep * i - Math.PI / 2
          const value = point.value / 100
          const r = radius * value
          const x = centerX + r * Math.cos(angle)
          const y = centerY + r * Math.sin(angle)

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        })
        ctx.closePath()
        ctx.fill()
        ctx.stroke()

        // Draw data points
        player.data.forEach((point, i) => {
          const angle = angleStep * i - Math.PI / 2
          const value = point.value / 100
          const r = radius * value
          const x = centerX + r * Math.cos(angle)
          const y = centerY + r * Math.sin(angle)

          ctx.fillStyle = player.color
          ctx.beginPath()
          ctx.arc(x, y, 4, 0, Math.PI * 2)
          ctx.fill()
        })
      })
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [players])

  return (
    <div className="w-full flex justify-center">
      <canvas ref={canvasRef} className="max-w-full" />
    </div>
  )
}
