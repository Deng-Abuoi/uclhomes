"use client";

import { AMENITIES } from "@/lib/constants";
import { motion } from "framer-motion";

export function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal mb-4">Premium Amenities</h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg">
            Everything you need for a seamless, comfortable stay. From high-speed internet to exclusive building facilities.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {AMENITIES.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                className="flex flex-col items-center text-center gap-4 p-6 md:p-8 rounded-2xl bg-cream hover:shadow-md hover:bg-brand/5 transition-all duration-300 border border-charcoal/5"
              >
                <div className="text-brand">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <span className="font-medium text-sm md:text-base text-charcoal/80">{amenity.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
