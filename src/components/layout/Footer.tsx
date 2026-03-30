import React from 'react';
import Link from 'next/link';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Features', href: '/#features' },
    { label: 'Intelligence', href: '/layout-intelligence' },
    { label: 'Inventory', href: '/dashboard' },
    { label: 'Pricing', href: '/#pricing' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/blog' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1">
              <div className="bg-linear-to-r from-indigo-500 to-violet-500 text-white font-bold rounded-xl px-2.5 py-1 text-sm shadow-lg group-hover:scale-110 transition-transform">
                SK
              </div>
              <span className="font-semibold text-foreground tracking-tight text-xl">
                Smart Kirana
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
              Empowering local retail with world-class technology. Run your store like a tech giant.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
                <button 
                  key={i}
                  aria-label={`Follow us on ${Icon.name || 'Social Media'}`}
                  className="p-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-foreground font-bold text-sm mb-6 uppercase tracking-widest">Product</h4>
            <ul className="space-y-4">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors focus-visible:outline-none focus-visible:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold text-sm mb-6 uppercase tracking-widest">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors focus-visible:outline-none focus-visible:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold text-sm mb-6 uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors focus-visible:outline-none focus-visible:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Smart Kirana Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              All Systems Operational
            </span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
