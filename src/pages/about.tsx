import React from 'react';
import { motion } from 'framer-motion';
import cafeInterior from '@assets/image_1782083728475.png';
import cafeExterior from '@assets/image_1782083689953.png';
import cafeBar from '@assets/image_1782083747735.png';
import worldMap from '/images/world-map.png';

export default function About() {
  return (
    <div className="w-full bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={cafeInterior} alt="Meridian Coffee Co. Cafe Interior" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 font-light"
          >
            From a humble roaster to a community cornerstone. The evolution of Meridian Coffee Co.
          </motion.p>
        </div>
      </section>

      {/* Fresh Vision */}
      <section className="py-24 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={cafeExterior} alt="Cafe Exterior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-2/3 aspect-square border-8 border-background overflow-hidden shadow-2xl hidden md:block">
              <img src={cafeBar} alt="Barista at work" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">Our Fresh Vision</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                We started Meridian Coffee Co. with a simple premise: great coffee shouldn't be complicated, but it should be respected. After years of roasting and serving our community, we realized our brand needed to reflect the true depth of our craft.
              </p>
              <p>
                Our recent rebrand is more than a new logo or fresh bags. It's a recommitment to our core values. We've stripped away the noise to focus on what matters: the warmth of our cafés, the expertise of our roasters, and the deep reverence we hold for the origins of every bean.
              </p>
              <p>
                When you step into our space—whether physically in our brick-and-mortar or digitally here—we want you to feel that warm amber light, the handcrafted care, and the quiet confidence of a well-traveled coffee guide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 18+ Origins */}
      <section className="py-24 px-4 bg-secondary text-secondary-foreground relative overflow-hidden" id="sourcing">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 max-w-3xl mx-auto relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl text-primary mb-6">18+ Origins, One Commitment</h2>
            <p className="text-lg text-secondary-foreground/80 leading-relaxed">
              Great coffee starts long before it reaches our roasters. It begins on steep mountain sides, in volcanic soil, tended by generations of farmers. We source ethically from over 18 global origins, ensuring fair compensation and sustainable practices at every step.
            </p>
          </div>
          
          <div className="relative w-full aspect-[2/1] md:aspect-[21/9] rounded-xl overflow-hidden shadow-2xl">
            <img src={worldMap} alt="Coffee Origins Map" className="w-full h-full object-cover" onError={(e) => {
               (e.target as HTMLImageElement).src = 'https://placehold.co/1200x600/2a1b15/e6ded3?text=Global+Origins';
            }} />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">The Meridian Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Sourcing", desc: "Direct relationships with farmers. Fair prices. Exceptional quality." },
              { title: "Roasting", desc: "Small batches. Precision profiling. Bringing out inherent character." },
              { title: "Community", desc: "A welcoming space. Shared knowledge. The perfect daily ritual." }
            ].map((item, i) => (
              <div key={i} className="bg-background p-8 border border-border">
                <h3 className="font-serif text-2xl text-primary mb-4">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
