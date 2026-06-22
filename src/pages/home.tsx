import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import heroBg from '@assets/image_1782083728475.svg'; // Interior cafe
import cafeExterior from '@assets/image_1782083689953.svg';
import { publicAsset } from '@/lib/public-asset';
import { Star } from 'lucide-react';

const FEATURED_COFFEES = [
  { id: '1', name: 'Ethiopian Yirgacheffe', roast: 'Light Roast', notes: 'Jasmine, Bergamot, Blueberry', price: 21.00, image: publicAsset('/images/bag-ethiopia.svg') },
  { id: '2', name: 'Colombia Huila', roast: 'Medium Roast', notes: 'Milk Chocolate, Caramel, Orange', price: 19.50, image: publicAsset('/images/bag-colombia.svg') },
  { id: '3', name: 'Guatemala Antigua', roast: 'Medium-Dark', notes: 'Cocoa, Almond, Green Apple', price: 20.00, image: publicAsset('/images/bag-guatemala.svg') },
  { id: '4', name: 'Brazil Cerrado', roast: 'Dark Roast', notes: 'Dark Chocolate, Walnut, Molasses', price: 18.50, image: publicAsset('/images/bag-brazil.svg') },
  { id: '5', name: 'Sumatra Mandheling', roast: 'Dark Roast', notes: 'Earthy, Cedar, Dark Berry', price: 22.00, image: publicAsset('/images/bag-sumatra.svg') },
  { id: '6', name: 'Kenya AA', roast: 'Medium Roast', notes: 'Blackberry, Grapefruit, Winey', price: 24.00, image: publicAsset('/images/bag-kenya.svg') },
];

const REVIEWS = [
  { id: 1, text: "The Ethiopian Yirgacheffe is an absolute revelation. So bright and floral.", author: "Sarah M.", role: "Coffee Enthusiast" },
  { id: 2, text: "Finally, a roaster that respects the origin. Every bag tells a story.", author: "David T.", role: "Home Barista" },
  { id: 3, text: "Meridian's espresso blend completely changed my morning routine.", author: "Elena R.", role: "Daily Customer" },
  { id: 4, text: "The subscription is flawless. Freshly roasted, perfectly timed.", author: "Marcus K.", role: "Coffee Club Member" },
  { id: 5, text: "Walking into their café feels like home. Their beans bring that feeling to my kitchen.", author: "Jessica H.", role: "Local Guide" },
];

