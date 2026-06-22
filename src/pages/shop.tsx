import React, { useState } from 'react';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { publicAsset } from '@/lib/public-asset';

const ALL_PRODUCTS = [
  { id: '1', name: 'Ethiopian Yirgacheffe', category: 'single-origin', roastLevel: 'Light', region: 'Africa', notes: 'Jasmine, Bergamot, Blueberry', price: 21.00, image: publicAsset('/images/bag-ethiopia.svg') },
  { id: '2', name: 'Colombia Huila', category: 'single-origin', roastLevel: 'Medium', region: 'Americas', notes: 'Milk Chocolate, Caramel, Orange', price: 19.50, image: publicAsset('/images/bag-colombia.svg') },
  { id: '3', name: 'Guatemala Antigua', category: 'single-origin', roastLevel: 'Medium-Dark', region: 'Americas', notes: 'Cocoa, Almond, Green Apple', price: 20.00, image: publicAsset('/images/bag-guatemala.svg') },
  { id: '4', name: 'Brazil Cerrado', category: 'single-origin', roastLevel: 'Dark', region: 'Americas', notes: 'Dark Chocolate, Walnut, Molasses', price: 18.50, image: publicAsset('/images/bag-brazil.svg') },
  { id: '5', name: 'Sumatra Mandheling', category: 'single-origin', roastLevel: 'Dark', region: 'Asia-Pacific', notes: 'Earthy, Cedar, Dark Berry', price: 22.00, image: publicAsset('/images/bag-sumatra.svg') },
  { id: '6', name: 'Kenya AA', category: 'single-origin', roastLevel: 'Medium', region: 'Africa', notes: 'Blackberry, Grapefruit, Winey', price: 24.00, image: publicAsset('/images/bag-kenya.svg') },
  { id: '7', name: 'Costa Rica Supremo', category: 'single-origin', roastLevel: 'Light', region: 'Americas', notes: 'Honey, Citrus, Milk Chocolate', price: 23.00, image: publicAsset('/images/bag-costarica.svg') },
  { id: '8', name: 'Peru Honey Process', category: 'single-origin', roastLevel: 'Medium', region: 'Americas', notes: 'Vanilla, Peach, Floral', price: 21.50, image: publicAsset('/images/bag-peru.svg') },
  { id: '9', name: 'House Blend The Meridian', category: 'blends', roastLevel: 'Medium', region: 'Blend', notes: 'Praline, Red Apple, Cocoa', price: 18.00, image: publicAsset('/images/bag-houseblend.svg') },
  { id: '10', name: 'Espresso Roast Midnight', category: 'blends', roastLevel: 'Dark', region: 'Blend', notes: 'Dark Chocolate, Caramel, Heavy Body', price: 19.00, image: publicAsset('/images/bag-espresso.svg') },
  { id: '11', name: 'Decaf Swiss Water Colombia', category: 'single-origin', roastLevel: 'Medium', region: 'Americas', notes: 'Graham Cracker, Cherry, Chocolate', price: 20.50, image: publicAsset('/images/bag-decaf.svg') },
  { id: '12', name: 'Breakfast Blend Light', category: 'blends', roastLevel: 'Light', region: 'Blend', notes: 'Lemon, Milk Chocolate, Almond', price: 17.50, image: publicAsset('/images/bag-houseblend.svg') },
];

export default function Shop() {
  const { addItem } = useCart();
  const [filterRoast, setFilterRoast] = useState<string | null>(null);
  const [filterRegion, setFilterRegion] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const filteredProducts = ALL_PRODUCTS.filter(p => {
    if (filterRoast && !p.roastLevel.includes(filterRoast)) return false;
    if (filterRegion && p.region !== filterRegion) return false;
    if (filterCategory && p.category !== filterCategory) return false;
    return true;
  });

  return (
    <div className="w-full bg-background pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        
        <header className="mb-12 text-center md:text-left">
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-4">Our Coffee</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Ethically sourced from 18+ global origins. Roasted to order in our local roastery.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
            <div>
              <h3 className="font-serif text-xl mb-4 border-b border-border pb-2">Category</h3>
              <ul className="space-y-2">
                {['single-origin', 'blends'].map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => setFilterCategory(filterCategory === cat ? null : cat)}
                      className={`text-sm hover:text-primary transition-colors capitalize ${filterCategory === cat ? 'text-primary font-medium' : 'text-muted-foreground'}`}
                    >
                      {cat.replace('-', ' ')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl mb-4 border-b border-border pb-2">Roast Level</h3>
              <ul className="space-y-2">
                {['Light', 'Medium', 'Dark'].map(roast => (
                  <li key={roast}>
                    <button 
                      onClick={() => setFilterRoast(filterRoast === roast ? null : roast)}
                      className={`text-sm hover:text-primary transition-colors ${filterRoast === roast ? 'text-primary font-medium' : 'text-muted-foreground'}`}
                    >
                      {roast} Roast
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-xl mb-4 border-b border-border pb-2">Region</h3>
              <ul className="space-y-2">
                {['Africa', 'Americas', 'Asia-Pacific', 'Blend'].map(region => (
                  <li key={region}>
                    <button 
                      onClick={() => setFilterRegion(filterRegion === region ? null : region)}
                      className={`text-sm hover:text-primary transition-colors ${filterRegion === region ? 'text-primary font-medium' : 'text-muted-foreground'}`}
                    >
                      {region}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {(filterRoast || filterRegion || filterCategory) && (
              <Button 
                variant="outline" 
                className="w-full text-xs uppercase tracking-widest"
                onClick={() => { setFilterRoast(null); setFilterRegion(null); setFilterCategory(null); }}
              >
                Clear All Filters
              </Button>
            )}
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map((product, i) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group flex flex-col"
                >
                  <div className="aspect-[3/4] bg-muted mb-6 relative overflow-hidden flex items-center justify-center p-6">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/400x600/e6ded3/382d25?text=Meridian+Coffee';
                      }}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <Button 
                        className="w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300 bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={() => addItem({ ...product, quantity: 1, roast: product.roastLevel })}
                      >
                        Add to Cart — ${product.price.toFixed(2)}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="font-serif text-xl font-medium text-foreground">{product.name}</h3>
                      <span className="font-medium text-foreground">${product.price.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-wider mb-2">
                      <span>{product.roastLevel} Roast</span>
                      <span className="w-1 h-1 bg-primary/30 rounded-full"></span>
                      <span>{product.region}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-auto">{product.notes}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-24 border border-dashed border-border rounded-lg">
                <h3 className="font-serif text-2xl mb-2">No coffees found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters to see more results.</p>
                <Button variant="outline" onClick={() => { setFilterRoast(null); setFilterRegion(null); setFilterCategory(null); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
