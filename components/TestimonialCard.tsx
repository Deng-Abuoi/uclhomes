"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Sarah K.",
      role: "Weekend Staycation",
      content: "Absolutely loved the quiet luxury vibe. The space is tastefully designed and the balcony view at night is everything.",
      rating: 5
    },
    {
      name: "Michael M.",
      role: "Business Traveler",
      content: "A perfect reset. The Wi-Fi is blazing fast, the gym is well-equipped, and the Kilimani location makes everything accessible.",
      rating: 5
    },
    {
      name: "Anita & John",
      role: "Couples Retreat",
      content: "We felt right at home but with hotel-level luxury. The decor is stunning and warm. We didn't want to leave!",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-stone">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
            What Our Guests Say
          </h2>
          <p className="text-charcoal/60 max-w-lg mx-auto text-base">
            Real experiences from travelers who've stayed at uclhomes properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 border border-charcoal/5 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-brand/20 mb-4" />
                <div className="flex gap-0.5 text-brand mb-5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-charcoal/80 leading-relaxed mb-8 text-[15px]">
                  &ldquo;{review.content}&rdquo;
                </p>
              </div>
              <div className="pt-6 border-t border-charcoal/5">
                <p className="font-medium text-charcoal text-sm">{review.name}</p>
                <p className="text-xs text-charcoal/50 mt-0.5">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
