import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import {
  FlaskConical, Monitor, BookOpen, Dumbbell, Microscope,
  Music, Palette, Calculator, Globe, ArrowRight, CheckCircle2
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { programs } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>;
}

const tabs = programs.map((p, i) => ({ ...p, id: i }));

const streamColors = [
  { bg: 'from-blue-600 to-blue-800', light: 'bg-blue-50 text-blue-700 border-blue-200' },
  { bg: 'from-indigo-600 to-indigo-800', light: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { bg: 'from-emerald-600 to-emerald-800', light: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { bg: 'from-purple-600 to-purple-800', light: 'bg-purple-50 text-purple-700 border-purple-200' },
  { bg: 'from-amber-600 to-amber-800', light: 'bg-amber-50 text-amber-700 border-amber-200' },
];

const facilities = [
  { icon: FlaskConical, title: 'Science Laboratory', desc: 'Fully equipped Physics, Chemistry, and Biology labs' },
  { icon: Monitor, title: 'Computer Lab', desc: 'Modern computer facility with internet connectivity' },
  { icon: BookOpen, title: 'Library', desc: 'Rich collection of books, journals, and references' },
  { icon: Dumbbell, title: 'Sports Ground', desc: 'Spacious ground for cricket, football, and athletics' },
  { icon: Microscope, title: 'Biology Lab', desc: 'Well-maintained microscopy and specimen collection' },
  { icon: Music, title: 'Cultural Hall', desc: 'Dedicated space for assemblies and cultural programs' },
  { icon: Palette, title: 'Art Room', desc: 'Creative space for drawing, painting, and craft' },
  { icon: Globe, title: 'Smart Classes', desc: 'Audio-visual aids for interactive learning' },
];

export default function ProgramsPage() {
  const [active, setActive] = useState(0);

  const currentProgram = tabs[active];
  const colors = streamColors[active];

  return (
    <Layout title="Academic Programs">
      {/* Page Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 60%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">शिक्षण</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Academic Programs</h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-2xl">
              Comprehensive education from Class VI to XII across three streams, aligned with UP Board curriculum.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Intro */}
      <section className="py-12 px-4 bg-white border-b border-border/40">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            विद्यालय में कक्षा 6 से इंटरमीडिएट तक के छात्रों के लिए विभिन्न पाठ्यक्रमों की व्यवस्था है। माध्यमिक शिक्षा परिषद उत्तर प्रदेश के निर्देशानुसार निम्न विषय पढ़ाये जा रहे हैं।
          </motion.p>
        </div>
      </section>

      {/* Tab Navigation + Content */}
      <section className="section-padding cream-bg" aria-labelledby="programs-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <SectionLabel>Curriculum</SectionLabel>
            <h2 id="programs-heading" className="font-display text-3xl font-bold text-primary mb-3">
              Subjects Offered
            </h2>
            <span className="block w-16 h-0.5 gold-gradient rounded mx-auto" />
          </div>

          {/* Tabs */}
          <div
            className="flex flex-wrap gap-2 justify-center mb-10"
            role="tablist"
            aria-label="Academic program tabs"
          >
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active === i}
                aria-controls={`tab-panel-${i}`}
                id={`tab-${i}`}
                onClick={() => setActive(i)}
                className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  active === i
                    ? 'bg-primary text-white shadow-md shadow-primary/25'
                    : 'bg-white border border-border/60 text-muted-foreground hover:border-primary/30 hover:text-primary'
                }`}
              >
                <span className="hidden sm:inline">{tab.levelEn}</span>
                <span className="sm:hidden">{tab.levelEn.split('(')[0].trim()}</span>
              </button>
            ))}
          </div>

          {/* Tab panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              id={`tab-panel-${active}`}
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <div className="bg-white rounded-3xl shadow-md border border-border/40 overflow-hidden">
                {/* Stream header */}
                <div className={`bg-gradient-to-r ${colors.bg} p-8 text-white`}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-white/60 text-xs font-bold tracking-widest uppercase mb-2">
                        Stream
                      </p>
                      <h3 className="font-display text-2xl md:text-3xl font-bold mb-1">
                        {currentProgram.levelEn}
                      </h3>
                      <p className="text-white/70 text-base">{currentProgram.level}</p>
                    </div>
                    <div className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-2xl px-6 py-4 text-center">
                      <p className="text-white/70 text-xs font-medium mb-1">Subjects Offered</p>
                      <p className="font-display text-4xl font-bold">{currentProgram.subjects.length}</p>
                    </div>
                  </div>
                </div>

                {/* Subject grid */}
                <div className="p-8">
                  <h4 className="text-xs font-bold text-muted-foreground tracking-widest uppercase mb-5">
                    Subjects Offered
                  </h4>
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
                  >
                    {currentProgram.subjects.map((subject, j) => (
                      <motion.div
                        key={j}
                        variants={fadeUp}
                        className={`flex items-center gap-3 border rounded-xl px-4 py-3 ${colors.light}`}
                      >
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 opacity-70" aria-hidden="true" />
                        <div>
                          <p className="font-medium text-sm">{subject.en}</p>
                          <p className="text-xs opacity-70">{subject.hi}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-white" aria-labelledby="facilities-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Infrastructure</SectionLabel>
            <h2 id="facilities-heading" className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
              School Facilities
            </h2>
            <span className="block w-16 h-0.5 gold-gradient rounded mx-auto mb-4" />
            <p className="text-muted-foreground text-sm max-w-lg mx-auto">
              State-of-the-art facilities to support academic and extracurricular growth.
            </p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {facilities.map((fac, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="premium-card bg-white border border-border/50 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 group"
              >
                <div className="w-12 h-12 school-gradient rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <fac.icon className="w-5 h-5 text-amber-300" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground text-base mb-1.5">{fac.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{fac.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 school-gradient text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 text-xs font-bold tracking-widest uppercase mb-4">Admissions Open</p>
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Join SSPD SVM?
          </h2>
          <p className="text-white/65 mb-8 max-w-md mx-auto text-base">
            Secure your child's place in one of Kasganj's premier educational institutions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 gold-gradient text-amber-950 font-bold px-8 py-4 rounded-full text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-amber-400/25"
          >
            Apply Now <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}
