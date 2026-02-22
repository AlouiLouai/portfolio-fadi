import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="w-12 h-[2px] bg-white/30"></div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            I&apos;m Fadi Gasmi, an aspiring photographer from Tunisia
          </h1>
          <p className="text-lg text-white/50 max-w-md">
             Specialized in weddings, portrait and artistic photography
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild className="rounded-full px-8 py-6 bg-white text-black hover:bg-white/90">
              <a href="#albums">Browse albums</a>
            </Button>
          </div>
        </div>
        
        <div className="relative aspect-[4/5] w-full max-w-lg mx-auto md:ml-auto group">
          <div className="absolute -inset-4 bg-white/5 rounded-3xl -z-10 group-hover:scale-105 transition-transform duration-500"></div>
          <Image
            src="/chagui.png"
            alt="Photographer"
            fill
            className="object-cover rounded-2xl hover:grayscale transition-all duration-700"
            priority
          />
        </div>
      </div>
    </section>
  )
}
