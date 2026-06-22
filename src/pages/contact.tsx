import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import cafeExterior from '@assets/image_1782083689953.svg';

export default function Contact() {
  return (
    <div className="w-full bg-background pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <header className="mb-16 text-center">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">Contact & Locations</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Whether you're looking for our café, have a wholesale inquiry, or just want to talk coffee, we'd love to hear from you.</p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Form */}
          <div className="bg-card p-8 md:p-10 border border-border shadow-sm">
            <h2 className="font-serif text-3xl mb-8">Get in Touch</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                  <Input id="name" required className="bg-background border-border" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                  <Input id="email" type="email" required className="bg-background border-border" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-foreground">Subject</label>
                <select id="subject" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option>General Inquiry</option>
                  <option>Wholesale</option>
                  <option>Online Order Support</option>
                  <option>Coffee Club</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <Textarea id="message" rows={5} required className="bg-background border-border resize-none" />
              </div>
              <Button type="submit" className="w-full h-12 uppercase tracking-widest">Send Message</Button>
            </form>
          </div>

          {/* Locations & Info */}
          <div className="space-y-12">
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-primary border-b border-border pb-4">Café Storefront</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                    <span>124 Artisan Way<br/>Coffee District, CA 94110</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="text-primary flex-shrink-0" size={18} />
                    <span>(555) 867-5309</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="text-primary flex-shrink-0" size={18} />
                    <span>hello@meridiancoffee.com</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="text-primary flex-shrink-0 mt-1" size={18} />
                    <span>Mon-Fri: 6am - 5pm<br/>Sat-Sun: 7am - 6pm</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-2xl text-primary border-b border-border pb-4">Roastery & HQ</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                    <span>800 Industrial Blvd<br/>Building B<br/>Oakland, CA 94601</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm italic mt-4">
                    <span>*Wholesale and commercial operations only. Not open to the public.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="relative w-full h-[300px] bg-secondary border border-border overflow-hidden">
              <img src={cafeExterior} alt="Location Map Placeholder" className="w-full h-full object-cover opacity-50 grayscale" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary/80">
                <MapPin className="text-primary mb-2" size={32} />
                <span className="font-serif text-xl text-secondary-foreground mb-1">Meridian Coffee Co.</span>
                <span className="text-sm text-secondary-foreground/70">124 Artisan Way</span>
                <Button variant="outline" className="mt-4 bg-background/10 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Get Directions
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
