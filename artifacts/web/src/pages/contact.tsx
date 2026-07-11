import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { schoolInfo } from '@/data/school';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <Layout title="Contact Us">
      {/* Page Hero */}
      <div className="school-gradient py-14 px-4 text-center text-white">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-yellow-300 text-xs font-semibold tracking-widest uppercase">संपर्क</span>
          <h1 className="text-2xl md:text-4xl font-bold mt-2">Contact Us</h1>
          <p className="text-white/70 mt-2 text-sm">हमसे संपर्क करें</p>
        </motion.div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-10 px-4 bg-muted/40">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              {
                icon: Phone,
                label: 'Phone',
                hi: 'फ़ोन',
                value: schoolInfo.phone[0],
                value2: schoolInfo.phone[1],
                href: `tel:${schoolInfo.phone[0]}`,
              },
              {
                icon: Mail,
                label: 'Email',
                hi: 'ईमेल',
                value: schoolInfo.email,
                href: `mailto:${schoolInfo.email}`,
              },
              {
                icon: MapPin,
                label: 'Address',
                hi: 'पता',
                value: schoolInfo.address,
              },
              {
                icon: Clock,
                label: 'Office Hours',
                hi: 'कार्यालय समय',
                value: 'Mon – Sat: 8:00 AM – 2:00 PM',
                value2: 'Sunday: Closed',
              },
            ].map((item) => (
              <motion.div key={item.label} variants={fadeUp} className="bg-white rounded-xl p-5 border border-border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="font-semibold text-sm text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground mb-2">{item.hi}</p>
                {item.href ? (
                  <a href={item.href} className="text-xs text-primary hover:underline block">{item.value}</a>
                ) : (
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.value}</p>
                )}
                {item.value2 && <p className="text-xs text-muted-foreground mt-0.5">{item.value2}</p>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Get in Touch</span>
            <h2 className="text-xl md:text-2xl font-bold mt-2 mb-6">Send us a Message</h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-sm text-muted-foreground">Thank you for contacting us. We will get back to you shortly.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                  className="mt-5 text-sm text-primary hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-3.5 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Subject *</label>
                    <select
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors bg-white"
                    >
                      <option value="">Select subject</option>
                      <option value="admission">Admission Enquiry</option>
                      <option value="fees">Fee Information</option>
                      <option value="academics">Academics</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 school-gradient text-white px-6 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Map */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}>
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary">Location</span>
            <h2 className="text-xl md:text-2xl font-bold mt-2 mb-6">Find Us on Map</h2>
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-80">
              <iframe
                title="School Location"
                src="https://maps.google.com/maps?q=Kasganj,+Uttar+Pradesh+207123&output=embed&z=14"
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-4 p-4 bg-muted/40 rounded-xl border border-border">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-foreground">{schoolInfo.shortName}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{schoolInfo.address}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
