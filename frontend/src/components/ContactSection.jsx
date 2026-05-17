import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Mail, MapPin, Phone, Globe, MessageCircle, Heart } from 'lucide-react';
import { submitContact, submitNewsletter } from '../api/axios';

const ContactSection = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [newsletter, setNewsletter] = useState('');
  const [status, setStatus] = useState('');
  const [nlStatus, setNlStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await submitContact(form);
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    try {
      await submitNewsletter(newsletter);
      setNlStatus('subscribed');
      setNewsletter('');
      setTimeout(() => setNlStatus(''), 3000);
    } catch {
      setNlStatus('error');
      setTimeout(() => setNlStatus(''), 3000);
    }
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-dark-lighter">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-sans tracking-[0.25em] uppercase border border-saffron/20 text-saffron/80 mb-6">Get In Touch</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <div className="section-divider mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-glow w-full px-5 py-4 rounded-xl text-cream font-sans text-sm placeholder:text-text-muted" />
                <input type="email" placeholder="Your Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-glow w-full px-5 py-4 rounded-xl text-cream font-sans text-sm placeholder:text-text-muted" />
              </div>
              <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-glow w-full px-5 py-4 rounded-xl text-cream font-sans text-sm placeholder:text-text-muted" />
              <textarea placeholder="Your Message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-glow w-full px-5 py-4 rounded-xl text-cream font-sans text-sm placeholder:text-text-muted resize-none" />
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className="flex items-center gap-2 px-8 py-4 rounded-full font-sans font-semibold text-sm tracking-wider uppercase bg-gradient-to-r from-saffron to-saffron-dark text-dark shadow-lg shadow-saffron/25 disabled:opacity-50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={16} />
                {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent!' : status === 'error' ? 'Try Again' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>

          {/* Info + Newsletter */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {[
                { icon: MapPin, label: 'Visit Us', value: 'Spice Trade Center, Mumbai, India' },
                { icon: Mail, label: 'Email Us', value: 'hello@evergreenspices.com' },
                { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 glass rounded-xl p-5">
                  <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={22} className="text-saffron" />
                  </div>
                  <div>
                    <p className="text-text-muted text-xs font-sans tracking-wider uppercase">{item.label}</p>
                    <p className="text-cream font-sans text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="glass rounded-2xl p-8">
              <h3 className="font-serif text-xl font-bold text-cream mb-2">Subscribe to Newsletter</h3>
              <p className="text-text-secondary text-sm font-sans mb-4">Get updates on new spice blends and exclusive offers.</p>
              <form onSubmit={handleNewsletter} className="flex gap-3">
                <input type="email" placeholder="your@email.com" required value={newsletter} onChange={(e) => setNewsletter(e.target.value)} className="input-glow flex-1 px-4 py-3 rounded-xl text-cream font-sans text-sm placeholder:text-text-muted" />
                <motion.button type="submit" className="px-6 py-3 rounded-xl bg-saffron text-dark font-sans font-semibold text-sm" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {nlStatus === 'subscribed' ? 'Done!' : 'Join'}
                </motion.button>
              </form>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              {[Globe, MessageCircle, Heart].map((Icon, i) => (
                <motion.a key={i} href="#" className="w-12 h-12 rounded-xl glass flex items-center justify-center text-text-secondary hover:text-saffron hover:bg-saffron/10 transition-all" whileHover={{ y: -4 }}>
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
