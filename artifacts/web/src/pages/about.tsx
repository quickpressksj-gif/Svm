import { motion } from 'framer-motion';
import { CheckCircle2, BookOpen, Dumbbell, Star } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { achievements, schoolInfo } from '@/data/school';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function About() {
  return (
    <Layout title="About Us">
      {/* Page Hero */}
      <div className="school-gradient py-14 px-4 text-center text-white">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">Our Story</span>
          <h1 className="text-2xl md:text-4xl font-bold mt-2">About Our School</h1>
          <p className="text-white/70 mt-2 text-sm">हमारे बारे में</p>
        </motion.div>
      </div>

      {/* School History */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <span className="text-xs font-semibold tracking-widest uppercase text-secondary">History</span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-5">
                {schoolInfo.name}
              </h2>
              <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                <p>
                  विद्या भारती अखिल भारतीय शिक्षण संस्थान से अनुप्राणित कासगंज में अवस्थित
                  'श्री सूरज प्रसाद डागा सरस्वती विद्या मन्दिर इण्टर कॉलेज, कासगंज',
                  शिक्षा जगत का यशस्वी संस्थान है।
                </p>
                <p>
                  यह विद्यालय सन् 1972 से नगर में कक्षा 6, 7, 8 के बालकों की श्रेष्ठ शिक्षा
                  का एक उचित माध्यम रहा है। सन् 1973 में इस विद्यालय के लिए स्व. श्री सूरज
                  प्रसाद जी डागा की प्रथम पुण्य स्मृति में उदारमना श्री वीरेन्द्रपाल जी डागा
                  एवं उनके परिवारीजनों ने लगभग 3 एकड़ भूखण्ड भवन निर्माण हेतु सहर्ष दान दिया।
                </p>
                <p>
                  समाज के सहयोग से एक विशाल कक्ष, कक्षा-कक्ष तथा प्रयोगशालाओं सहित भवन
                  बनकर तैयार है। 1994 में हाईस्कूल की एवं 1997 में इण्टरमीडिएट की मान्यता
                  प्राप्त हुई। तब से विद्यालय निरन्तर प्रगति पथ पर है।
                </p>
                <p>
                  यह विद्यालय नगर का ही नहीं बल्कि जनपद एवं प्रदेश का उच्च कोटि का शिक्षा
                  संस्थान है। नगर के अलावा सुदूर ग्रामीण अंचलों से तथा आसपास के कस्बों से
                  विद्यार्थी विद्याध्ययन के लिए आते हैं।
                </p>
              </div>
            </motion.div>

            {/* Key Info Box */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}>
              <div className="bg-muted/50 rounded-2xl p-6 border border-border">
                <h3 className="font-bold text-lg mb-5 text-foreground">School Profile</h3>
                <dl className="space-y-4">
                  {[
                    { label: 'Established', value: '1972' },
                    { label: 'Affiliation', value: schoolInfo.affiliationEn },
                    { label: 'Organization', value: 'Vidya Bharati Akhil Bharatiya Shikshan Sansthan' },
                    { label: 'High School Recognition', value: '1994' },
                    { label: 'Intermediate Recognition', value: '1997' },
                    { label: 'Land Area', value: 'Approx. 3 Acres' },
                    { label: 'Medium', value: 'Hindi' },
                    { label: 'Classes', value: 'VI to XII' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-3">
                      <dt className="text-xs font-semibold text-muted-foreground w-40 shrink-0 pt-0.5">{item.label}</dt>
                      <dd className="text-sm text-foreground font-medium">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teaching Methods */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">विशेषतायें</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">विद्यालय की विशेषतायें</h2>
            <p className="text-muted-foreground text-sm mt-2">Unique features of our school</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: BookOpen,
                title: 'पंचपदीय शिक्षण पद्धति',
                titleEn: 'Panchpadiya Teaching Technique',
                desc: 'बाल मनोविज्ञान पर आधारित बाल केन्द्रित शिक्षण पद्धति जिसमें अधीति, बोध, अभ्यास, प्रयोग एवं प्रसार के आयामों द्वारा छात्रों को विषय ज्ञान स्पष्ट कराया जाता है।',
              },
              {
                icon: Star,
                title: 'पंचमुखी शिक्षण पद्धति',
                titleEn: 'Panchmukhi Teaching Technique',
                desc: 'छात्रों के सर्वार्गीण विकास की दृष्टि से शारीरिक, मानसिक, व्यावसायिक, नैतिक एवं आध्यात्मिक विकास पर ध्यान दिया जाता है।',
              },
              {
                icon: Dumbbell,
                title: 'खेलकूद एवं शारीरिक शिक्षा',
                titleEn: 'Sports & Physical Education',
                desc: 'विद्यालय में खेलकूद को विशेष महत्व दिया जाता है। क्षेत्रीय एवं राष्ट्रीय स्तर पर छात्रों ने पदक प्राप्त किए हैं।',
              },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="bg-white rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-base text-foreground">{item.title}</h3>
                <p className="text-xs text-secondary font-medium mt-0.5 mb-3">{item.titleEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">उपलब्धियाँ</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Our Achievements</h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
          >
            {achievements.map((ach, i) => (
              <motion.div key={i} variants={fadeUp} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{ach}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="section-padding bg-muted/40">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-8">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Message</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2">Principal's Message</h2>
            <p className="text-muted-foreground text-sm mt-1">प्रधानाचार्य का संदेश</p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-white rounded-2xl p-8 border border-border shadow-sm"
          >
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="shrink-0">
                <img
                  src="https://www.shrisurajprasaddagasvmickasganj.com/wp-content/uploads/2024/07/shri-bhupendra-1.png"
                  alt="Principal"
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary/20"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.src = '';
                    el.className = 'w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center';
                  }}
                />
                <p className="text-center text-sm font-semibold mt-2 text-foreground">श्री भूपेंद्र कुमार सिंह</p>
                <p className="text-center text-xs text-muted-foreground">प्रधानाचार्य</p>
              </div>
              <div>
                <div className="text-4xl text-primary/20 font-serif leading-none mb-2">"</div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  शिक्षा के साथ-साथ भारतीय जीवन-मूल्यों पर आधारित संस्कारों की उज्ज्वल
                  परम्परा इस विद्यालय का वैशिष्ट्य है। राष्ट्र-जीवन की वर्तमान चुनौतियों
                  का धैर्य व साहसपूर्वक सामना करने वाली सुसंस्कृत, चरित्रवान युवा पीढ़ी
                  का निर्माण हमारी प्रतिबद्धता है।
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  मुझे गर्व है कि यह विद्यालय गति के साथ प्रगति के पथ पर अग्रसर है।
                  विद्यालय का उद्देश्य केवल परीक्षा उत्तीर्ण कराना नहीं है, बल्कि एक
                  समग्र व्यक्तित्व का निर्माण करना है।
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
