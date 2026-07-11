import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { GraduationCap, Users, BookOpen, ArrowRight, Award } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { administrationFaculty } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>;
}

const teachingStats = [
  { label: 'Teaching Staff', value: '40+', icon: BookOpen },
  { label: 'Admin Staff', value: '7', icon: Users },
  { label: 'Avg. Experience', value: '15 yrs', icon: Award },
  { label: 'Departments', value: '6', icon: GraduationCap },
];

const departments = [
  'Science & Mathematics',
  'Humanities & Arts',
  'Commerce',
  'Languages (Hindi / English / Sanskrit)',
  'Physical Education',
  'Computer Science',
];

export default function FacultyPage() {
  return (
    <Layout title="Faculty">
      {/* Page Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 40%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">संकाय</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">
              Administration & Faculty
            </h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-2xl">
              Experienced educators and administrators dedicated to shaping the future of every student.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Teaching staff stats */}
      <section className="py-12 px-4 bg-white border-b border-border/40" aria-label="Staff statistics">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {teachingStats.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="text-center p-6 rounded-2xl bg-muted/30 border border-border/40"
              >
                <div className="w-10 h-10 school-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
                  <s.icon className="w-5 h-5 text-amber-300" aria-hidden="true" />
                </div>
                <p className="font-display text-3xl font-bold text-gradient-gold">{s.value}</p>
                <p className="text-muted-foreground text-sm mt-1">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Administration faculty */}
      <section className="section-padding cream-bg" aria-labelledby="admin-faculty-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel>Administration</SectionLabel>
            <h2 id="admin-faculty-heading" className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
              Administrative Faculty
            </h2>
            <span className="block w-16 h-0.5 gold-gradient rounded mx-auto mb-4" />
            <p className="text-muted-foreground text-sm max-w-lg mx-auto">
              Our dedicated administrative team ensures the smooth operation and development of the institution.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {administrationFaculty.map((member, i) => (
              <motion.article
                key={i}
                variants={fadeUp}
                className="premium-card bg-white border border-border/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-primary/20 group text-center"
                aria-label={`${member.nameEn}, ${member.roleEn}`}
              >
                {/* Photo */}
                <div className="relative pt-8 pb-4 flex flex-col items-center school-gradient">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white/25 ring-offset-2 ring-offset-transparent group-hover:ring-amber-400/60 transition-all duration-300">
                      <img
                        src={member.image}
                        alt={member.nameEn}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    {i === 0 && (
                      <div
                        className="absolute -bottom-1 -right-1 w-7 h-7 gold-gradient rounded-full flex items-center justify-center"
                        aria-label="Principal"
                      >
                        <Award className="w-3.5 h-3.5 text-amber-950" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-foreground text-base leading-tight mb-0.5">
                    {member.nameEn}
                  </h3>
                  <p className="text-amber-500 text-xs font-semibold tracking-wide mb-1">{member.roleEn}</p>
                  <p className="text-muted-foreground text-[11px] mb-3">{member.name}</p>
                  {member.qualification && (
                    <div className="inline-flex items-center gap-1.5 bg-primary/6 text-primary rounded-full px-3 py-1 text-xs font-medium">
                      <GraduationCap className="w-3 h-3" aria-hidden="true" />
                      {member.qualification}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Departments */}
      <section className="section-padding bg-white" aria-labelledby="departments-heading">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <SectionLabel>Teaching Departments</SectionLabel>
            <h2 id="departments-heading" className="font-display text-3xl font-bold text-primary mb-3">
              Academic Departments
            </h2>
            <span className="block w-16 h-0.5 gold-gradient rounded mx-auto" />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto"
          >
            {departments.map((dept, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-center gap-3 bg-muted/30 border border-border/40 rounded-xl px-5 py-4 hover:border-primary/25 hover:bg-primary/4 transition-colors"
              >
                <div className="w-2 h-2 rounded-full gold-gradient flex-shrink-0" />
                <p className="text-foreground font-medium text-sm">{dept}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-primary/5 border border-primary/15 rounded-3xl p-8 text-center max-w-2xl mx-auto"
          >
            <Users className="w-10 h-10 text-primary/60 mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-primary mb-2">Our Teaching Team</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Our 40+ qualified and experienced teachers bring dedication and passion to every classroom. Each teacher holds a minimum of a B.Ed. degree, with many holding M.Ed. and subject-specific postgraduate qualifications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 school-gradient text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Questions About Admission?
          </h2>
          <p className="text-white/60 mb-7 text-sm">Our team is happy to help you make the right choice.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 gold-gradient text-amber-950 font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-all hover:scale-105"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}
