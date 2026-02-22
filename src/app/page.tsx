import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { AlbumsSection } from "@/components/albums-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-white selection:text-black">
      <Navbar />
      <Hero />
      <AlbumsSection />
      <AboutSection />
      <ContactSection />
      
      {/* Footer Placeholder */}
      <footer className="py-12 border-t border-white/5 text-center text-white/30 text-sm">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Fadi Gasmi. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
