import React from 'react';
import { AnnouncementTicker } from './announcement-ticker';
import { Header } from './header';
import { Footer } from './footer';
import { CartDrawer } from './cart-drawer';
import { NewsletterPopup } from './newsletter-popup';
import { CartProvider } from '@/lib/cart-context';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
        <AnnouncementTicker />
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <NewsletterPopup />
      </div>
    </CartProvider>
  );
}
