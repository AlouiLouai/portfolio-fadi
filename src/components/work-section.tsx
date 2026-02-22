import { Button } from "@/components/ui/button"
import Image from "next/image"
const pillars = [
  {
    title: "Wedding Photography",
    description: "Cinematic, intimate coverage that captures the energy, emotion, and small details of your day.",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop",
    tag: "Weddings"
  },
  {
    title: "Product Photography",
    description: "Clean, precise lighting and styling that makes your products feel premium and tactile.",
    image: "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=1200&auto=format&fit=crop",
    tag: "Product"
  },
  {
    title: "Artistic Photography",
    description: "Bold concepts and experimental visuals built around mood, texture, and storytelling.",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?q=80&w=1200&auto=format&fit=crop",
    tag: "Artistic"
  },
]

export function WorkSection() {
  return (
    <section className="py-20 bg-black/50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold">Three principal pillars</h2>
            <div className="w-12 h-[2px] bg-white/30"></div>
          </div>
          <Button variant="secondary" className="rounded-full bg-white/5 border border-white/10 hover:bg-white/10">
            View portfolio
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <div key={index} className="group">
              <div className="relative aspect-video overflow-hidden rounded-2xl mb-6 bg-white/5">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover group-hover:grayscale group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4">
                  <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-wider font-semibold">
                    {pillar.tag}
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
              <p className="text-white/50 max-w-md mb-6 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
