import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Facebook, Instagram } from 'lucide-react';
import { schoolInfo, navLinks } from '@/data/school';
import { cn } from '@/lib/utils';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (href: string) =>
    href === '/' ? location === '/' : location.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="school-gradient hidden md:block">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-white/90 text-xs">
          <div className="flex items-center gap-4">
            <a href={`tel:${schoolInfo.phone[0]}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="h-3 w-3" />
              {schoolInfo.phone[0]} | {schoolInfo.phone[1]}
            </a>
            <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="h-3 w-3" />
              {schoolInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              Kasganj, UP - 207123
            </span>
            <div className="flex items-center gap-2 ml-2">
              <a href={schoolInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
                <Facebook className="h-3.5 w-3.5" />
              </a>
              <a href={schoolInfo.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition-colors">
                <Instagram className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className={cn(
        'bg-white transition-shadow duration-300',
        scrolled ? 'shadow-md' : 'shadow-sm border-b border-border'
      )}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo & School Name */}
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src={schoolInfo.logoUrl}
                alt={schoolInfo.shortName}
                className="h-12 md:h-14 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-primary leading-tight max-w-[220px]">
                  {schoolInfo.shortName}
                </p>
                <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                  {schoolInfo.affiliation}
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive(link.href)
                        ? 'text-primary bg-primary/5'
                        : 'text-foreground hover:text-primary hover:bg-primary/5'
                    )}
                  >
                    {link.label}
                    {link.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                  </Link>

                  {/* Dropdown */}
                  {link.children && (
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 min-w-[180px] bg-white rounded-lg shadow-lg border border-border overflow-hidden z-50"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Admission CTA + Mobile Menu Button */}
            <div className="flex items-center gap-2">
              <a
                href="/contact"
                className="hidden md:inline-flex items-center gap-1.5 gold-gradient text-white px-4 py-2 rounded-lg text-sm font-semibold shadow hover:opacity-90 transition-opacity"
              >
                Admission Enquiry
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-border shadow-lg overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              {/* Contact info in mobile */}
              <div className="bg-muted rounded-lg p-3 mb-3 text-xs text-muted-foreground space-y-1.5">
                <a href={`tel:${schoolInfo.phone[0]}`} className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Phone className="h-3.5 w-3.5" /> {schoolInfo.phone[0]}
                </a>
                <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail className="h-3.5 w-3.5" /> {schoolInfo.email}
                </a>
              </div>

              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                      isActive(link.href)
                        ? 'text-primary bg-primary/5'
                        : 'text-foreground hover:text-primary hover:bg-primary/5'
                    )}
                  >
                    {link.label}
                    {link.labelHi && (
                      <span className="text-xs text-muted-foreground ml-auto">{link.labelHi}</span>
                    )}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary/20 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-2 pb-1">
                <a
                  href="/contact"
                  className="block w-full text-center gold-gradient text-white px-4 py-2.5 rounded-lg text-sm font-semibold"
                >
                  Admission Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
