"use client";

import { motion } from "framer-motion";

export function AboutSpace() {
  const spaces = [
    {
      title: "Living Area",
      desc: "L-seat bubble sofa, premium soundbar, and a big screen for Netflix & YouTube. Designed for ultimate relaxation.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Kitchen & Dining",
      desc: "Fully equipped kitchen stocked with tea, coffee, and sugar. Features an aesthetic dining setup perfect for 4.",
      img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Bedrooms",
      desc: "Spacious ensuite master featuring a digital mirror, plus a comfortable second bedroom with a common washroom and ironing area.",
      img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Balcony & Mini Bar",
      desc: "Unwind at the wine corner or step out onto the balcony chill spot to take in the Nairobi breeze.",
      img: "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal mb-4">Inside the Space</h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg">
            Every corner of uclhomes is intentionally designed to blend aesthetic appeal with practical comfort.
          </p>
        </div>

        <div className="space-y-24">
          {spaces.map((space, i) => (
            <div key={space.title} className={`flex flex-col gap-10 lg:gap-20 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <motion.div 
                initial={{ opacity: 0, x: i % 2 !== 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
                  <img src={space.img} alt={space.title} className="w-full h-full object-cover" />
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: i % 2 !== 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 space-y-6"
              >
                <h3 className="font-serif text-3xl md:text-4xl text-charcoal">{space.title}</h3>
                <p className="text-lg text-charcoal/70 leading-relaxed max-w-md">{space.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
