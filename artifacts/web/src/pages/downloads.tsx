import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';
import Layout from '@/components/layout/Layout';
import { downloads, externalLinks } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>;
}

const documentGroups = [
  {
    group: 'Mandatory Disclosures',
    groupHi: 'अनिवार्य प्रकटीकरण',
    docs: downloads,
  },
];

export default function DownloadsPage() {
  return (
    <Layout title="Downloads">
      {/* Page Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 60%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">डाउनलोड</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Downloads</h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-2xl">
              Important documents, mandatory disclosures, and useful external resources — all in one place.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Notice about documents */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-amber-800 text-sm">
          <Lock className="w-4 h-4 flex-shrink-0 text-amber-500" aria-hidden="true" />
          <p>Some documents are available at the school office. Contact us for certified copies.</p>
        </div>
      </div>

      {/* Documents */}
      <section className="section-padding cream-bg" aria-labelledby="documents-heading">
        <div className="max-w-5xl mx-auto">
          {documentGroups.map((group) => (
            <div key={group.group} className="mb-14">
              <div className="mb-8">
                <SectionLabel>Mandatory Disclosures</SectionLabel>
                <h2 id="documents-heading" className="font-display text-3xl font-bold text-primary mb-2">
                  {group.group}
                </h2>
                <p className="text-muted-foreground text-sm">{group.groupHi}</p>
                <span className="gold-line mt-4 block" />
              </div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="space-y-3"
              >
                {group.docs.map((doc, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex items-center gap-4 bg-white border border-border/40 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all group"
                  >
                    {/* Icon */}
                    <div className="w-10 h-10 school-gradient rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <FileText className="w-4.5 h-4.5 text-amber-300" aria-hidden="true" />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                        {doc.title}
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">{doc.titleHi}</p>
                    </div>

                    {/* Download button */}
                    {doc.file !== '#' ? (
                      <a
                        href={doc.file}
                        download
                        className="flex-shrink-0 flex items-center gap-1.5 gold-gradient text-amber-950 font-semibold text-xs px-4 py-2 rounded-full hover:opacity-90 transition-all hover:scale-105"
                        aria-label={`Download ${doc.title}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="flex-shrink-0 flex items-center gap-1.5 border border-primary/25 text-primary text-xs font-medium px-4 py-2 rounded-full hover:bg-primary/6 transition-all"
                        aria-label={`Request ${doc.title} from school office`}
                      >
                        Request
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* External resources */}
      <section className="section-padding bg-white" aria-labelledby="external-heading">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <SectionLabel>Official Portals</SectionLabel>
            <h2 id="external-heading" className="font-display text-3xl font-bold text-primary mb-2">
              External Resources
            </h2>
            <p className="text-muted-foreground text-sm">Useful government and educational portals</p>
            <span className="gold-line mt-4 block" />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {externalLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                className="premium-card flex items-center gap-4 bg-white border border-border/50 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/25 group"
                aria-label={`Open ${link.title} (opens in new tab)`}
              >
                <div className="w-10 h-10 bg-primary/8 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <ExternalLink className="w-4 h-4 text-primary group-hover:text-white" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {link.title}
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5 truncate">{link.url}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Help CTA */}
      <section className="py-14 px-4 school-gradient text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Need a Specific Document?
          </h2>
          <p className="text-white/60 text-sm mb-7">
            Contact our office and we'll be happy to assist you with any required documents.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 gold-gradient text-amber-950 font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-all hover:scale-105"
          >
            Contact School Office <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </Layout>
  );
}
