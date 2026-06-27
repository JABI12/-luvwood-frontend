import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="flex items-center gap-2">
                <img src="/logo.png" alt="Luvwood" className="h-10 w-auto invert brightness-0" />
              </div>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-sm">
              Crafting premium wood furniture and luxury interiors. Bringing nature's elegance into modern living spaces with unparalleled craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gold transition-colors"><FaInstagram size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><FaFacebook size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><FaTwitter size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><FaLinkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li><Link href="/products" className="hover:text-gold transition-colors">Our Collection</Link></li>
              <li><Link href="/studio" className="hover:text-gold transition-colors">AI Design Studio</Link></li>
              <li><Link href="/projects" className="hover:text-gold transition-colors">Completed Projects</Link></li>
              <li><Link href="/gallery" className="hover:text-gold transition-colors">Inspiration Gallery</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Customer Care</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-gold transition-colors">FAQs</Link></li>
              <li><Link href="/shipping" className="hover:text-gold transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/warranty" className="hover:text-gold transition-colors">Warranty Info</Link></li>
              <li><Link href="/care" className="hover:text-gold transition-colors">Wood Care Guide</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6">Get in Touch</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-gold" />
                <span>123 Luxury Avenue, Design District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-gold" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-gold" />
                <span>hello@luvwood.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Luvwood. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
