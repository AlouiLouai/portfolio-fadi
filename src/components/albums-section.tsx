import Image from "next/image"

const pillars = [
  {
    id: "wedding",
    title: "Wedding Photography",
    subtitle: "Full-day stories with cinematic pacing, intimate portraits, and documentary energy.",
    cover: "/wedding/1.jpg",
    gallery: [],
    accent: "from-rose-500/20 via-amber-500/10 to-transparent",
  },
  {
    id: "portrait",
    title: "Portrait Photography",
    subtitle: "Natural expressions, careful direction, and soft light that feels honest and close.",
    cover:
      "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512499617640-c2f999098c01?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?q=80&w=900&auto=format&fit=crop",
    ],
    accent: "from-sky-500/20 via-cyan-500/10 to-transparent",
  },
  {
    id: "artistic",
    title: "Artistic Photography",
    subtitle: "Moody compositions, experimental light, and layered visual narratives.",
    cover: "/artistic/1.jpg",
    gallery: [],
    accent: "from-indigo-500/20 via-fuchsia-500/10 to-transparent",
  },
]

const weddingGallery = [
  "/wedding/1.jpg",
  "/wedding/2.jpg",
  "/wedding/3.jpg",
  "/wedding/4.jpg",
  "/wedding/5.jpg",
  "/wedding/6.jpg",
  "/wedding/7.jpg",
  "/wedding/8.jpg",
  "/wedding/9.jpg",
  "/wedding/10.jpg",
  "/wedding/11.jpg",
]

const portraitGallery = [
  "/portrait/1.jpg",
  "/portrait/2.jpg",
  "/portrait/3.jpg",
  "/portrait/4.jpg",
  "/portrait/5.jpg",
  "/portrait/6.jpg",
  "/portrait/7.jpg",
  "/portrait/8.jpg",
  "/portrait/9.jpg",
  "/portrait/10.jpg",
]

const artisticGallery = [
  "/artistic/1.jpg",
  "/artistic/2.jpg",
  "/artistic/3.jpg",
  "/artistic/4.jpg",
  "/artistic/5.jpg",
  "/artistic/6.jpg",
  "/artistic/8.jpg",
  "/artistic/9.jpg",
  "/artistic/10.jpg",
  "/artistic/11.jpg",
  "/artistic/12.jpg",
  "/artistic/13.jpg",
  "/artistic/14.jpg",
]

const enrichedPillars = pillars.map((pillar) => {
  if (pillar.id === "wedding") return { ...pillar, gallery: weddingGallery }
  if (pillar.id === "portrait") return { ...pillar, gallery: portraitGallery }
  if (pillar.id === "artistic") return { ...pillar, gallery: artisticGallery }
  return pillar
})

const weddingImages = enrichedPillars.find((pillar) => pillar.id === "wedding")?.gallery ?? []
const productImages = enrichedPillars.find((pillar) => pillar.id === "portrait")?.gallery.slice(0, 10) ?? []
const artisticImages = enrichedPillars.find((pillar) => pillar.id === "artistic")?.gallery ?? []

export function AlbumsSection() {
  return (
    <section id="albums" className="py-20 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[1fr_auto] items-end gap-8 mb-10">
          <div className="space-y-6 max-w-2xl">
            <div className="w-12 h-[2px] bg-white/30"></div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Albums built on three focused pillars
            </h2>
            <p className="text-white/50 text-lg">
              Each pillar holds a deep gallery, sequenced to guide attention: emotion first, then detail, then story.
            </p>
          </div>
        </div>

        <div className="space-y-20">
          <div id="wedding" className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">Weddings</span>
                  <div className="w-10 h-[1px] bg-white/20"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold">Wedding Photography</h3>
                <p className="text-white/50">Emotion-forward sequencing that mirrors how memories are recalled.</p>
              </div>
              <span className="text-xs text-white/50">{weddingImages.length} images</span>
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
              {weddingImages.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className={`relative overflow-hidden rounded-2xl bg-white/5 ${
                    index === 0 ? "lg:col-span-2 lg:row-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Wedding ${index + 1}`}
                    fill
                    className="object-cover hover:grayscale transition-all duration-700"
                  />
                </div>
              ))}
            </div>
          </div>

          <div id="portrait" className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">Portrait</span>
                  <div className="w-10 h-[1px] bg-white/20"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold">Portrait Photography</h3>
                <p className="text-white/50">A calm, consistent grid keeps focus on expression and presence.</p>
              </div>
              <span className="text-xs text-white/50">{productImages.length} images</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {productImages.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative aspect-square overflow-hidden rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all"
                >
                  <Image
                    src={image}
                    alt={`Product ${index + 1}`}
                    fill
                    className="object-cover hover:grayscale transition-all duration-700"
                  />
                </div>
              ))}
            </div>
          </div>

          <div id="artistic" className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">Artistic</span>
                  <div className="w-10 h-[1px] bg-white/20"></div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold">Artistic Photography</h3>
                <p className="text-white/50">A looser collage invites exploration and emphasizes visual surprise.</p>
              </div>
              <span className="text-xs text-white/50">{artisticImages.length} images</span>
            </div>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {artisticImages.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative w-full overflow-hidden rounded-2xl bg-white/5 break-inside-avoid group"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Image
                    src={image}
                    alt={`Artistic ${index + 1}`}
                    width={900}
                    height={700}
                    className="h-auto w-full object-cover group-hover:grayscale transition-all duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
