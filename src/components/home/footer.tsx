'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, MapPin, Mail, Phone, Camera, Users, Music2, Briefcase } from 'lucide-react';
const faqs = [
  {
    question: 'How do I purchase the products?',
    answer: 'Browse our catalog, add the templates you need to your cart, and check out securely online. You will get instant access to download your files right after payment.',
  },
  {
    question: 'Can I request custom calculators or templates?',
    answer: 'Yes! Use our Custom Request form to tell us what you need, and our team will get back to you with a tailored solution and quote.',
  },
  {
    question: 'What file formats are included?',
    answer: 'Depending on the product, you will receive Excel (.xlsx), AutoCAD (.dwg), SketchUp (.skp), Word (.docx), or PDF files, along with any relevant guides.',
  },
  {
    question: 'Are these one-time purchases?',
    answer: 'Yes, each purchase is a one-time payment for a single-user license. Free updates are included for 12 months after purchase.',
  },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Camera },
  { label: 'Facebook', href: 'https://facebook.com', icon: Users },
  { label: 'TikTok', href: 'https://tiktok.com', icon: Music2 },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: Briefcase },
];

const quickLinks = [
  { label: 'Terms & Reference', href: '/terms' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/custom-request' },
];

export default function Footer() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="bg-[#04152F] py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center text-3xl font-bold text-white">FAQ</h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-blue-600" />

          <div className="mt-8 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="overflow-hidden rounded-xl bg-white">
                  <button onClick={() => setOpenIndex(isOpen ? null : idx)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                    <span className="text-sm font-semibold text-[#04152F] sm:text-base">{faq.question}</span>
                    <Plus size={18} className={`shrink-0 text-[#04152F] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`} />
                  </button>
                  {isOpen && <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-6 text-slate-500">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#04152F] pb-6 pt-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Logo + description */}
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">CS</span>
                <span className="text-lg font-bold text-white">Civsite Studio</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">Professional civil engineering templates, calculation sheets, and project-ready tools built for engineers, by engineers.</p>
            </div>

            {/* Contact */}
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blue-400" />
                <span>
                  123 Civil Avenue, Suite 500
                  <br />
                  Engineering District, New York, NY 10001, USA
                </span>
              </div>
              <a href="mailto:hello@civsitestudio.com" className="flex items-center gap-2.5 transition hover:text-white">
                <Mail size={16} className="shrink-0 text-blue-400" />
                hello@civsitestudio.com
              </a>
              <a href="tel:+19295550123" className="flex items-center gap-2.5 transition hover:text-white">
                <Phone size={16} className="shrink-0 text-blue-400" />
                +1 (929) 555-0123
              </a>
            </div>

            {/* Follow Us */}
            <div>
              <h4 className="font-semibold text-white">Follow Us</h4>
              <div className="mt-4 space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-slate-400 transition hover:text-white">
                      <Icon size={16} />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white">Quick Links</h4>
              <div className="mt-4 space-y-3">
                {quickLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="block text-sm text-slate-400 transition hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Civsite Studio. All rights reserved</div>
        </div>
      </footer>
    </>
  );
}
