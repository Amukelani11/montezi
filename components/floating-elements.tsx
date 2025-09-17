"use client"

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-float animate-delay-100" />
      <div className="absolute top-40 right-20 w-16 h-16 bg-secondary/5 rounded-lg rotate-45 animate-float animate-delay-300" />
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-primary/5 rounded-full animate-float animate-delay-500" />
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-secondary/5 rounded-lg rotate-12 animate-float animate-delay-200" />
      <div className="absolute top-60 left-1/2 w-8 h-8 bg-primary/5 rounded-full animate-float animate-delay-400" />
    </div>
  )
}
