"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { CONTACT_INFO } from "@/lib/constants";

export function BookingCTA() {
  return (
    <section id="contact" className="py-24 bg-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551298370-9d3d53740c72?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      
      <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-6xl font-medium mb-6">Ready to escape the noise?</h2>
          <p className="text-lg md:text-2xl font-light text-white/90 mb-12 max-w-2xl mx-auto">
            Perfect for couples, families & small friend groups. Secure your dates today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noreferrer">
              <Button size="lg" className="bg-white text-brand hover:bg-white/90 hover:text-brand px-10 rounded-full shadow-lg text-lg h-14">
                WhatsApp Us
              </Button>
            </a>
            <a href={CONTACT_INFO.airbnbLink} target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-10 rounded-full text-lg h-14">
                Book on Airbnb
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
