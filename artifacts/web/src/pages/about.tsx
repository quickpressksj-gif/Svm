import { motion } from 'framer-motion';
import { Link } from 'wouter';
import {
  BookOpen, Heart, Users, Lightbulb, Globe, Leaf,
  Award, CheckCircle2, ArrowRight, Quote
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { achievements, administrationFaculty } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.11 } } };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>;
}

const profileRows = [
  { label: 'Established', value: '1972' },
  { label: 'Affiliation', value: 'UP Madhyamik Shiksha Parishad (UPMSP)' },
  { label: 'Organization', value: 'Vidya Bharati Akhil Bharatiya Shikshan Sansthan' },
  { label: 'High School Recognition', value: '1994' },
  { label: 'Intermediate Recognition', value: '1997' },
  { label: 'Land Area', value: 'Approx. 3 Acres' },
  { label: 'Medium', value: 'Hindi' },
  { label: 'Classes', value: 'VI to XII' },
  { label: 'Location', value: 'Amanpur Marg, Kasganj, UP – 207123' },
];

const panchpadiya = [
  { icon: BookOpen, title: 'ज्ञान', titleEn: 'Gyan', desc: 'Academic knowledge and intellectual development through structured curriculum.' },
  { icon: Heart, title: 'भाव', titleEn: 'Bhav', desc: 'Emotional and spiritual nurturing rooted in Indian values and culture.' },
  { icon: Users, title: 'कौशल', titleEn: 'Kaushal', desc: 'Skill development through practical activities and vocational training.' },
  { icon: Lightbulb, title: 'विवेक', titleEn: 'Vivek', desc: 'Critical thinking, moral judgment, and ethical decision-making.' },
  { icon: Leaf, title: 'संस्कार', titleEn: 'Sanskar', desc: 'Cultural values, discipline, and character building for life.' },
];

const panchmukhi = [
  { icon: BookOpen, title: 'शारीरिक', en: 'Physical' },
  { icon: Heart, title: 'प्राणिक', en: 'Pranic' },
  { icon: Globe, title: 'मानसिक', en: 'Mental' },
  { icon: Lightbulb, title: 'बौद्धिक', en: 'Intellectual' },
  { icon: Leaf, title: 'आत्मिक', en: 'Spiritual' },
];

const timeline = [
  { year: '1972', event: 'School founded under Vidya Bharati in Kasganj with classes VI–VIII.' },
  { year: '1973', event: "Land donated by Shri Virendra Pal Ji Daga in memory of Shri Suraj Prasad Ji Daga. 3-acre campus constructed." },
  { year: '1994', event: 'Recognition granted by UP Madhyamik Shiksha Parishad for High School (Class IX–X).' },
  { year: '1997', event: 'Intermediate (Class XI–XII) recognition granted; Science, Arts, Commerce streams introduced.' },
  { year: '2000s', event: 'Expansion of science laboratories, computer lab, and sports facilities.' },
  { year: 'Today', event: 'Over 2000 students, 50+ faculty members, and consistent board results.' },
];

