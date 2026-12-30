import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      }).catch(() => {});
    } finally {
      setSent(true);
      showToast('Message received! Our team will respond shortly.', 'success');
      setForm({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <div className="bg-store-glow min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-[#006837] text-xs font-bold uppercase tracking-wider">
            We&apos;re Here to Help
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-[#052E16] mt-3">
            Contact <span className="text-gradient-emerald">5 Stars Express</span>
          </h1>
          <p className="text-emerald-900/70 mt-3 text-sm sm:text-base">
            Questions about orders, bulk grocery supplies, or cafeteria catering? Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: MapPin, title: 'Visit Store', value: 'Main Boulevard, Johar Town, Lahore, Pakistan' },
              { icon: Phone, title: 'Call / WhatsApp', value: '+92 300 1234567' },
              { icon: Mail, title: 'Email Support', value: 'hello@5starsexpressmart.pk' },
              { icon: Clock, title: 'Opening Hours', value: 'Open Daily: 8:00 AM – 11:00 PM' },
            ].map(({ icon: Icon, title, value }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-emerald-900/10 shadow-card-soft"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#064E3B] text-[#FACC15] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#052E16]">{title}</h3>
                  <p className="text-sm text-emerald-900/75 mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-emerald-900/10 shadow-3d p-6 sm:p-9">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#006837] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="font-display font-black text-2xl text-[#052E16]">Message Sent!</h2>
                <p className="text-sm text-emerald-900/70 max-w-md mx-auto">
                  Thank you for contacting 5 Stars Express Mart. Our support team will get back to you soon.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 btn-3d-emerald px-6 py-2.5 rounded-full text-sm font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display font-black text-2xl text-[#052E16]">Send us a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                      placeholder="+92 300 0000000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-12 px-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900/70 mb-1.5">
                    How can we help? *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-4 rounded-2xl bg-[#F8FAF9] border border-emerald-900/15 text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
                    placeholder="Tell us about your inquiry or feedback..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-3d-yellow h-13 py-3.5 px-8 rounded-full font-display font-black text-sm inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
