import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  Trophy, Users, BookOpen, FlaskConical, Dumbbell, CheckCircle2,
  Star, ArrowRight, Clock, Calendar, ChevronRight
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import HeroSlider from '@/components/sections/HeroSlider';
import NoticeBar from '@/components/sections/NoticeBar';
import { stats, news, achievements, externalLinks } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

/* ── Animated counter hook ── */
function useCountUp(rawValue: string) {
  const isNum = /^\d+/.test(rawValue);
  const numericEnd = isNum ? parseInt(rawValue) : 0;
  const suffix = rawValue.replace(/^\d+/, '');
  const [count, setCount] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isNum) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTriggered(true); },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isNum]);

  useEffect(() => {
    if (!triggered) return;
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * numericEnd));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [triggered, numericEnd]);

  return { displayValue: isNum ? `${count}${suffix}` : rawValue, ref };
}

/* ── Animation variants ── */
const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

/* ── Section label component ── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>
  );
}

/* ── Stat card ── */
function StatCard({ id, value, label, labelHi }: (typeof stats)[0]) {
  const { displayValue, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center px-4">
      <div className="font-display text-4xl md:text-5xl font-bold text-gradient-gold mb-1">
        {displayValue}
      </div>
      <p className="text-foreground font-semibold text-sm">{label}</p>
      <p className="text-muted-foreground text-xs mt-0.5">{labelHi}</p>
    </div>
  );
}

/* ── Why-choose feature ── */
const features = [
  { icon: BookOpen, title: 'Quality Education', sub: 'Panchpadiya & Panchmukhi teaching methods' },
  { icon: FlaskConical, title: 'Modern Labs', sub: 'Well-equipped science & computer laboratories' },
  { icon: Dumbbell, title: 'Sports Excellence', sub: 'State & national level sports achievements' },
  { icon: Trophy, title: 'Board Results', sub: 'Consistently outstanding UP Board results' },
];

/* ── Program preview card ── */
const programPreviews = [
  {
    range: 'Class VI – VIII',
    title: 'Junior Section',
    subtitle: 'जूनियर कक्षाएँ',
    description: 'Strong foundation with Hindi, English, Mathematics, Science, Sanskrit, and Computer.',
    color: 'from-blue-600 to-blue-800',
    href: '/programs',
  },
  {
    range: 'Class IX – X',
    title: 'High School',
    subtitle: 'हाईस्कूल',
    description: 'UP Board curriculum with Science, Mathematics, Social Studies, and vocational subjects.',
    color: 'from-indigo-600 to-indigo-800',
    href: '/programs',
    featured: true,
  },
  {
    range: 'Class XI – XII',
    title: 'Intermediate',
    subtitle: 'इण्टरमीडिएट',
    description: 'Three streams — Science, Arts, and Commerce — preparing students for higher education.',
    color: 'from-primary to-blue-900',
    href: '/programs',
  },
];

