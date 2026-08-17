import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, ChevronDown, Menu, X, GraduationCap } from 'lucide-react';
import { schoolInfo as fallbackSchoolInfo, navLinks } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [location] = useLocation();
  const { data: managedContent } = useManagedContent();
  const schoolInfo = managedContent?.schoolInfo
    ? {
        ...managedContent.schoolInfo,
        socialLinks: {
          facebook: managedContent.schoolInfo.facebook,
          instagram: managedContent.schoolInfo.instagram,
        },
      }
    : fallbackSchoolInfo;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setAcademicsOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === '/' ? location === '/' : location.startsWith(href);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top info bar — hidden when scrolled */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="school-gradient overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <div className="flex items-center gap-5 text-white/80 text-xs flex-wrap">
                <a
                  href={`tel:${schoolInfo.phone[0]}`}
                  className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                  aria-label="Call school"
                >
                  <Phone className="w-3 h-3" />
                  {schoolInfo.phone[0]} | {schoolInfo.phone[1]}
                </a>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                  aria-label="Email school"
                >
                  <Mail className="w-3 h-3" />
                  {schoolInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-4 text-white/80 text-xs">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  Kasganj, UP – 207123
                </span>
                <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                  <a
                    href={schoolInfo.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="hover:text-amber-300 transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={schoolInfo.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:text-amber-300 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main nav bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'glass shadow-lg shadow-primary/8 border-b border-border/40'
            : 'bg-white border-b border-border/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group" aria-label="SSPD SVM Inter College home">
            <img
              src={schoolInfo.logoUrl}
              alt="School logo"
              className="h-10 w-10 object-contain rounded"
            />
            <div className="hidden sm:block leading-tight">
              <p className="text-primary font-bold text-sm tracking-tight">SSPD SVM Inter College</p>
              <p className="text-muted-foreground text-[10px] tracking-wide">माध्यमिक शिक्षा परिषद उत्तर प्रदेश</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto" aria-label="Main navigation">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="relative">
                  <button
                    onClick={() => setAcademicsOpen((o) => !o)}
                    onBlur={(e) => {
                      if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                        setAcademicsOpen(false);
                      }
                    }}
                    aria-expanded={academicsOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? 'text-primary bg-primary/8'
                        : 'text-foreground hover:text-primary hover:bg-primary/6'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${academicsOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {academicsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-border/50 overflow-hidden"
                        role="menu"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            className={`flex items-center gap-2.5 px-4 py-3 text-sm hover:bg-primary/6 hover:text-primary transition-colors ${
                              isActive(child.href) ? 'text-primary bg-primary/6 font-medium' : 'text-foreground'
                            }`}
                          >
                            <GraduationCap className="w-4 h-4 text-primary/60" />
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-primary bg-primary/8'
                      : 'text-foreground hover:text-primary hover:bg-primary/6'
                  }`}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Admission CTA */}
          <Link
            href="/contact"
            className="ml-3 hidden md:inline-flex items-center gap-2 gold-gradient text-amber-950 font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-all hover:scale-105 shadow-md shadow-amber-300/25 whitespace-nowrap"
          >
            Admission Enquiry
          </Link>

          {/* Mobile hamburger */}
          <button
            className="ml-auto lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed inset-0 top-0 school-gradient z-40 flex flex-col pt-20 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Logo in menu */}
            <div className="flex items-center gap-3 px-6 mb-8">
              <img src={schoolInfo.logoUrl} alt="" className="h-12 w-12 object-contain rounded" />
              <div className="text-white">
                <p className="font-bold text-base">SSPD SVM Inter College</p>
                <p className="text-white/60 text-xs">Kasganj, UP</p>
              </div>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col px-4 gap-1" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  {link.children ? (
                    <div>
                      <button
                        onClick={() => setAcademicsOpen((o) => !o)}
                        className="w-full flex items-center justify-between px-4 py-4 text-white font-medium text-lg border-b border-white/10"
                      >
                        {link.label}
                        <ChevronDown className={`w-5 h-5 transition-transform ${academicsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {academicsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="flex items-center gap-2 px-4 py-3 text-white/80 hover:text-amber-300 transition-colors text-base"
                              >
                                <GraduationCap className="w-4 h-4" />
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`block px-4 py-4 text-lg font-medium border-b border-white/10 transition-colors ${
                        isActive(link.href) ? 'text-amber-300' : 'text-white hover:text-amber-300'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* CTA + contact in mobile */}
            <div className="mt-auto p-6 space-y-4">
              <Link
                href="/contact"
                className="block text-center gold-gradient text-amber-950 font-bold text-base py-4 rounded-2xl hover:opacity-90 transition-all"
              >
                Admission Enquiry
              </Link>
              <div className="flex flex-col gap-3 text-white/70 text-sm">
                <a href={`tel:${schoolInfo.phone[0]}`} className="flex items-center gap-2 hover:text-amber-300 transition-colors">
                  <Phone className="w-4 h-4" /> {schoolInfo.phone[0]}
                </a>
                <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-2 hover:text-amber-300 transition-colors">
                  <Mail className="w-4 h-4" /> {schoolInfo.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
