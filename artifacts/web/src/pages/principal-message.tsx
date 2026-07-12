import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Link } from 'wouter';
import { ArrowLeft, Quote } from 'lucide-react';

const BASE = 'https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/';

export default function PrincipalMessagePage() {
  return (
    <Layout title="Principal's Message">
      {/* Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Link href="/about" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white/80 text-xs mb-6 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to About Us
            </Link>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">प्रधानाचार्य</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">Principal's Message</h1>
            <p className="text-white/60 font-display text-xl italic">प्रधानाचार्य के अन्तर्मन से</p>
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
                  src={`${BASE}bhupendra-ji.jpg`}
                  alt="Shri Bhupendra Kumar Singh — Principal"
                  className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-2xl border-4 border-amber-400/60 shadow-xl"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 gold-gradient rounded-full flex items-center justify-center shadow">
                  <Quote className="w-3.5 h-3.5 text-amber-950" />
                </div>
              </div>
              <div>
                <p className="text-amber-400 text-xs font-bold tracking-[0.18em] uppercase mb-2">Principal / प्रधानाचार्य</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">श्री भूपेन्द्र कुमार सिंह</h2>
                <p className="text-white/60 text-sm mt-1">Shri Bhupendra Kumar Singh</p>
                <p className="text-white/40 text-xs mt-0.5">M.A.(Eng.), B.Ed.</p>
              </div>
            </div>

            {/* Message body */}
            <div className="px-8 py-10">
              <div className="w-12 h-1 gold-gradient rounded-full mb-8" />

              <div className="space-y-5 text-foreground leading-[1.9]" lang="hi">
                <p className="text-lg font-medium text-primary font-display">आत्मीय अभिभावक बन्धु,</p>
                <p>
                  महान विचारक पं० दीनदयाल उपाध्याय ने कहा है कि संस्कृति, ज्ञान, चरित्र के संगम से शिक्षा तीर्थराज प्रयाग बन जाती है। वास्तव में सरस्वती विद्या मन्दिर तीर्थराज प्रयाग के समान-सा पवित्र लिए सर्वागीण बाल विकास के लिए प्रतिबद्ध है।
                </p>
                <p>
                  शारीरिक, प्राणिक, मानसिक, नैतिक एवं आध्यात्मिक दृष्टि से विकसित युवा राष्ट्र-जीवन के संरक्षण और सम्वर्धन की गारण्टी है। हमारा शुद्ध और सात्विक प्रयास है कि विद्या भारती के लक्ष्य के अनुरूप छात्रों का सर्वागीण विकास हो, परन्तु व्यक्ति निर्माण की अतीव कष्ट साध्य साधना में अभिभावकों के सहयोग की परम आवश्यकता है।
                </p>
                <p>
                  भारतीय षड्‌ दर्शनों में आदर्श शिष्य (छात्र) को शिक्षा की प्रमुख शर्त माना गया है। यदि छात्र आदर्श नहीं होगा तो लक्ष्य के अनुरूप विकास असम्भव होगा। यह स्मरणीय है कि विद्या विनय देती है परन्तु विनय से पात्रता प्राप्त होती है।
                </p>
              </div>

              {/* Shloka */}
              <div className="my-8 bg-primary/4 border-l-4 border-amber-400 rounded-r-2xl px-6 py-5" lang="sa">
                <p className="text-primary font-display text-base md:text-lg font-semibold leading-relaxed italic">
                  "काक चेष्टा बको ध्यानं, श्वान निद्रा तथैव च।<br />
                  स्वल्पाहारी, गृहत्यागी, विद्यार्थी पंच लक्षणम्‌।।"
                </p>
                <p className="text-muted-foreground text-xs mt-3 leading-relaxed" lang="hi">
                  ज्ञान प्राप्ति के लिए विद्यार्थी में कौवे जैसी चतुराई, बगुले जैसा ध्यान, कुत्ते जैसी नींद, अल्पाहारी और गृहत्यागी मनोवृत्ति का होना आवश्यक है।
                </p>
              </div>

              <div className="space-y-4 text-foreground leading-[1.9]" lang="hi">
                <p>
                  अतः अभिभावक का दायित्व है कि वह अपने पाल्य को विद्याध्ययन के कालखण्ड में उक्त का सतत्‌ स्मरण कराते रहें और स्वयं भी इसका ध्यान रखें उपभोक्‍तावादी दृष्टिकोण से बचें। आज के संक्रमित वातावरण से स्वयं को तथा अपने परिवार को बचाकर रखें।
                </p>
                <p>
                  विद्यालय को अपना सम्पूर्ण सहयोग, स्नेह प्रदान करें। मुझे विश्वास है कि आपका पाल्य एक योग्य सुसंस्कृत, राष्ट्रभक्त, मानवीय मूल्यों से अलंकृत भारत माता का सपूत बनकर यहाँ से सेवार्थ प्रस्थान करेगा।
                </p>
              </div>

              {/* Signature */}
              <div className="mt-10 pt-8 border-t border-border/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 inline-block">
                  <p className="text-amber-700 text-xs font-semibold mb-1" lang="hi">शुभकामनाओं सहित धन्यवाद! आपका स्नेहाकांक्षी</p>
                  <p className="font-display text-xl font-bold text-primary">– भूपेन्द्र कुमार सिंह</p>
                  <p className="text-muted-foreground text-xs mt-0.5">प्रधानाचार्य, श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर</p>
                </div>
                <Link href="/faculty" className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline">
                  <ArrowLeft className="w-3.5 h-3.5" /> Administration Faculty
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
