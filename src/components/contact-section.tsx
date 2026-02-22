"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 border-t border-white/5 bg-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 items-start">
          <div className="space-y-8 max-w-xl sticky top-24">
            <div className="space-y-4">
              <div className="w-12 h-[2px] bg-white/30"></div>
              <h2 className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tighter">
                Let’s build your <br /><span className="text-white/40">next story</span>
              </h2>
            </div>
            
            <p className="text-white/50 text-xl leading-relaxed">
              Share a few details and I’ll reply with availability, a tailored quote, and a clear plan for your shoot.
            </p>

            <div className="grid gap-4 pt-4">
              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-4 transition-colors hover:bg-white/[0.04]">
                <span className="text-sm font-medium text-white/40">Response time</span>
                <span className="text-sm text-white/80">Within 24–48 hours</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-4 transition-colors hover:bg-white/[0.04]">
                <span className="text-sm font-medium text-white/40">Location</span>
                <span className="text-sm text-white/80">Tunisia · Available to travel</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.02] px-6 py-4 transition-colors hover:bg-white/[0.04]">
                <span className="text-sm font-medium text-white/40">Email</span>
                <span className="text-sm text-white/80">hello@photographer.com</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.02] p-8 md:p-10 space-y-8 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] z-10 flex items-center justify-center">
              <div className="bg-white text-black px-6 py-2 rounded-full font-bold tracking-tight text-sm">
                COMING SOON
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 opacity-40">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-sm font-medium text-white/60 ml-1">Name</Label>
                <Input
                  id="name"
                  disabled
                  placeholder="Your full name"
                  className="h-14 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-base"
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-sm font-medium text-white/60 ml-1">Email</Label>
                <Input
                  id="email"
                  type="email"
                  disabled
                  placeholder="you@email.com"
                  className="h-14 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-base"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 opacity-40">
              <div className="space-y-3">
                <Label htmlFor="projectType" className="text-sm font-medium text-white/60 ml-1">Project type</Label>
                <Select disabled defaultValue="Wedding">
                  <SelectTrigger id="projectType" className="h-14 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-base w-full">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-white/10 bg-zinc-900 text-white">
                    <SelectItem value="Wedding">Wedding</SelectItem>
                    <SelectItem value="Portrait">Portrait</SelectItem>
                    <SelectItem value="Artistic">Artistic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label htmlFor="date" className="text-sm font-medium text-white/60 ml-1">Preferred Date</Label>
                <Input
                  id="date"
                  disabled
                  placeholder="MM/DD/YYYY"
                  className="h-14 rounded-2xl border-white/10 bg-white/[0.03] px-5 text-base"
                />
              </div>
            </div>

            <div className="space-y-3 opacity-40">
              <Label htmlFor="message" className="text-sm font-medium text-white/60 ml-1">Tell me about your project</Label>
              <textarea
                id="message"
                rows={4}
                disabled
                placeholder="Location, timeline, mood, and any specific needs."
                className="w-full flex min-h-[160px] rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-base"
              />
            </div>

            <div className="space-y-4 pt-2 opacity-40">
              <Button
                disabled
                className="w-full h-14 rounded-2xl bg-white text-black text-base font-bold transition-all"
              >
                Send inquiry
              </Button>
              
              <p className="text-center text-xs text-white/40 px-4">
                Online booking will be available very soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
