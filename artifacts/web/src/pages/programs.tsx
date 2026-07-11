import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { programs } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const levelColors = [
  'bg-blue-50 border-blue-200 text-blue-700',
  'bg-green-50 border-green-200 text-green-700',
  'bg-purple-50 border-purple-200 text-purple-700',
  'bg-orange-50 border-orange-200 text-orange-700',
  'bg-rose-50 border-rose-200 text-rose-700',
];

export default function Programs() {
  return (
    <Layout title="Academic Programs">
      {/* Page Hero */}
      <div className="school-gradient py-14 px-4 text-center text-white">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">शिक्षण</span>
          <h1 className="text-2xl md:text-4xl font-bold mt-2">Academic Programs</h1>
          <p className="text-white/70 mt-2 text-sm">पाठ्यक्रम एवं विषय</p>
        </motion.div>
      </div>

      {/* Intro */}
      <section className="py-10 px-4 bg-muted/40">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">
            शिक्षण – विषय
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            विद्यालय में कक्षा 6 से इण्टरमीडिएट तक के छात्रों के लिए विभिन्न पाठ्यक्रमों की
            व्यवस्था है। माध्यमिक शिक्षा परिषद उत्तर प्रदेश के निर्देशानुसार निम्न विषय
            पढ़ाये जा रहे हैं।
          </p>
        </motion.div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {programs.map((prog, idx) => (
              <motion.div
                key={prog.level}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                {/* Header */}
                <div className="school-gradient p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm leading-snug">{prog.level}</h3>
                      <p className="text-white/70 text-xs">{prog.levelEn}</p>
                    </div>
                  </div>
                </div>

                {/* Subjects */}
                <div className="p-5">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Subjects Offered</p>
                  <ul className="space-y-2">
                    {prog.subjects.map((subj) => (
                      <li key={subj.en} className="flex items-center gap-2.5 group">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm text-foreground">{subj.hi}</span>
                        <span className="text-xs text-muted-foreground ml-auto">{subj.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Count Badge */}
                <div className="px-5 pb-4">
                  <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium ${levelColors[idx % levelColors.length]}`}>
                    {prog.subjects.length} subjects
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Facilities</span>
            <h2 className="text-2xl font-bold mt-2">Learning Facilities</h2>
            <p className="text-muted-foreground text-sm mt-1">सुविधायें</p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {[
              { emoji: '🔬', label: 'Science Lab', hi: 'विज्ञान प्रयोगशाला' },
              { emoji: '💻', label: 'Computer Lab', hi: 'कम्प्यूटर कक्ष' },
              { emoji: '📚', label: 'Library', hi: 'पुस्तकालय' },
              { emoji: '🏟️', label: 'Sports Ground', hi: 'खेल मैदान' },
              { emoji: '🎨', label: 'Art Room', hi: 'कला कक्ष' },
              { emoji: '🏫', label: 'Class Rooms', hi: 'कक्षा-कक्ष' },
            ].map((f) => (
              <motion.div key={f.label} variants={fadeUp} className="bg-white rounded-xl p-4 text-center border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{f.emoji}</div>
                <p className="text-xs font-semibold text-foreground">{f.label}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{f.hi}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
