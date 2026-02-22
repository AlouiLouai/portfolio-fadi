
export function AboutSection() {
  return (
    <section id="about" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 flex justify-center">
        <div className="max-w-3xl space-y-8 text-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[2px] bg-white/30"></div>
            <h2 className="text-4xl font-bold">About</h2>
          </div>
          <div className="space-y-6 text-white/60 leading-relaxed text-lg">
            <p>
              I build quiet, cinematic imagery that feels lived-in. My work blends documentary honesty with
              deliberate light so the story reads as both intimate and timeless.
            </p>
            <p>
              From wedding days to product launches to artistic editorials, I focus on pacing, texture, and
              atmosphere—so every set feels cohesive, intentional, and emotionally clear.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-white/50">
            <span className="px-3 py-1 rounded-full border border-white/10">Wedding</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Portrait</span>
            <span className="px-3 py-1 rounded-full border border-white/10">Artistic</span>
          </div>
        </div>
      </div>
    </section>
  )
}
