import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { schoolInfo } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';
import { useToast } from '@/hooks/use-toast';

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-amber-500 text-xs font-bold tracking-[0.22em] uppercase mb-3">{children}</p>;
}

/* Floating-label input */
function FloatInput({
  id, label, type = 'text', value, onChange, required, autoComplete
}: {
  id: string; label: string; type?: string;
  value: string; onChange: (v: string) => void;
  required?: boolean; autoComplete?: string;
}) {
  return (
    <div className="float-label-group">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        required={required}
        autoComplete={autoComplete}
        aria-required={required}
      />
      <label htmlFor={id}>
        {label}{required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
    </div>
  );
}

/* Floating-label textarea */
function FloatTextarea({
  id, label, value, onChange, required, rows = 4
}: {
  id: string; label: string; value: string;
  onChange: (v: string) => void; required?: boolean; rows?: number;
}) {
  return (
    <div className="float-label-group">
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        required={required}
        rows={rows}
        aria-required={required}
        style={{ resize: 'vertical', minHeight: `${rows * 1.75}rem` }}
      />
      <label htmlFor={id}>
        {label}{required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
    </div>
  );
}

const contactCards = [
  {
    icon: Phone,
    title: 'Phone',
    titleHi: 'फोन',
    content: schoolInfo.phone,
    isArray: true,
    href: (v: string) => `tel:${v}`,
  },
  {
    icon: Mail,
    title: 'Email',
    titleHi: 'ईमेल',
    content: [schoolInfo.email],
    isArray: false,
    href: (v: string) => `mailto:${v}`,
  },
  {
    icon: MapPin,
    title: 'Address',
    titleHi: 'पता',
    content: [schoolInfo.address],
    isArray: false,
    href: () => 'https://maps.google.com/maps?q=Amanpur+Marg,+Kasganj,+Uttar+Pradesh',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    titleHi: 'कार्यालय समय',
    content: ['Mon – Sat: 8:00 AM – 2:00 PM', 'Sunday: Closed'],
    isArray: true,
    href: null,
  },
];

type FormState = {
  name: string; phone: string; email: string;
  subject: string; message: string; grade: string;
};

const initial: FormState = { name: '', phone: '', email: '', subject: '', message: '', grade: '' };

export default function ContactPage() {
  const { data: managedContent } = useManagedContent();
  const displaySchoolInfo = managedContent?.schoolInfo ?? schoolInfo;
  const contactCards = [
    {
      icon: Phone,
      title: 'Phone',
      titleHi: 'फोन',
      content: displaySchoolInfo.phone,
      isArray: true,
      href: (v: string) => `tel:${v}`,
    },
    {
      icon: Mail,
      title: 'Email',
      titleHi: 'ईमेल',
      content: [displaySchoolInfo.email],
      isArray: false,
      href: (v: string) => `mailto:${v}`,
    },
    {
      icon: MapPin,
      title: 'Address',
      titleHi: 'पता',
      content: [displaySchoolInfo.address],
      isArray: false,
      href: () => displaySchoolInfo.mapUrl,
    },
    {
      icon: Clock,
      title: 'Office Hours',
      titleHi: 'कार्यालय समय',
      content: ['Mon – Sat: 8:00 AM – 2:00 PM', 'Sunday: Closed'],
      isArray: true,
      href: null,
    },
  ];
  const [form, setForm] = useState<FormState>(initial);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  const set = (key: keyof FormState) => (val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, kind: 'contact' }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error ?? 'Unable to send your message.');
      }
      setSent(true);
      toast({ title: 'Message Sent!', description: 'We will get back to you within 1–2 business days.' });
    } catch (error) {
      toast({ title: 'Message could not be sent', description: error instanceof Error ? error.message : 'Please try again.', variant: 'destructive' });
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm(initial);
    setSent(false);
  };

  return (
    <Layout title="Contact Us">
      {/* Page Hero */}
      <div className="school-gradient pt-28 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 30%, hsl(38 92% 50%) 0%, transparent 55%)' }}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-amber-400 text-xs font-bold tracking-[0.22em] uppercase mb-4">संपर्क</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4">Contact Us</h1>
            <div className="w-16 h-1 gold-gradient rounded-full mb-5" />
            <p className="text-white/65 text-base md:text-lg max-w-xl">
              We'd love to hear from you. Reach out for admissions, enquiries, or any information about our school.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Contact cards */}
      <section className="py-12 px-4 bg-white border-b border-border/40" aria-label="Contact information">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {contactCards.map((card, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="premium-card bg-white border border-border/40 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/20 text-center"
              >
                <div className="w-12 h-12 school-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <card.icon className="w-5 h-5 text-amber-300" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-0.5">{card.title}</h3>
                <p className="text-muted-foreground text-xs mb-3">{card.titleHi}</p>
                {card.content.map((v, j) => (
                  card.href ? (
                    <a
                      key={j}
                      href={card.href(v)}
                      target={card.title === 'Address' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="block text-primary font-medium text-sm hover:text-primary/70 transition-colors leading-relaxed"
                    >
                      {v}
                    </a>
                  ) : (
                    <p key={j} className="text-muted-foreground text-sm leading-relaxed">{v}</p>
                  )
                ))}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding cream-bg" aria-labelledby="contact-form-heading">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 id="contact-form-heading" className="font-display text-3xl font-bold text-primary mb-2">
              Send us a Message
            </h2>
            <p className="text-muted-foreground text-sm mb-8">
              हमसे संपर्क करें — प्रवेश, जानकारी, या किसी भी प्रश्न के लिए।
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-200 rounded-3xl p-10 text-center"
              >
                <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-5" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-emerald-800 mb-3">Message Sent!</h3>
                <p className="text-emerald-700 text-sm mb-6 leading-relaxed">
                  Thank you for reaching out. Our team will respond to your enquiry within 1–2 business days.
                </p>
                <button
                  onClick={handleReset}
                  className="border border-emerald-300 text-emerald-700 font-medium text-sm px-6 py-2.5 rounded-full hover:bg-emerald-100 transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-3xl shadow-md border border-border/40 p-8 space-y-5"
                aria-label="Contact form"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <FloatInput
                    id="contact-name"
                    label="Full Name"
                    value={form.name}
                    onChange={set('name')}
                    required
                    autoComplete="name"
                  />
                  <FloatInput
                    id="contact-phone"
                    label="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    autoComplete="tel"
                  />
                </div>
                <FloatInput
                  id="contact-email"
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                />

                {/* Grade select */}
                <div className="relative">
                  <select
                    id="contact-grade"
                    value={form.grade}
                    onChange={(e) => set('grade')(e.target.value)}
                    className="w-full px-4 py-3.5 border border-border rounded-lg bg-white text-sm text-foreground appearance-none focus:border-primary focus:outline-none focus:ring-0 cursor-pointer"
                    aria-label="Enquiry for class"
                  >
                    <option value="">Enquiry for Class (optional)</option>
                    <option value="vi-viii">Class VI – VIII (Junior)</option>
                    <option value="ix-x">Class IX – X (High School)</option>
                    <option value="xi-xii-sci">Class XI – XII, Science</option>
                    <option value="xi-xii-arts">Class XI – XII, Arts</option>
                    <option value="xi-xii-com">Class XI – XII, Commerce</option>
                    <option value="general">General Enquiry</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                    ▾
                  </div>
                </div>

                <FloatInput
                  id="contact-subject"
                  label="Subject"
                  value={form.subject}
                  onChange={set('subject')}
                  required
                />
                <FloatTextarea
                  id="contact-message"
                  label="Message"
                  value={form.message}
                  onChange={set('message')}
                  required
                  rows={5}
                />

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 gold-gradient text-amber-950 font-bold py-4 rounded-2xl text-base hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02]"
                  aria-live="polite"
                >
                  {sending ? (
                    <>
                      <span className="w-4 h-4 border-2 border-amber-900/40 border-t-amber-900 rounded-full animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" /> Send Message
                    </>
                  )}
                </button>

                <p className="text-muted-foreground text-xs text-center">
                  Fields marked with <span className="text-red-500">*</span> are required. We respect your privacy.
                </p>
              </form>
            )}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <SectionLabel>Location</SectionLabel>
            <h2 className="font-display text-3xl font-bold text-primary mb-2">Find Us on Map</h2>
            <p className="text-muted-foreground text-sm mb-6">
              हमें ढूंढें — {displaySchoolInfo.address}
            </p>

            <div className="rounded-3xl overflow-hidden shadow-xl border border-border/40 bg-muted">
              <iframe
                src={displaySchoolInfo.mapUrl}
                width="100%"
                height="420"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing location of ${displaySchoolInfo.nameEn}`}
              />
            </div>

            {/* Directions card */}
            <div className="bg-white border border-border/40 rounded-2xl p-5 shadow-sm">
              <h3 className="font-semibold text-foreground text-sm mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                How to Reach Us
              </h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="font-medium text-foreground w-20 flex-shrink-0">By Road:</span>
                  Amanpur Marg, easily accessible from Kasganj Bus Stand (1.5 km)
                </li>
                <li className="flex gap-2">
                  <span className="font-medium text-foreground w-20 flex-shrink-0">By Rail:</span>
                  Kasganj Railway Station (2 km), auto-rickshaws available
                </li>
                <li className="flex gap-2">
                  <span className="font-medium text-foreground w-20 flex-shrink-0">Landmark:</span>
                  Near Amanpur Chowk, Kasganj
                </li>
              </ul>
              <a
                href="https://maps.google.com/maps?q=Amanpur+Marg,+Kasganj,+Uttar+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
