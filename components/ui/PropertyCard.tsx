import Image from "next/image";
import Link from "next/link";
import { Bed, Bath, MapPin } from "lucide-react";
import { Property } from "@/lib/data";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
            ${property.pricePerNight} / night
          </span>
          {property.featured && (
            <span className="bg-brand px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              Featured
            </span>
          )}
        </div>
      </div>

      <div className="pt-5 pb-1">
        <h3 className="font-serif text-lg text-charcoal leading-snug group-hover:text-brand transition-colors duration-300 mb-2">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-charcoal/50 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{property.location}</span>
        </div>
        <div className="flex items-center gap-5 text-charcoal/70 text-sm border-t border-charcoal/8 pt-4">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-brand/70" />
            <span>{property.specs.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-brand/70" />
            <span>{property.specs.baths} Baths</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
