import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { administrationFaculty } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function Faculty() {
  return (
    <Layout title="Faculty">
      {/* Page Hero */}
      <div className="school-gradient py-14 px-4 text-center text-white">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">संकाय</span>
          <h1 className="text-2xl md:text-4xl font-bold mt-2">Administration & Faculty</h1>
          <p className="text-white/70 mt-2 text-sm">प्रशासन एवं संकाय</p>
        </motion.div>
      </div>

      {/* Administration Faculty */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Administration</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Administrative Faculty</h2>
            <p className="text-muted-foreground text-sm mt-1">प्रशासनिक कर्मचारी</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6"
          >
            {administrationFaculty.map((member) => (
              <motion.div
                key={member.nameEn}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all overflow-hidden text-center"
              >
                <div className="bg-muted/40 p-6 flex justify-center">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.nameEn}
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md group-hover:border-primary/30 transition-colors"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        el.style.display = 'none';
                        const parent = el.parentElement!;
                        parent.innerHTML = `<div class="w-24 h-24 rounded-full bg-primary/10 border-4 border-white shadow-md flex items-center justify-center"><svg class="h-10 w-10 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>`;
                      }}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm text-foreground leading-snug">{member.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{member.nameEn}</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary">
                      {member.role}
                    </span>
                  </div>
                  <p className="text-xs text-secondary font-medium mt-1.5">{member.roleEn}</p>
                  {member.qualification && (
                    <p className="text-[10px] text-muted-foreground mt-1 border-t border-border pt-1.5">
                      {member.qualification}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teaching Faculty Note */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">Teaching Faculty</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              विद्यालय में अनुभवी एवं योग्य शिक्षक-शिक्षिकाओं की एक समर्पित टीम है जो
              छात्रों के सर्वांगीण विकास के लिए प्रतिबद्ध है। सभी विषयों के लिए विशेषज्ञ
              शिक्षक उपलब्ध हैं।
            </p>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: '50+', desc: 'Total Staff' },
                { label: '30+', desc: 'Teaching Staff' },
                { label: '10+', desc: 'Office Staff' },
                { label: '100%', desc: 'Qualified' },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-xl p-4 border border-border shadow-sm">
                  <p className="text-2xl font-bold text-primary">{s.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
