import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, BookOpen, Filter } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { teachingFaculty, partTimeFaculty } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.04 } } };

type Category = 'all' | 'provincial' | 'parttime';

export default function TeachingFacultyPage() {
  const { data: managedContent } = useManagedContent();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('all');

  const allFaculty = useMemo(() => [
    ...(managedContent?.faculty.filter(f => f.category === 'teaching').map(f => ({ ...f, type: 'provincial' as const, image: f.imageUrl })) ?? teachingFaculty.map(f => ({ ...f, type: 'provincial' as const, image: '' }))),
    ...partTimeFaculty.map(f => ({ ...f, type: 'parttime' as const })),
  ], [managedContent]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return allFaculty.filter(f => {
      const matchCategory = category === 'all' || f.type === category;
      const matchQuery = !q || f.name.toLowerCase().includes(q) || f.role.toLowerCase().includes(q) || f.qualification.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [allFaculty, query, category]);

  const stats = [
    { value: allFaculty.filter(f => f.type === 'provincial').length, label: 'Provincial Staff', labelHi: 'प्रांतीय' },
    { value: partTimeFaculty.length, label: 'Part-time', labelHi: 'अंशकालीन' },
    { value: allFaculty.length, label: 'Total Faculty', labelHi: 'कुल' },
  ];

  const categories: { value: Category; label: string; labelHi: string }[] = [
    { value: 'all', label: 'All', labelHi: 'सभी' },
    { value: 'provincial', label: 'Provincial', labelHi: 'प्रांतीय' },
    { value: 'parttime', label: 'Part-time', labelHi: 'अंशकालीन' },
  ];

  return (
    <Layout title="Teaching Faculty">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 60% 40%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">शिक्षण संकाय</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">Teaching Faculty</h1>
            <p className="text-white/60 font-display text-lg italic mb-4">प्रांतीय एवं अंशकालीन शिक्षण संकाय</p>
            <div className="w-16 h-1 gold-gradient rounded-full" />
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-border/40 py-5 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-4 max-w-xl mx-auto">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-2xl font-bold text-primary">{s.value}</p>
              <p className="text-muted-foreground text-xs">{s.label}</p>
              <p className="text-muted-foreground text-xs opacity-60">{s.labelHi}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Search + Filter */}
      <div className="bg-white border-b border-border/40 py-4 px-4 sticky top-[64px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search by name, role, or qualification…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:border-primary bg-muted/30"
              aria-label="Search teaching faculty"
            />
          </div>
          {/* Category filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {categories.map(c => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  category === c.value
                    ? 'school-gradient text-white shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <span className="text-muted-foreground text-xs ml-auto flex-shrink-0">
            {filtered.length} member{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Faculty table */}
      <section className="section-padding cream-bg" aria-label="Teaching faculty list">
        <div className="max-w-7xl mx-auto">
          {/* Provincial */}
          {(category === 'all' || category === 'provincial') && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 school-gradient rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-primary">Provincial Teaching Faculty</h2>
                  <p className="text-muted-foreground text-xs">प्रांतीय शिक्षण संकाय</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-border/40 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" aria-label="Provincial teaching staff">
                    <thead>
                      <tr className="school-gradient text-white/90">
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Sr.</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Name / नाम</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Designation / पद</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Qualification / योग्यता</th>
                      </tr>
                    </thead>
                    <motion.tbody
                      variants={stagger}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.1 }}
                    >
                      {filtered
                        .filter(f => f.type === 'provincial')
                        .map((f, i) => (
                          <motion.tr
                            key={i}
                            variants={fadeUp}
                            className={`border-t border-border/30 hover:bg-amber-50/40 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}
                          >
                            <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs w-10">{String(i + 1).padStart(2, '0')}</td>
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-foreground">{f.name}</p>
                              <p className="text-muted-foreground text-xs">{f.nameEn}</p>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="inline-block bg-primary/8 text-primary text-xs font-medium px-2.5 py-1 rounded-full">
                                {f.role}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-muted-foreground text-xs">{f.qualification}</td>
                          </motion.tr>
                        ))}
                    </motion.tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Part-time */}
          {(category === 'all' || category === 'parttime') && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-primary">Part-time Teaching Faculty</h2>
                  <p className="text-muted-foreground text-xs">अंशकालीन शिक्षण संकाय</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-border/40 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" aria-label="Part-time teaching staff">
                    <thead>
                      <tr className="bg-amber-500/90 text-white/90">
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Sr.</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Name / नाम</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Designation / पद</th>
                        <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Qualification / योग्यता</th>
                      </tr>
                    </thead>
                    <motion.tbody
                      variants={stagger}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.1 }}
                    >
                      {filtered
                        .filter(f => f.type === 'parttime')
                        .map((f, i) => (
                          <motion.tr
                            key={i}
                            variants={fadeUp}
                            className={`border-t border-border/30 hover:bg-amber-50/40 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}
                          >
                            <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs w-10">{String(i + 1).padStart(2, '0')}</td>
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-foreground">{f.name}</p>
                              {f.nameEn && <p className="text-muted-foreground text-xs">{f.nameEn}</p>}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-1 rounded-full">
                                {f.role}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-muted-foreground text-xs">{f.qualification}</td>
                          </motion.tr>
                        ))}
                    </motion.tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>No results for "{query}"</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
