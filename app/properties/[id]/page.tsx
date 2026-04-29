"use client";

import { useParams } from "next/navigation";
import { getPropertyById } from "@/lib/data";
import { PropertyDetailClient } from "@/components/PropertyDetailClient";

export default function PropertyPage() {
  const params = useParams();
  const id = params.id as string;
  const property = getPropertyById(id);

  if (!property) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-charcoal mb-4">Property Not Found</h1>
          <p className="text-charcoal/60 mb-8">The property you&apos;re looking for doesn&apos;t exist.</p>
          <a href="/properties" className="text-brand hover:underline">Browse all properties &rarr;</a>
        </div>
      </div>
    );
  }

  return <PropertyDetailClient property={property} />;
}
