import { motion } from 'framer-motion';
import { Download, FileText, ExternalLink } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { downloads, externalLinks } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function Downloads() {
  return (
    <Layout title="Downloads">
      {/* Page Hero */}
      <div className="school-gradient py-14 px-4 text-center text-white">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">डाउनलोड</span>
          <h1 className="text-2xl md:text-4xl font-bold mt-2">Downloads</h1>
          <p className="text-white/70 mt-2 text-sm">Important Documents & Forms</p>
        </motion.div>
      </div>

      {/* Documents */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-8">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Mandatory Disclosures</span>
            <h2 className="text-xl md:text-2xl font-bold mt-2">Society & Mandatory Documents</h2>
            <p className="text-muted-foreground text-sm mt-1">आवश्यक दस्तावेज</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-3"
          >
            {downloads.map((doc) => (
              <motion.div
                key={doc.title}
                variants={fadeUp}
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border shadow-sm hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{doc.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{doc.titleHi}</p>
                </div>
                <a
                  href={doc.file}
                  className="flex items-center gap-1.5 text-xs font-medium text-primary border border-primary/30 rounded-lg px-3 py-1.5 hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={(e) => { if (doc.file === '#') e.preventDefault(); }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* External Links */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-8">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Important</span>
            <h2 className="text-xl md:text-2xl font-bold mt-2">External Links</h2>
            <p className="text-muted-foreground text-sm mt-1">महत्वपूर्ण लिंक</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {externalLinks.map((link) => (
              <motion.a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border shadow-sm hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <ExternalLink className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {link.title}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
