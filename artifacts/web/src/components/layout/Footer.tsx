import { Link } from 'wouter';
import { Phone, Mail, MapPin, Facebook, Instagram, ExternalLink, ArrowRight } from 'lucide-react';
import { schoolInfo as fallbackSchoolInfo, navLinks, externalLinks, downloads } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

export default function Footer() {
  const year = new Date().getFullYear();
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

  const quickLinks = navLinks.filter((l) => !l.children);
  const academicLinks = navLinks.find((l) => l.children)?.children ?? [];

  return (
    <footer className="school-gradient text-white" aria-label="Site footer">
      {/* Decorative gold top border */}
      <div className="h-1 gold-gradient" />

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 — School info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={schoolInfo.logoUrl}
                alt="School logo"
                className="h-14 w-14 object-contain rounded-lg bg-white/10 p-1"
              />
              <div>
                <p className="font-bold text-base leading-tight">{schoolInfo.shortName}</p>
                <p className="text-white/50 text-xs mt-0.5">Est. {schoolInfo.established}</p>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5">
              विद्या भारती अखिल भारतीय शिक्षण संस्थान से संबद्ध, कासगंज की एक अग्रणी शिक्षण संस्था। गुणवत्तापूर्ण शिक्षा एवं संस्कार।
            </p>
            <div className="flex gap-3">
              <a
                href={schoolInfo.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-amber-950 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={schoolInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-amber-950 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 gold-gradient rounded" />
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-white/65 text-sm hover:text-amber-300 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
              {academicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-white/65 text-sm hover:text-amber-300 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — External & Documents */}
          <div>
            <h3 className="font-display font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 gold-gradient rounded" />
              External Resources
            </h3>
            <ul className="space-y-2.5">
              {externalLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/65 text-sm hover:text-amber-300 transition-colors group"
                  >
                    <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="font-display font-semibold text-base mt-7 mb-4 flex items-center gap-2">
              <span className="w-5 h-0.5 gold-gradient rounded" />
              Mandatory Docs
            </h3>
            <ul className="space-y-2.5">
              {downloads.slice(0, 4).map((doc) => (
                <li key={doc.title}>
                  <Link
                    href="/downloads"
                    className="flex items-center gap-2 text-white/65 text-sm hover:text-amber-300 transition-colors group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    {doc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="font-display font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-5 h-0.5 gold-gradient rounded" />
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <p className="text-white/65 text-sm leading-relaxed">{schoolInfo.address}</p>
                </div>
              </li>
              <li>
                <div className="flex gap-3 flex-wrap">
                  <Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    {schoolInfo.phone.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p}`}
                        className="block text-white/65 text-sm hover:text-amber-300 transition-colors"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <Mail className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <a
                    href={`mailto:${schoolInfo.email}`}
                    className="text-white/65 text-sm hover:text-amber-300 transition-colors break-all"
                  >
                    {schoolInfo.email}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-white/80 text-xs font-medium mb-1">Office Hours</p>
              <p className="text-white/55 text-xs">Mon – Sat: 8:00 AM – 2:00 PM</p>
              <p className="text-white/55 text-xs">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {year} {schoolInfo.nameEn}. All rights reserved.</p>
          <p className="text-white/30">
            Affiliated to {schoolInfo.affiliationEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
