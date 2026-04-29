import Link from "next/link";
import { CONTACT_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl font-semibold mb-4">
              uclhomes<span className="text-brand">.</span>
            </h3>
            <p className="text-white/60 max-w-sm leading-relaxed">
              Premium short-stay apartments and quiet retreats across Nairobi&apos;s most exclusive neighborhoods.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-white/70 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link href="/properties" className="text-white/70 hover:text-white transition-colors text-sm">Properties</Link></li>
              <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-6">Connect</h4>
            <ul className="space-y-4">
              <li><a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors text-sm">WhatsApp</a></li>
              <li><a href={CONTACT_INFO.airbnbLink} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors text-sm">Airbnb</a></li>
              <li><a href={`https://tiktok.com/${CONTACT_INFO.tiktok}`} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white transition-colors text-sm">TikTok</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs tracking-wide">
          <p>{CONTACT_INFO.location}</p>
          <p>&copy; {new Date().getFullYear()} uclhomes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
