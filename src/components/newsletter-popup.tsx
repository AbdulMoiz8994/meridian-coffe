import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import interiorPhoto from '@assets/image_1782083728475.svg';

export function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const hasSeenPopup = localStorage.getItem('meridian_newsletter_seen');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 10000); // Show after 10 seconds
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      localStorage.setItem('meridian_newsletter_seen', 'true');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        handleOpenChange(false);
      }, 3000);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-background border-none gap-0 grid md:grid-cols-2">
        <div className="hidden md:block h-full relative">
          <img src={interiorPhoto} alt="Meridian Cafe" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-accent/20 mix-blend-multiply"></div>
        </div>
        
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <DialogHeader className="text-left mb-6">
            <DialogTitle className="font-serif text-3xl md:text-4xl text-foreground mb-2">
              Join the Meridian Circle
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-base">
              Unlock an instant 10% coupon code and get exclusive access to limited-edition micro-lot drops.
            </DialogDescription>
          </DialogHeader>

          {submitted ? (
            <div className="bg-primary/10 text-primary p-4 rounded-md border border-primary/20 text-center py-8">
              <p className="font-medium text-lg mb-2">Welcome to the circle!</p>
              <p className="text-sm">Use code <span className="font-bold">WELCOME10</span> at checkout.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-transparent border-foreground/20 focus-visible:ring-primary h-12"
                />
              </div>
              <Button type="submit" className="w-full h-12 text-base uppercase tracking-wider shadow-md">
                Get 10% Off
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-4">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
