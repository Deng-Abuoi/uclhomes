"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const whatsappUrl = "https://wa.me/254798343884";

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      
      <section className="pt-36 pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Left: Contact Info */}
            <div className="space-y-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">Reach Out</p>
                <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-6 leading-tight">
                  Get in Touch
                </h1>
                <p className="text-charcoal/60 text-base max-w-md leading-relaxed">
                  Whether you&apos;re looking to book a stay, manage a property, or simply have a question — we&apos;re here to help.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-charcoal mb-1">WhatsApp & Phone</h3>
                    <p className="text-charcoal/60 text-sm">+254 798 343 884</p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand text-sm font-medium hover:underline mt-2 inline-block">
                      Message us on WhatsApp &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-charcoal mb-1">Email</h3>
                    <p className="text-charcoal/60 text-sm">reservations@uclhomes.com</p>
                    <a href="mailto:reservations@uclhomes.com" className="text-brand text-sm font-medium hover:underline mt-2 inline-block">
                      Send an Email &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-charcoal mb-1">Office</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      Wonder Properties, Alina Harbour<br />
                      Kilimani, Nairobi, Kenya
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-white p-8 md:p-10 border border-charcoal/8">
              <h3 className="font-serif text-2xl text-charcoal mb-8">Send us a Message</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      className="w-full bg-stone border border-charcoal/8 focus:border-brand focus:bg-white px-4 py-3 outline-none transition-all text-sm text-charcoal"
                      placeholder="Jane"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      className="w-full bg-stone border border-charcoal/8 focus:border-brand focus:bg-white px-4 py-3 outline-none transition-all text-sm text-charcoal"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-stone border border-charcoal/8 focus:border-brand focus:bg-white px-4 py-3 outline-none transition-all text-sm text-charcoal"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-charcoal/50">Message</label>
                  <textarea 
                    id="message" 
                    rows={5}
                    className="w-full bg-stone border border-charcoal/8 focus:border-brand focus:bg-white px-4 py-3 outline-none transition-all resize-none text-sm text-charcoal"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <Button type="button" variant="primary" className="w-full justify-center mt-2">
                  Submit Request
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