/* ── Main component ── */
export default function HomePage() {
  const { data: managedContent } = useManagedContent();
  return (
    <Layout>
      {/* 1. Hero */}
      <HeroSlider />

      {/* 2. Notice bar */}
      <NoticeBar />

      {/* 3. Stats band */}
      <section className="py-14 px-4 bg-white border-b border-border/40" aria-label="School statistics">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border"
          >
            {stats.map((s) => (
              <motion.div key={s.id} variants={fadeUp}>
                <StatCard {...s} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. About snippet */}
      <section className="section-padding cream-bg" aria-labelledby="about-heading">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>Our Story</SectionLabel>
              <h2 id="about-heading" className="font-display text-3xl md:text-4xl font-bold text-primary mb-4 leading-snug">
                SSPD SVM Inter College,{' '}
                <span className="italic">Kasganj</span>
              </h2>
              <span className="gold-line mb-6 block" />
            </motion.div>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-4">
              विद्या भारती अखिल भारतीय शिक्षण संस्थान से अनुप्राणित यह विद्यालय सन् 1972 से नगर कासगंज में शिक्षा एवं संस्कार का उत्कृष्ट केंद्र है।
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-6">
              माध्यमिक शिक्षा परिषद उत्तर प्रदेश से मान्यता प्राप्त यह संस्था कक्षा 6 से इंटरमीडिएट तक के छात्रों को गुणवत्तापूर्ण शिक्षा प्रदान करती है। 1994 में हाईस्कूल एवं 1997 में इंटरमीडिएट की मान्यता प्राप्त हुई।
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-primary text-white font-semibold text-sm px-6 py-3 rounded-full hover:bg-primary/90 transition-all hover:scale-105 shadow-md shadow-primary/20"
              >
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/faculty"
                className="inline-flex items-center gap-2 border border-primary/30 text-primary font-semibold text-sm px-6 py-3 rounded-full hover:bg-primary/6 transition-all"
              >
                Meet Faculty <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-primary/20" />
            <img
              src="https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2026/04/photos-1-768x512.png"
              alt="School building and campus"
              className="w-full rounded-2xl object-cover shadow-xl shadow-primary/12"
              style={{ aspectRatio: '4/3' }}
              loading="lazy"
            />
            {/* floating badge */}
            <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-lg px-5 py-3 border border-border/50">
              <p className="font-display font-bold text-2xl text-primary">1972</p>
              <p className="text-muted-foreground text-xs">Year of Establishment</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="section-padding school-gradient" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <SectionLabel>हम क्यों</SectionLabel>
          <h2 id="why-heading" className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            Why Choose SSPD SVM?
          </h2>
          <p className="text-white/65 max-w-xl mx-auto text-sm md:text-base">
            Nurturing young minds with academic excellence, moral values, and all-round development since 1972.
          </p>
        </div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="premium-card bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center group hover:bg-white/15"
            >
              <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-amber-950" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{f.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 6. Academic Programs Preview */}
      <section className="section-padding bg-white" aria-labelledby="programs-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Academics</SectionLabel>
            <h2 id="programs-heading" className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
              Academic Programs
            </h2>
            <span className="gold-line mx-auto block mb-4" />
            <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
              Comprehensive curriculum from Class VI to XII across Science, Arts, and Commerce streams.
            </p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {programPreviews.map((prog, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`premium-card rounded-2xl overflow-hidden shadow-md relative ${prog.featured ? 'ring-2 ring-amber-400 ring-offset-2' : ''}`}
              >
                {prog.featured && (
                  <div className="absolute top-4 right-4 bg-amber-400 text-amber-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 z-10">
                    <Star className="w-3 h-3" /> Popular
                  </div>
                )}
                <div className={`bg-gradient-to-br ${prog.color} p-7 text-white`}>
                  <p className="text-white/60 text-xs font-medium tracking-wider uppercase mb-2">{prog.range}</p>
                  <h3 className="font-display text-2xl font-bold mb-0.5">{prog.title}</h3>
                  <p className="text-white/70 text-sm">{prog.subtitle}</p>
                </div>
                <div className="p-6 bg-white border-t border-border/30">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{prog.description}</p>
                  <Link
                    href={prog.href}
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm group"
                  >
                    View Subjects
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. News + Quick Links */}
      <section className="section-padding cream-bg" aria-labelledby="news-heading">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
          {/* News column */}
          <div className="lg:col-span-2">
            <div className="flex items-end justify-between mb-8">
              <div>
                <SectionLabel>Updates</SectionLabel>
                <h2 id="news-heading" className="font-display text-2xl md:text-3xl font-bold text-primary">
                  Latest News & Events
                </h2>
              </div>
            </div>
            <div className="space-y-5">
              {(managedContent?.news ?? news).map((item) => {
                const d = new Date(item.date);
                const month = d.toLocaleString('en', { month: 'short' }).toUpperCase();
                const day = d.getDate();
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex gap-5 bg-white rounded-2xl p-5 shadow-sm border border-border/40 hover:shadow-md hover:border-primary/20 transition-all group premium-card"
                  >
                    {/* Date badge */}
                    <div className="flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 school-gradient rounded-xl text-white">
                      <span className="text-[10px] font-bold tracking-widest text-white/70">{month}</span>
                      <span className="font-display text-2xl font-bold leading-none">{day}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-base mb-1 group-hover:text-primary transition-colors">
                        {item.titleEn}
                      </h3>
                      <p className="text-amber-600 text-xs font-medium mb-2">
                        {'titleHi' in item ? item.titleHi : item.title}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick access */}
            <div>
              <SectionLabel>Important</SectionLabel>
              <h2 className="font-display text-2xl font-bold text-primary mb-5">Quick Access</h2>
              <div className="space-y-2.5">
                {[
                  { label: 'Academic Programs', href: '/programs', icon: BookOpen },
                  { label: 'Faculty & Staff', href: '/faculty', icon: Users },
                  { label: 'Photo Gallery', href: '/gallery', icon: Trophy },
                  { label: 'Downloads', href: '/downloads', icon: ArrowRight },
                  { label: 'Contact Us', href: '/contact', icon: ArrowRight },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between bg-white rounded-xl px-4 py-3.5 shadow-sm border border-border/40 hover:border-primary/30 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-primary/60" />
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            {/* External links */}
            <div className="bg-white rounded-2xl p-5 border border-border/40 shadow-sm">
              <h3 className="font-semibold text-foreground text-sm mb-4 flex items-center gap-2">
                <span className="w-3 h-0.5 gold-gradient rounded" />
                External Links
              </h3>
              <ul className="space-y-2.5">
                {externalLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Achievements */}
      <section className="section-padding school-gradient" aria-labelledby="achievements-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>उपलब्धियाँ</SectionLabel>
            <h2 id="achievements-heading" className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
              Our Achievements
            </h2>
            <span className="gold-line mx-auto block" />
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {achievements.map((achievement, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-start gap-3 bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/14 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-white/85 text-sm leading-relaxed">{achievement}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 9. CTA Band */}
      <section className="py-20 px-4 bg-white" aria-label="Admission call to action">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionLabel>Join Us</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-4">
              Begin Your Journey With Us
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Enrol your child in an institution that blends academic rigor with Indian values. Admissions for 2024–25 are now open.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="gold-gradient text-amber-950 font-bold px-8 py-4 rounded-full text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-amber-300/30"
              >
                Apply for Admission
              </Link>
              <Link
                href="/about"
                className="border-2 border-primary/25 text-primary font-semibold px-8 py-4 rounded-full text-base hover:bg-primary/6 transition-all"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
