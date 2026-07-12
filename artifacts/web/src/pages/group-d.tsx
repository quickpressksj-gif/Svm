import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Users } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { groupDStaff } from '@/data/school';

const BASE = 'https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/';
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.04 } } };

const roleGroups = ['All', 'लैब बॉय', 'कर्मचारी', 'वाहन चालक', 'सफाईकर्मी'];

export default function GroupDPage() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return groupDStaff.filter(f => {
      const matchRole = role === 'All' || f.role.startsWith(role);
      const matchQuery = !q || f.name.toLowerCase().includes(q) || f.role.toLowerCase().includes(q);
      return matchRole && matchQuery;
    });
  }, [query, role]);

  return (
    <Layout title="Group D Staff">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 55% 35%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">कर्मचारीगण</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">Group D Staff</h1>
            <p className="text-white/60 font-display text-lg italic">कर्मचारीगण (Staff Members)</p>
            <div className="w-16 h-1 gold-gradient rounded-full mt-4" />
          </motion.div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="bg-white border-b border-border/40 py-4 px-4 sticky top-[64px] z-20 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search staff…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:border-primary bg-muted/30"
              aria-label="Search Group D staff"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground" />
            {roleGroups.map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  role === r
                    ? 'school-gradient text-white shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="text-muted-foreground text-xs ml-auto">{filtered.length} members</span>
        </div>
      </div>

      <section className="section-padding cream-bg">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-border/40 overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" aria-label="Group D staff list">
                <thead>
                  <tr className="school-gradient text-white/90">
                    <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider w-12">Sr.</th>
                    <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Name / नाम</th>
                    <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Designation / पद</th>
                    <th className="px-5 py-3.5 text-left font-semibold text-xs tracking-wider">Qualification / शैक्षिक योग्यता</th>
                  </tr>
                </thead>
                <motion.tbody
                  variants={stagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.05 }}
                >
                  {filtered.map((member, i) => (
                    <motion.tr
                      key={i}
                      variants={fadeUp}
                      className={`border-t border-border/30 hover:bg-amber-50/40 transition-colors ${i % 2 === 0 ? '' : 'bg-muted/20'}`}
                    >
                      <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">{String(i + 1).padStart(2, '0')}</td>
                      <td className="px-5 py-3.5 font-semibold text-foreground">{member.name}</td>
                      <td className="px-5 py-3.5">
                        <span className="inline-block bg-primary/8 text-primary text-xs font-medium px-2.5 py-0.5 rounded-full">
                          {member.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground text-xs">{member.qualification}</td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>No results found.</p>
            </div>
          )}

          {/* Group photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg border border-border/40"
          >
            <img
              src={`${BASE}office-faculty-1024x333.png`}
              alt="Staff group photo"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
