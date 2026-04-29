"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Users, ArrowLeft } from "lucide-react";
import { Property } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

export function PropertyDetailClient({ property }: { property: Property }) {
  const whatsappMessage = encodeURIComponent(`Hi, I'm interested in booking ${property.title} in ${property.location}.`);
  const whatsappUrl = `https://wa.me/254798343884?text=${whatsappMessage}`;

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* Back link */}
      <div className="pt-28 pb-6 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <Link href="/properties" className="inline-flex items-center gap-2 text-sm text-charcoal/50 hover:text-charcoal transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </Link>
        </div>
      </div>

      {/* Hero Gallery */}
      <section className="pb-10 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 h-[45vh] md:h-[55vh]">
            <div className="relative h-full overflow-hidden bg-stone">
              <Image
                src={property.images[0]}
                alt={`${property.title} main view`}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden md:grid grid-rows-2 gap-3 h-full">
              {property.images.slice(1, 3).map((img, idx) => (
                <div key={idx} className="relative h-full overflow-hidden bg-stone">
                  <Image
                    src={img}
                    alt={`${property.title} view ${idx + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h1 className="font-serif text-3xl md:text-5xl text-charcoal mb-3 leading-tight">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-charcoal/50 mb-8">
                  <MapPin className="w-4 h-4 text-brand" />
                  <span className="text-base">{property.location}</span>
                </div>
                
                <div className="flex flex-wrap gap-10 py-6 border-y border-charcoal/8">
                  <div className="flex items-center gap-3">
                    <Bed className="w-5 h-5 text-charcoal/40" />
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-charcoal/40 mb-0.5">Bedrooms</p>
                      <p className="font-medium text-charcoal text-sm">{property.specs.beds}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Bath className="w-5 h-5 text-charcoal/40" />
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-charcoal/40 mb-0.5">Bathrooms</p>
                      <p className="font-medium text-charcoal text-sm">{property.specs.baths}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-charcoal/40" />
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-charcoal/40 mb-0.5">Guests</p>
                      <p className="font-medium text-charcoal text-sm">Up to {property.specs.guests}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-charcoal mb-4">About this Space</h2>
                <p className="text-charcoal/70 leading-relaxed text-base">
                  {property.description}
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-charcoal mb-6">Premium Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <amenity.icon className="w-4 h-4 text-brand/70" />
                      <span className="text-charcoal/70 text-sm">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Sticky Booking CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-white p-8 border border-charcoal/8">
                <div className="mb-6 pb-6 border-b border-charcoal/8">
                  <p className="text-3xl font-serif text-charcoal">
                    ${property.pricePerNight}
                    <span className="text-sm font-sans text-charcoal/50 ml-1">/ night</span>
                  </p>
                </div>
                
                <p className="text-sm text-charcoal/60 mb-8 leading-relaxed">
                  Reach out to confirm availability and reserve your dates. We respond within minutes.
                </p>

                <div className="space-y-3">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                    <Button variant="primary" className="w-full justify-center">
                      Book via WhatsApp
                    </Button>
                  </a>
                  <Link href="/contact" className="block">
                    <Button variant="outline" className="w-full justify-center">
                      Contact Host
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
