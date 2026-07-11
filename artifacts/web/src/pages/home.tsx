import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  BookOpen,
  Users,
  Award,
  Microscope,
  Calendar,
  Download,
  Phone,
  ArrowRight,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import HeroSlider from '@/components/sections/HeroSlider';
import NoticeBar from '@/components/sections/NoticeBar';
import { schoolInfo, stats, news, achievements, externalLinks } from '@/data/school';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <HeroSlider />

      {/* Notice Bar */}
      <NoticeBar />

      {/* Stats */}
      <section className="py-8 bg-white border-b border-border">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <motion.div key={stat.id} variants={fadeUp} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground/70">{stat.labelHi}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* About Snippet */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-secondary mb-3">
                Our Story
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight mb-4">
                {schoolInfo.shortName}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                विद्या भारती अखिल भारतीय शिक्षण संस्थान से अनुप्राणित यह विद्यालय सन् 1972 से
                नगर कासगंज में शिक्षा एवं संस्कार का उत्कृष्ट केन्द्र है। माध्यमिक शिक्षा परिषद
                उत्तर प्रदेश द्वारा मान्यता प्राप्त यह संस्था कक्षा 6 से इण्टरमीडिएट तक के
                छात्रों को गुणवत्तापूर्ण शिक्षा प्रदान करती है।
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                विद्यालय में 1994 में हाईस्कूल और 1997 में इण्टरमीडिएट की मान्यता प्राप्त हुई।
                तब से विद्यालय निरन्तर प्रगति पथ पर है।
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Read More <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: BookOpen, title: 'Quality Education', desc: 'Panchpadiya & Panchmukhi teaching methods' },
                { icon: Microscope, title: 'Modern Labs', desc: 'Well-equipped science and computer laboratories' },
                { icon: Trophy, title: 'Sports Excellence', desc: 'State & national level sports achievements' },
                { icon: GraduationCap, title: 'Board Results', desc: 'Consistently outstanding UP board results' },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="bg-white rounded-xl p-5 shadow-sm border border-border hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding school-gradient text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">हम क्यों</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-3">Why Choose SSPD SVM?</h2>
            <p className="text-white/75 max-w-xl mx-auto text-sm mb-10">
              Nurturing young minds with academic excellence, moral values and all-round development since 1972.
            </p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { icon: Award, label: 'Excellence', labelHi: 'उत्कृष्टता' },
              { icon: Users, label: 'Good Environment', labelHi: 'अच्छा माहौल' },
              { icon: BookOpen, label: 'Dedicated Faculty', labelHi: 'समर्पित शिक्षक' },
              { icon: Trophy, label: 'Full Support', labelHi: 'पूर्ण समर्थन' },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeUp} className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition-colors">
                <div className="w-12 h-12 rounded-full bg-yellow-400/20 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-6 w-6 text-yellow-300" />
                </div>
                <p className="font-semibold text-sm">{item.label}</p>
                <p className="text-white/60 text-xs mt-0.5">{item.labelHi}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* News & Notices */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Latest News */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Updates</span>
                  <h2 className="text-xl font-bold mt-1">Latest News & Events</h2>
                </div>
                <Link href="/news" className="text-sm text-primary hover:underline flex items-center gap-1">
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="space-y-4"
              >
                {news.map((item) => (
                  <motion.div
                    key={item.id}
                    variants={fadeUp}
                    className="flex gap-4 p-4 bg-muted/40 rounded-xl border border-border hover:border-primary/30 hover:shadow-sm transition-all"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-lg bg-primary flex flex-col items-center justify-center text-white text-center">
                      <span className="text-sm font-bold leading-none">{new Date(item.date).getDate()}</span>
                      <span className="text-[9px] uppercase mt-0.5">{new Date(item.date).toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground">{item.titleEn}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Quick Links Sidebar */}
            <div>
              <div className="mb-6">
                <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Important</span>
                <h2 className="text-xl font-bold mt-1">Quick Access</h2>
              </div>
              <div className="space-y-2">
                {[
                  { icon: Calendar, label: 'Academic Programs', href: '/programs' },
                  { icon: Users, label: 'Faculty & Staff', href: '/faculty' },
                  { icon: Download, label: 'Downloads', href: '/downloads' },
                  { icon: Phone, label: 'Contact Us', href: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 p-3.5 bg-muted/40 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-4.5 w-4.5 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>

              {/* External Links */}
              <div className="mt-6 p-4 bg-muted/40 rounded-xl border border-border">
                <h3 className="font-semibold text-sm mb-3">External Links</h3>
                <ul className="space-y-2">
                  {externalLinks.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">उपलब्धियाँ</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Our Achievements</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {achievements.map((ach, i) => (
              <motion.div key={i} variants={fadeUp} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border shadow-sm">
                <div className="w-7 h-7 rounded-full bg-yellow-400/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Trophy className="h-3.5 w-3.5 text-yellow-600" />
                </div>
                <p className="text-sm text-foreground leading-relaxed">{ach}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 bg-white border-t border-border">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Admissions Open for 2024-25
          </h2>
          <p className="text-muted-foreground mb-6 text-sm">
            Join us for quality education rooted in Indian values. Contact the school office for admission details.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 gold-gradient text-white px-8 py-3 rounded-full text-sm font-semibold shadow-md hover:opacity-90 transition-opacity"
          >
            Enquire Now <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}
