import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Zap, Facebook, Instagram } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Footer() {
  return (
    <footer className="relative mt-24 gradient-dark text-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #F4B400 0%, transparent 40%), radial-gradient(circle at 80% 80%, #2563EB 0%, transparent 40%)" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                <Zap className="h-5 w-5 text-secondary" fill="currentColor" />
              </div>
              <div className="font-display font-bold text-xl">Burnett Electric</div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Providing expert residential electrical services to homeowners in Tuscaloosa, Northport & Birmingham.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="h-9 w-9 rounded-full glass-dark flex items-center justify-center hover:bg-primary hover:text-secondary transition"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full glass-dark flex items-center justify-center hover:bg-primary hover:text-secondary transition"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-primary mb-4">Services</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-white/80 text-sm">
              <li><Link to="/electrical-repairs-tuscaloosa-al" className="hover:text-primary">Electrical Repairs</Link></li>
              <li><Link to="/wiring-upgrades-tuscaloosa-al" className="hover:text-primary">Wiring Upgrades</Link></li>
              <li><Link to="/outdoor-wiring-tuscaloosa-al" className="hover:text-primary">Outdoor Wiring</Link></li>
              <li><Link to="/generator-installation-tuscaloosa-al" className="hover:text-primary">Generator Installation</Link></li>
              <li><Link to="/panel-upgrades-tuscaloosa-al" className="hover:text-primary">Panel Upgrades</Link></li>
              <li><Link to="/lighting-installation-tuscaloosa-al" className="hover:text-primary">Lighting & Fan Installation</Link></li>
              <li><Link to="/ev-charger-installation-tuscaloosa-al" className="hover:text-primary">EV Charger Installation</Link></li>
              <li><Link to="/emergency-electrician-tuscaloosa-al" className="hover:text-primary">Emergency Electrical Services</Link></li>
              <li><Link to="/smart-home-installation-tuscaloosa-al" className="hover:text-primary">Smart Home Installation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-primary mb-4">Service Areas</h4>
            <ul className="space-y-2.5 text-white/80 text-sm">
              <li><Link to="/electrician-northport" className="hover:text-primary">Electrician Northport</Link></li>
              <li><Link to="/electrician-birmingham" className="hover:text-primary">Electrician Birmingham</Link></li>
              <li><Link to="/electrician-buhl" className="hover:text-primary">Electrician Buhl</Link></li>
              <li><Link to="/electrician-cottondale-al" className="hover:text-primary">Electrician Cottondale</Link></li>
              <li><Link to="/electrician-vance-al" className="hover:text-primary">Electrician Vance</Link></li>
              <li><Link to="/electrician-coaling-al" className="hover:text-primary">Electrician Coaling</Link></li>
              <li><Link to="/electrician-moundville-al" className="hover:text-primary">Electrician Moundville</Link></li>
              <li><Link to="/electrician-brookwood-al" className="hover:text-primary">Electrician Brookwood</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-primary mb-4">Contact</h4>
            <div className="text-white/80 text-sm leading-relaxed" itemScope itemType="https://schema.org/LocalBusiness">
              <strong className="block text-white" itemProp="name">Burnett Electric</strong>
              <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                <span className="block" itemProp="streetAddress">15953 Annie Bell Dr</span>
                <span className="block"><span itemProp="addressLocality">Buhl</span>, <span itemProp="addressRegion">AL</span> <span itemProp="postalCode">35446</span></span>
              </div>
              <div className="mt-4">
                <span className="block">Phone: <a href={BUSINESS.phoneHref} className="hover:text-primary" itemProp="telephone">{BUSINESS.phone}</a></span>
                <span className="block">Email: <a href={`mailto:${BUSINESS.email}`} className="hover:text-primary" itemProp="email">{BUSINESS.email}</a></span>
              </div>
              <div className="mt-4">
                <strong className="block text-white">Serving:</strong>
                <span className="block">Tuscaloosa, AL</span>
                <span className="block">Northport, AL</span>
                <span className="block">Buhl, AL</span>
                <span className="block">Birmingham, AL</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>© {new Date().getFullYear()} Burnett Electric. All rights reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/" className="hover:text-primary">Home</Link>
            <Link to="/about" className="hover:text-primary">About Us</Link>
            <Link to="/services" className="hover:text-primary">Services</Link>
            <Link to="/guides" className="hover:text-primary">Guides</Link>
            <Link to="/reviews" className="hover:text-primary">Reviews</Link>
            <Link to="/contact" className="hover:text-primary">Contact</Link>
            <Link to="/sitemap" className="hover:text-primary">HTML Sitemap</Link>
            <a href="/sitemap.xml" className="hover:text-primary">XML Sitemap</a>
            <a href="/rss.xml" className="hover:text-primary">RSS Feed</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