export default function AboutPage() {
  const principal = administrationFaculty[0];

  return (
    <Layout title="About Us">
      {/* Page Hero */}
      <div className="relative school-gradient pt-28 pb-16 overflow-hidden" aria-label="About page header">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, hsl(38 92% 50%) 0%, transparent 60%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">हमारे बारे में</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              About Our School
            </h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-2xl leading-relaxed">
              A legacy of academic excellence, moral values, and holistic education since 1972 in the heart of Kasganj.
            </p>
          </motion.div>
        </div>
      </div>

      {/* History + Timeline */}
      <section className="section-padding bg-white" aria-labelledby="history-heading">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-start">
          {/* History text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>History</SectionLabel>
              <h2 id="history-heading" className="font-display text-3xl font-bold text-primary mb-4">
                श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर इण्टर कॉलेज
              </h2>
              <span className="gold-line mb-6 block" />
            </motion.div>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-4">
              विद्या भारती अखिल भारतीय शिक्षण संस्थान से अनुप्राणित कासगंज में अवस्थित 'श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर इण्टर कॉलेज, कासगंज', शिक्षा जगत का यशस्वी संस्थान है।
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-4">
              यह विद्यालय सन् 1972 से नगर में कक्षा 6, 7, 8 के बालकों की श्रेष्ठ शिक्षा का एक उचित माध्यम रहा है। सन् 1973 में इस विद्यालय के लिए स्व. श्री सूरज प्रसाद जी डागा की प्रथम पुण्य स्मृति में उदारमना श्री वीरेन्द्रपाल जी डागा एवं उनके परिवारीजनों ने लगभग 3 एकड़ भूखण्ड भवन निर्माण हेतु सहर्ष दान दिया।
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed">
              समाज के सहयोग से एक विशाल कक्ष, कक्षा-कक्ष तथा प्रयोगशालाओं सहित भवन बनकर तैयार है। 1994 में हाईस्कूल एवं 1997 में इंटरमीडिएट की मान्यता प्राप्त हुई। तब से विद्यालय निरंतर प्रगति पथ पर है।
            </motion.p>
          </motion.div>

          {/* Timeline */}
          <div>
            <SectionLabel>Milestones</SectionLabel>
            <h3 className="font-display text-2xl font-bold text-primary mb-6">Our Journey</h3>
            <div className="relative pl-6 border-l-2 border-primary/15 space-y-7">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="relative"
                >
                  {/* dot */}
                  <div className="absolute -left-[1.65rem] top-1 w-4 h-4 rounded-full border-2 border-primary bg-white flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 gold-gradient text-amber-950 text-xs font-bold px-2.5 py-0.5 rounded-full mt-0.5 min-w-[3rem] text-center">
                      {item.year}
                    </span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School Profile Table */}
      <section className="section-padding cream-bg" aria-labelledby="profile-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <SectionLabel>School Profile</SectionLabel>
            <h2 id="profile-heading" className="font-display text-3xl font-bold text-primary mb-3">
              At a Glance
            </h2>
            <span className="gold-line mx-auto block" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-md border border-border/40 overflow-hidden"
          >
            {profileRows.map((row, i) => (
              <div
                key={row.label}
                className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 px-6 py-4 ${i % 2 === 0 ? 'bg-white' : 'bg-muted/40'} border-b border-border/30 last:border-0`}
              >
                <dt className="sm:w-64 text-muted-foreground text-sm font-medium shrink-0">{row.label}</dt>
                <dd className="text-foreground text-sm font-semibold">{row.value}</dd>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teaching Philosophy — Panchpadiya */}
      <section className="section-padding bg-white" aria-labelledby="panchpadiya-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Teaching Philosophy</SectionLabel>
            <h2 id="panchpadiya-heading" className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
              पंचपदीय शिक्षण पद्धति
            </h2>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">Panchpadiya Teaching Method</p>
            <span className="gold-line mx-auto block mt-4" />
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {panchpadiya.map((p, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="premium-card bg-white border border-border/50 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:border-primary/25"
              >
                <div className="w-12 h-12 school-gradient rounded-xl flex items-center justify-center mx-auto mb-4">
                  <p.icon className="w-5 h-5 text-amber-300" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-0.5">{p.title}</h3>
                <p className="text-amber-500 text-xs font-semibold mb-3 tracking-wide">{p.titleEn}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Panchmukhi */}
          <div className="mt-16 text-center mb-10">
            <SectionLabel>Holistic Development</SectionLabel>
            <h2 className="font-display text-3xl font-bold text-primary mb-3">पंचमुखी विकास</h2>
            <p className="text-muted-foreground text-sm uppercase tracking-widest">Panchmukhi (Five-fold) Development</p>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {panchmukhi.map((p, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-center gap-3 bg-primary/6 border border-primary/15 rounded-full px-6 py-3 hover:bg-primary/10 transition-colors"
              >
                <p.icon className="w-4 h-4 text-primary" />
                <span className="font-semibold text-primary text-sm">{p.title}</span>
                <span className="text-muted-foreground text-xs">({p.en})</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="section-padding school-gradient" aria-labelledby="principal-heading">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Message</SectionLabel>
            <h2 id="principal-heading" className="font-display text-3xl font-bold text-white mb-2">
              Principal's Message
            </h2>
            <p className="text-white/55 text-sm">प्रधानाचार्य का संदेश</p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/8 backdrop-blur-sm border border-white/12 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center md:items-start"
          >
            {/* Photo */}
            <div className="flex-shrink-0 text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-amber-400/60 ring-offset-2 ring-offset-transparent">
                  <img
                    src={principal.image}
                    alt={principal.nameEn}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="text-white font-semibold text-sm mt-3">{principal.nameEn}</p>
              <p className="text-amber-300 text-xs">{principal.roleEn}</p>
            </div>
            {/* Quote */}
            <div className="flex-1">
              <Quote className="w-8 h-8 text-amber-400 mb-4 opacity-70" aria-hidden="true" />
              <p className="text-white/80 leading-relaxed text-base mb-4">
                हमारा विद्यालय केवल परीक्षा परिणाम तक सीमित नहीं है। हम प्रत्येक छात्र को एक संपूर्ण व्यक्ति बनाना चाहते हैं — जो न केवल ज्ञान में बल्कि चरित्र, संस्कार और राष्ट्र-भक्ति में भी श्रेष्ठ हो।
              </p>
              <p className="text-white/65 leading-relaxed text-sm">
                Our institution is a temple of learning where every child's potential is nurtured with care, discipline, and the wisdom of Indian educational traditions. We take pride in our students' achievements across academics, sports, and public service.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding cream-bg" aria-labelledby="achievements-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <SectionLabel>उपलब्धियाँ</SectionLabel>
            <h2 id="achievements-heading" className="font-display text-3xl font-bold text-primary mb-3">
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
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-start gap-3 bg-white border border-border/40 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
              >
                <Award className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-foreground text-sm leading-relaxed">{a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 gold-gradient text-amber-950 font-bold px-8 py-4 rounded-full text-base hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-amber-300/25"
        >
          Enquire About Admission <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </Layout>
  );
}
