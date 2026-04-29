"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/TestimonialCard";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { getFeaturedProperties } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/Button";


export default function Home() {
  const featuredProperties = getFeaturedProperties();

  return (
    <main>
      <Navbar />
      <Hero />

      {/* Value Proposition Strip */}
      <section className="py-24 bg-white border-b border-charcoal/5">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            <div className="md:col-span-5 flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-tight mb-6">
                The standard for modern hosting.
              </h2>
              <p className="text-charcoal/70 text-lg leading-relaxed max-w-md">
                We believe that every stay should be effortless, pristine, and located exactly where you want to be.
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7 flex flex-col gap-10 justify-center">
              <div>
                <h3 className="font-serif text-xl text-charcoal mb-2">Verified Properties</h3>
                <p className="text-charcoal/60 leading-relaxed">Every listing is personally inspected and maintained to our luxury standard, ensuring what you see is exactly what you get.</p>
              </div>
              <div className="h-px w-12 bg-brand/30" />
              <div>
                <h3 className="font-serif text-xl text-charcoal mb-2">Prime Locations</h3>
                <p className="text-charcoal/60 leading-relaxed">Kilimani, Westlands, Lavington, Kileleshwa — thoughtfully positioned in Nairobi's most sought-after and secure neighborhoods.</p>
              </div>
              <div className="h-px w-12 bg-brand/30" />
              <div>
                <h3 className="font-serif text-xl text-charcoal mb-2">5-Star Experience</h3>
                <p className="text-charcoal/60 leading-relaxed">Responsive hosts, seamless check-in, and premium amenities crafted to anticipate your every need.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Properties Section */}
      <section className="py-24 px-4 md:px-8 bg-cream">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Our Collection</p>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-tight">
                Featured Stays
              </h2>
            </div>
            <Link href="/properties">
              <Button variant="outline" className="hidden md:inline-flex">
                View All Properties
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-12 md:hidden text-center">
            <Link href="/properties">
              <Button variant="outline" className="w-full">
                View All Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <Footer />
    </main>
  );
}
