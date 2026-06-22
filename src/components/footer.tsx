import React from 'react';
import { Link } from 'wouter';
import logoUrl from '@assets/image_1782083772508.svg';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <img src={logoUrl} alt="Meridian Coffee Co." className="w-16 h-16 object-contain" />
            </Link>
            <p className="text-secondary-foreground/70 text-sm mb-6 max-w-xs leading-relaxed">
              Roasted to perfection, defined by passion. Ethically sourced artisan coffee from 18+ global origins.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors"><FaInstagram size={20} /></a>
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors"><FaFacebook size={20} /></a>
              <a href="#" className="text-secondary-foreground/70 hover:text-primary transition-colors"><FaTwitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-primary">Shop</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li><Link href="/shop" className="hover:text-primary transition-colors">All Coffee</Link></li>
              <li><Link href="/shop?category=single-origin" className="hover:text-primary transition-colors">Single Origin</Link></li>
              <li><Link href="/shop?category=blends" className="hover:text-primary transition-colors">Signature Blends</Link></li>
              <li><Link href="/coffee-club" className="hover:text-primary transition-colors">Coffee Club</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-primary">About</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Locations</Link></li>
              <li><Link href="/about#sourcing" className="hover:text-primary transition-colors">Sourcing</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-primary">Support</h4>
            <ul className="space-y-4 text-sm text-secondary-foreground/70">
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/faq#shipping" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/faq#brewing" className="hover:text-primary transition-colors">Brewing Guides</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-secondary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-secondary-foreground/50">
            &copy; {new Date().getFullYear()} Meridian Coffee Co. All rights reserved.
          </p>
          <div className="flex gap-3 text-xs font-medium text-secondary-foreground/50">
            <span>VISA</span> • <span>MC</span> • <span>AMEX</span> • <span>APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
