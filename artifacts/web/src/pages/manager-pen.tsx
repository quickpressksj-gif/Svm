import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Link } from 'wouter';
import { ArrowLeft, Quote } from 'lucide-react';

const BASE = 'https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/';

const commitments = [
  'छात्रों में हिन्दी, संस्कृत तथा अंग्रेजी भाषा के लिखने, पढ़ने तथा धारा प्रवाह बोलने की क्षमता का विकास करना।',
  'स्थानीय स्तर से राष्ट्रीय स्तर तक शारीरिक, बौद्धिक तथा सांस्कृतिक प्रतिस्पर्धाओं एवं परीक्षाओं में विकास की भावना से भाग लेने की प्रवृत्ति का विकास कराना।',
  'छात्रों में आशावादी दृष्टिकोण पैदा करके उन्हें आदर्श जीवन जीने की कला सिखाना।',
  'छात्रों को स्वयं के प्रति, परिवार, समाज, देश, राष्ट्र एवं विश्व के प्रति कर्तव्य बोध कराना।',
  'छात्रों का शारीरिक, प्राणिक, मानसिक, नैतिक तथा आध्यात्मिक विकास करना।',
  'छात्रों को नवीनतम ज्ञान-विज्ञान की जानकारी देते हुए उनकी शैक्षिक एवं तकनीकी प्रतिभा का विकास कराना।',
  'छात्रों का गौरवशाली भारतीय इतिहास के माध्यम से महापुरुषों के प्रति श्रद्धा एवं सम्मान तथा देश, धर्म और संस्कृति के प्रति ध्येयनिष्ठा का भाव जगाना।',
];

export default function ManagerPenPage() {
  return (
    <Layout title="From The Manager's Pen">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 60%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white/80 text-xs mb-6 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to About Us
            </Link>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">प्रबन्धक</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">From The Manager's Pen</h1>
            <p className="text-white/60 font-display text-xl italic">प्रबन्धक की कलम से</p>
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
                  src={`${BASE}santosh-ji.jpg`}
                  alt="Shri Santosh Kumar Maheshwari — Manager"
                  className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-2xl border-4 border-amber-400/60 shadow-xl"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 gold-gradient rounded-full flex items-center justify-center shadow">
                  <Quote className="w-3.5 h-3.5 text-amber-950" />
                </div>
              </div>
              <div>
                <p className="text-amber-400 text-xs font-bold tracking-[0.18em] uppercase mb-2">Manager / प्रबन्धक</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">श्री सन्तोष कुमार माहेश्वरी</h2>
                <p className="text-white/60 text-sm mt-1">Shri Santosh Kumar Maheshwari</p>
              </div>
            </div>

            {/* Message body */}
            <div className="px-8 py-10">
              <div className="w-12 h-1 gold-gradient rounded-full mb-8" />

              <div className="space-y-5 text-foreground leading-[1.9]" lang="hi">
                <p className="text-lg font-medium text-primary font-display">प्रिय अभिभावक,</p>
                <p>
                  नूतन शिक्षा सत्र की शुभकामनाएँ देते हुए हम हर्ष के साथ अवगत करा रहे हैं कि इस विद्यालय के प्रधानाचार्य एवं आचार्य उच्च शिक्षा प्राप्त योग्य एवं परिश्रमी शिक्षा साधक हैं। विद्यालय की प्रबन्ध कार्यकारिणी समिति के महानुभावों तथा आचार्यों के सक्रिय सहयोग, समर्पित भाव एवं ध्येयनिष्ठा के कारण इस विद्यालय ने समाज में अपना सम्मानजनक स्थान अल्प समय में ही बना लिया है।
                </p>
                <p>
                  हमने अपनी प्रतिबद्धताएँ निश्चित की हैं, जिनके कारण छात्र 'जग सिर मौर बनायें भारत ……' का स्वप्न साकार करेंगे।
                </p>
              </div>

              {/* 7 Commitments */}
              <div className="mt-8 mb-8">
                <h3 className="font-display text-lg font-bold text-primary mb-5 flex items-center gap-2">
                  <span className="w-6 h-6 gold-gradient rounded-full flex items-center justify-center text-amber-950 text-xs font-bold">७</span>
                  हमारी प्रतिबद्धताएँ
                </h3>
                <ol className="space-y-3" lang="hi">
                  {commitments.map((c, i) => (
                    <li key={i} className="flex gap-4 bg-amber-50/60 border border-amber-100 rounded-xl px-5 py-4">
                      <span className="w-7 h-7 school-gradient rounded-full flex items-center justify-center text-amber-300 text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-foreground leading-relaxed text-sm">{c}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 text-foreground leading-[1.9]" lang="hi">
                <p>
                  उक्त प्रतिबद्धताएँ हम पूर्ण करेंगे यह हमारा संकल्प है, किन्तु बड़ा कार्य अकेले केवल संकल्प से नहीं होता, उसमें जन-जन के सहयोग की आवश्यकता होती है। अतः आपका तन-मन-धन से सहयोग वांछित रहेगा।
                </p>
              </div>

              {/* Signature */}
              <div className="mt-10 pt-8 border-t border-border/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 inline-block">
                  <p className="font-display text-xl font-bold text-primary">– सन्तोष कुमार माहेश्वरी</p>
                  <p className="text-muted-foreground text-xs mt-0.5">प्रबन्धक, श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर</p>
                </div>
                <Link href="/about" className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline">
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
