import { Link } from 'wouter';
import { Phone, Mail, MapPin, Facebook, Instagram, ExternalLink } from 'lucide-react';
import { schoolInfo, navLinks, externalLinks } from '@/data/school';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="school-gradient text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About Column */}
          <div className="lg:col-span-2">
            <div className="flex items-start gap-3 mb-4">
              <img
                src={schoolInfo.logoUrl}
                alt={schoolInfo.shortName}
                className="h-14 w-auto object-contain brightness-0 invert"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              <div>
                <h3 className="font-bold text-base leading-snug">{schoolInfo.shortName}</h3>
                <p className="text-white/70 text-xs mt-0.5">{schoolInfo.affiliation}</p>
              </div>
            </div>
            <p className="text-white/75 text-sm leading-relaxed mb-5 max-w-sm">
              विद्या भारती अखिल भारतीय शिक्षण संस्थान से सम्बद्ध यह विद्यालय सन् 1972 से
              शिक्षा और संस्कार की उज्ज्वल परम्परा को निभाता आ रहा है।
            </p>
            <div className="space-y-2 text-sm text-white/75">
              <a href={`tel:${schoolInfo.phone[0]}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-yellow-400 shrink-0" />
                {schoolInfo.phone[0]} | {schoolInfo.phone[1]}
              </a>
              <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-yellow-400 shrink-0" />
                {schoolInfo.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{schoolInfo.address}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <a href={schoolInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={schoolInfo.socialLinks.instagram} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-base mb-4 pb-2 border-b border-white/20">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-1.5 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60 group-hover:bg-yellow-400 transition-colors shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h3 className="font-semibold text-base mb-4 pb-2 border-b border-white/20">External Links</h3>
            <ul className="space-y-2">
              {externalLinks.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer"
                    className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-1.5 group">
                    <ExternalLink className="h-3 w-3 text-yellow-400/60 group-hover:text-yellow-400 transition-colors shrink-0" />
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h4 className="font-semibold text-sm mb-3 text-white/90">Mandatory Documents</h4>
              <ul className="space-y-1.5 text-sm text-white/70">
                {['Society Registration', 'Teaching Faculty', 'Board Result', 'Affiliation'].map((d) => (
                  <li key={d}>
                    <Link href="/downloads" className="hover:text-white transition-colors flex items-center gap-1.5 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/60 group-hover:bg-yellow-400 transition-colors shrink-0" />
                      {d}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/60 text-xs">
          <p>© {year} {schoolInfo.shortName}. All Rights Reserved.</p>
          <p>Affiliated to {schoolInfo.affiliationEn}</p>
        </div>
      </div>
    </footer>
  );
}
