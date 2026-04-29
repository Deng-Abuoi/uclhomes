"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { PROPERTIES } from "@/lib/data";

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Page Header */}
      <section className="pt-36 pb-12 px-4 md:px-8 border-b border-charcoal/5">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Browse</p>
            <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4 leading-tight">
              Our Properties
            </h1>
            <p className="text-charcoal/60 text-base leading-relaxed">
              Curated luxury apartments across Nairobi&apos;s most exclusive neighborhoods. Every property is personally vetted for comfort and style.
            </p>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 md:py-20 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