export default function Home() {
  const { addItem } = useCart();
  const [timeLeft, setTimeLeft] = useState({ days: 30, hours: 0, minutes: 0, seconds: 0 });
  const [quizStep, setQuizStep] = useState(0);

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Meridian Coffee Co. Cafe Interior" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium tracking-tight mb-6 leading-tight"
          >
            Meridian Coffee Co.<br/>
            <span className="text-3xl md:text-4xl lg:text-5xl text-primary font-serif italic mt-4 block">Roasted to Perfection, Defined by Passion</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button asChild size="lg" className="h-14 px-10 text-lg uppercase tracking-widest shadow-xl">
              <Link href="/shop">Shop Best Sellers</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Blends */}
      <section className="py-24 px-4 md:px-6 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Signature Roasts</h2>
              <p className="text-muted-foreground text-lg">Sourced from 18+ global origins, roasted with uncompromising precision in our brick-and-mortar roastery.</p>
            </div>
            <Link href="/shop" className="group flex items-center gap-2 text-primary font-medium hover:text-foreground transition-colors uppercase tracking-wider text-sm">
              View All Coffees
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_COFFEES.map((coffee, i) => (
              <motion.div 
                key={coffee.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col"
              >
                <div className="aspect-[3/4] bg-muted mb-6 relative overflow-hidden flex items-center justify-center">
                  <img 
                    src={coffee.image} 
                    alt={coffee.name} 
                    className="w-[85%] h-[85%] object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/400x600/e6ded3/382d25?text=Meridian+Coffee';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button 
                      className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      onClick={() => addItem({ ...coffee, quantity: 1 })}
                    >
                      Add to Cart — ${coffee.price.toFixed(2)}
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-foreground mb-1">{coffee.name}</h3>
                    <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">{coffee.roast}</p>
                    <p className="text-sm text-muted-foreground">{coffee.notes}</p>
                  </div>
                  <span className="font-medium text-foreground">${coffee.price.toFixed(2)}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Marquee */}
      <section className="py-20 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="container mx-auto px-4 mb-12 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary">Word on the Street</h2>
        </div>
        <div className="flex relative w-full overflow-x-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-8 px-4">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <div key={`${review.id}-${i}`} className="w-[350px] md:w-[450px] flex-shrink-0 bg-background/5 p-8 border border-secondary-foreground/10">
                <div className="flex gap-1 text-primary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg md:text-xl font-serif italic mb-6 leading-relaxed">"{review.text}"</p>
                <div>
                  <p className="font-medium">{review.author}</p>
                  <p className="text-sm text-secondary-foreground/60">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Holiday Campaign */}
      <section className="py-24 px-4 relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 70%)' }}></div>
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Limited Time</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 text-white">Holiday Bundle Offer:<br/>Buy 2, Get 1 Free</h2>
              <p className="text-white/70 text-lg mb-8 max-w-md">Stock up for the season or gift the perfect brew. Mix and match any of our signature roasts or single-origin beans.</p>
              
              <div className="grid grid-cols-4 gap-4 mb-10 max-w-sm">
                {[
                  { label: 'Days', value: timeLeft.days },
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Mins', value: timeLeft.minutes },
                  { label: 'Secs', value: timeLeft.seconds }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 p-3 text-center rounded-sm border border-white/20">
                    <div className="text-2xl md:text-3xl font-serif text-primary font-medium">{item.value}</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/70 mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
              
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-base">
                Claim Offer Now
              </Button>
            </div>
            <div className="relative aspect-square md:aspect-auto md:h-[600px]">
              <img src={cafeExterior} alt="Cafe exterior" className="w-full h-full object-cover object-center border-4 border-primary/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Teaser */}
      <section className="py-24 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Find Your Perfect Roast</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">Not sure where to start? Let our expert roasters guide you to a coffee that perfectly matches your palate.</p>
          
          <div className="bg-background p-8 md:p-12 shadow-lg border border-border max-w-2xl mx-auto">
            {quizStep === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="font-medium text-xl mb-8">How do you usually brew your coffee?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Pour Over', 'French Press', 'Espresso Machine', 'Drip Coffee Maker'].map((opt) => (
                    <Button key={opt} variant="outline" className="h-16 text-base" onClick={() => setQuizStep(1)}>{opt}</Button>
                  ))}
                </div>
              </motion.div>
            )}
            {quizStep === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <h3 className="font-medium text-xl mb-8">What flavor profile do you prefer?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Light & Fruity', 'Rich & Chocolatey', 'Nutty & Smooth', 'Dark & Smoky'].map((opt) => (
                    <Button key={opt} variant="outline" className="h-16 text-base" onClick={() => setQuizStep(2)}>{opt}</Button>
                  ))}
                </div>
              </motion.div>
            )}
            {quizStep === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="text-primary" size={32} />
                </div>
                <h3 className="font-serif text-2xl mb-4">We found your match!</h3>
                <p className="text-muted-foreground mb-8">Based on your preferences, we recommend the <strong>Colombia Huila</strong>. It's perfectly balanced for your brewing method.</p>
                <Button size="lg" className="w-full sm:w-auto px-8" onClick={() => {
                  addItem(FEATURED_COFFEES[1]); // Add Colombia
                  setQuizStep(0);
                }}>
                  Add to Cart — $19.50
                </Button>
                <div className="mt-4">
                  <button onClick={() => setQuizStep(0)} className="text-sm text-muted-foreground hover:text-foreground underline">Retake Quiz</button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
      
      {/* Newsletter */}
      <section className="py-24 px-4 bg-background border-t border-border">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Join the Meridian Circle</h2>
          <p className="text-muted-foreground text-lg mb-10">Unlock an instant 10% coupon code and get exclusive access to limited-edition micro-lot drops before anyone else.</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 h-14 px-6 bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              required
            />
            <Button type="submit" size="lg" className="h-14 px-8 text-base">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
