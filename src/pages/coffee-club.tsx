import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, Coffee } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { publicAsset } from '@/lib/public-asset';

export default function CoffeeClub() {
  const { addItem } = useCart();
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  
  // Customizer State
  const [frequency, setFrequency] = useState('monthly');
  const [size, setSize] = useState('250g');
  const [grind, setGrind] = useState('whole-bean');

  const tiers = [
    {
      name: "Explorer",
      price: 19,
      description: "Perfect for the casual drinker discovering new tastes.",
      features: ["1x 250g bag per delivery", "Curated single origins", "Tasting notes included", "Cancel anytime"],
      recommended: false
    },
    {
      name: "Devotee",
      price: 34,
      description: "For the daily ritual. Never run out of exceptional coffee.",
      features: ["2x 250g bags per delivery", "Your choice of roast profile", "Early access to micro-lots", "Free shipping"],
      recommended: true
    },
    {
      name: "Connoisseur",
      price: 54,
      description: "The ultimate Meridian experience for serious coffee lovers.",
      features: ["1kg total coffee per delivery", "Exclusive reserve beans", "Free monthly café drink", "Priority support"],
      recommended: false
    }
  ];

  const handleSubscribe = (tierName: string, basePrice: number) => {
    addItem({
      id: `sub-${tierName.toLowerCase()}`,
      name: `${tierName} Subscription`,
      price: basePrice,
      quantity: 1,
      image: publicAsset('/images/bag-houseblend.svg'),
      roast: `${frequency} • ${size} • ${grind}`
    });
  };

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Subscribe & Save</span>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">The Coffee Club</h1>
          <p className="text-muted-foreground text-lg mb-6">Freshly roasted artisan coffee delivered on your schedule. Join the club to unlock exclusive perks and a <span className="text-primary font-bold">15% discount</span> vs. single purchases.</p>
        </header>

        {/* Pricing Tiers */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {tiers.map((tier, i) => (
            <motion.div 
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-card p-8 border flex flex-col h-full ${tier.recommended ? 'border-primary shadow-xl scale-105 z-10' : 'border-border shadow-md'}`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-serif text-2xl text-foreground mb-2">{tier.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="font-serif text-4xl font-medium text-foreground">${tier.price}</span>
                  <span className="text-muted-foreground mb-1">/mo</span>
                </div>
                <p className="text-sm text-muted-foreground h-10">{tier.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check className="text-primary mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={tier.recommended ? "default" : "outline"} 
                className="w-full h-12 uppercase tracking-wider"
                onClick={() => {
                  setSelectedTier(i);
                  document.getElementById('customizer')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Choose {tier.name}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Customizer */}
        <div id="customizer" className="bg-muted/30 p-8 md:p-12 border border-border rounded-lg max-w-4xl mx-auto scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl text-foreground mb-4">Customize Your Delivery</h2>
            <p className="text-muted-foreground">Select your preferences below to build your perfect subscription.</p>
          </div>

          <div className="space-y-10">
            {/* Frequency */}
            <div>
              <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">1</span>
                Delivery Frequency
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {['weekly', 'bi-weekly', 'monthly'].map(opt => (
                  <button 
                    key={opt}
                    onClick={() => setFrequency(opt)}
                    className={`p-4 border text-center capitalize transition-colors ${frequency === opt ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-border bg-background text-muted-foreground hover:border-primary/50'}`}
                  >
                    {opt.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Bag Size */}
            <div>
              <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">2</span>
                Bag Size
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {['250g', '500g', '1kg'].map(opt => (
                  <button 
                    key={opt}
                    onClick={() => setSize(opt)}
                    className={`p-4 border text-center transition-colors flex flex-col items-center gap-2 ${size === opt ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-border bg-background text-muted-foreground hover:border-primary/50'}`}
                  >
                    <Coffee size={24} className={size === opt ? 'opacity-100' : 'opacity-50'} />
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grind Type */}
            <div>
              <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">3</span>
                Grind Type
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Whole Bean', 'Drip', 'Espresso', 'French Press'].map(opt => (
                  <button 
                    key={opt}
                    onClick={() => setGrind(opt.toLowerCase().replace(' ', '-'))}
                    className={`p-4 border text-center text-sm transition-colors ${grind === opt.toLowerCase().replace(' ', '-') ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-border bg-background text-muted-foreground hover:border-primary/50'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
              <div>
                <p className="text-muted-foreground mb-1">Selected Plan: {selectedTier !== null ? tiers[selectedTier].name : 'Please select a tier above'}</p>
                <p className="text-sm font-medium">{frequency} • {size} • {grind.replace('-', ' ')}</p>
              </div>
              <Button 
                size="lg" 
                className="h-14 px-8 w-full sm:w-auto"
                disabled={selectedTier === null}
                onClick={() => selectedTier !== null && handleSubscribe(tiers[selectedTier].name, tiers[selectedTier].price)}
              >
                Add Subscription to Cart
              </Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
