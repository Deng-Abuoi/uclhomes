"use client";

import { motion } from "framer-motion";

export function ExperienceSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl text-charcoal leading-tight mb-12">
            "Some stays just feel like a reset."
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div>
              <p className="text-xl font-serif text-charcoal/80 italic mb-4">
                "Mornings here are slow. The space is warm. Everything just flows."
              </p>
              <p className="text-charcoal/60 leading-relaxed">
                Whether you're visiting Nairobi for work, planning a weekend staycation, or just looking for a quiet escape from the city noise, uclhomes provides a carefully curated environment that prioritizes your peace of mind.
              </p>
            </div>
            <div>
              <p className="text-xl font-serif text-charcoal/80 italic mb-4">
                "Not just a stay — a whole lifestyle."
              </p>
              <p className="text-charcoal/60 leading-relaxed">
                Enjoy exclusive access to premium building amenities including a fully equipped gym, a swimming pool, and a rooftop chill spot. Every detail is designed to elevate your stay.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
