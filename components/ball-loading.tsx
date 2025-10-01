"use client"

export function BallLoading({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "text-4xl",
    md: "text-6xl",
    lg: "text-8xl",
  }

  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="animate-bounce">
        <span className={sizeClasses[size]}>⚽</span>
      </div>
    </div>
  )
}
