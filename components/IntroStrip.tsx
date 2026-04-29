import { MapPin, Bed, Sparkles } from "lucide-react";

export function IntroStrip() {
  return (
    <div className="bg-cream border-b border-charcoal/10 py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <p className="font-serif text-2xl md:text-3xl mb-12 italic text-charcoal/80">
          "Comfort meets style. A retreat you'll want to return to."
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-charcoal">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
              <MapPin size={24} />
            </div>
            <span className="font-medium text-lg">Kilimani, Nairobi</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
              <Bed size={24} />
            </div>
            <span className="font-medium text-lg">2 Bedrooms</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-brand">
              <Sparkles size={24} />
            </div>
            <span className="font-medium text-lg">Quiet Luxury</span>
          </div>
        </div>
      </div>
    </div>
  );
}
