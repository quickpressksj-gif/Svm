import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Briefcase } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { officeFaculty } from '@/data/school';

const BASE = 'https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/';
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

export default function OfficeFacultyPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return officeFaculty;
    return officeFaculty.filter(f =>
      f.name.toLowerCase().includes(q) ||
      f.nameEn.toLowerCase().includes(q) ||
      f.role.toLowerCase().includes(q) ||
      f.qualification.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Layout title="Office Faculty">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 40% 50%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">कार्यालय संकाय</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">Office Faculty</h1>
            <p className="text-white/60 font-display text-lg italic">कार्यालय संकाय (Office Faculty)</p>
            <div className="w-16 h-1 gold-gradient rounded-full mt-4" />
          </motion.div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border-b border-border/40 py-4 px-4 sticky top-[64px] z-20 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search office staff…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:border-primary bg-muted/30"
              aria-label="Search office faculty"
            />
          </div>
          <span className="text-muted-foreground text-xs">{filtered.length} member{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <section className="section-padding cream-bg">
        <div className="max-w-5xl mx-auto">
          {/* Cards grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-14"
          >
            {filtered.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="premium-card bg-white border border-border/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-md"
              >
                <div className="flex gap-4 p-5">
                  <div className="relative flex-shrink-0">
                    <img
                      src={`${BASE}${member.imageSlug}`}
                      alt={member.nameEn}
                      className="w-20 h-20 object-cover rounded-xl border-2 border-amber-200"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.nameEn)}&background=1a3a6e&color=fbbf24&size=80`;
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground leading-snug">{member.name}</p>
                    <p className="text-muted-foreground text-xs mb-2">{member.nameEn}</p>
                    <span className="inline-block bg-primary/8 text-primary text-xs font-medium px-2.5 py-0.5 rounded-full mb-1.5">
                      {member.role}
                    </span>
                    <p className="text-xs text-amber-600 font-medium">{member.roleEn}</p>
                    {member.qualification && (
                      <p className="text-muted-foreground text-xs mt-1.5 flex items-center gap-1.5">
                        <Briefcase className="w-3 h-3" />{member.qualification}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Group photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg border border-border/40"
          >
            <img
              src={`${BASE}office-faculty-1024x333.png`}
              alt="Office faculty group photo"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
