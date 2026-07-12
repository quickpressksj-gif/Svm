import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Link } from 'wouter';
import { ArrowLeft, Quote } from 'lucide-react';

const BASE = 'https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/';

export default function GuardianPage() {
  return (
    <Layout title="By The Guardian">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 40%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white/80 text-xs mb-6 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to About Us
            </Link>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">संरक्षक</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">By The Guardian</h1>
            <p className="text-white/60 font-display text-xl italic">संरक्षक के अन्तर्मन से</p>
            <div className="w-16 h-1 gold-gradient rounded-full mt-5" />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <section className="section-padding cream-bg">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-lg border border-border/30 overflow-hidden"
          >
            {/* Profile strip */}
            <div className="school-gradient px-8 py-8 flex flex-col sm:flex-row items-center sm:items-end gap-6">
              <div className="relative flex-shrink-0">
                <img
                  src={`${BASE}daga-ji.jpg`}
                  alt="Shri Krishna Kumar Daga — Guardian"
                  className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-2xl border-4 border-amber-400/60 shadow-xl"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 gold-gradient rounded-full flex items-center justify-center shadow">
                  <Quote className="w-3.5 h-3.5 text-amber-950" />
                </div>
              </div>
              <div>
                <p className="text-amber-400 text-xs font-bold tracking-[0.18em] uppercase mb-2">Guardian / संरक्षक</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">श्री कृष्ण कुमार डागा</h2>
                <p className="text-white/60 text-sm mt-1">Shri Krishna Kumar Daga</p>
              </div>
            </div>

            {/* Message body */}
            <div className="px-8 py-10">
              {/* Gold opening bar */}
              <div className="w-12 h-1 gold-gradient rounded-full mb-8" />

              <div className="prose prose-sm md:prose-base max-w-none text-foreground leading-[1.9] space-y-5" lang="hi">
                <p className="text-lg font-medium text-primary font-display">संरक्षक के अन्तर्मन से</p>
                <p>
                  विद्या भारती अखिल भारतीय शिक्षण संस्थान से अनुप्राणित कासगंज में अवस्थित 'श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर इण्टर कॉलेज, कासगंज', शिक्षा जगत का यशस्वी संस्थान है। मुझे गर्व है कि यह विद्यालय गति के साथ प्रगति के पथ पर अग्रसर है।
                </p>
                <p>
                  शिक्षा के साथ-साथ भारतीय जीवन-मूल्यों पर आधारित संस्कारों की उज्ज्वल परम्परा इसका वैशिष्ट्य है। राष्ट्र-जीवन की वर्तमान चुनौतियों का धैर्य व साहसपूर्वक सामना करने वाली सुसंस्कृत, चरित्रवान युवा पीढ़ी का निर्माण हमारी प्रतिबद्धता है।
                </p>
              </div>

              {/* Signature */}
              <div className="mt-10 pt-8 border-t border-border/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 inline-block">
                  <p className="text-amber-600 text-xs font-bold tracking-widest uppercase mb-1">ईश्वर आपको यशस्विता प्रदान करे।</p>
                  <p className="font-display text-xl font-bold text-primary">– कृष्ण कुमार डागा</p>
                  <p className="text-muted-foreground text-xs mt-0.5">संरक्षक, श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर</p>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> About Our School
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
