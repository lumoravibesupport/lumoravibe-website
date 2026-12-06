import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, Send, ShieldCheck } from 'lucide-react';
import { Reveal } from '../hooks/useReveal';
import { submitNetlifyForm } from '../utils/netlifyForms';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  inquiryType: 'Brand Partner Expansion',
  message: '',
};

export default function ConnectSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [summary, setSummary] = useState(null);
  const [netlifySent, setNetlifySent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(
      `LumoraVibe Inquiry: ${data.inquiryType} - ${data.name.trim()}`
    );
    const body = encodeURIComponent(
      [
        'LumoraVibe International - Partnership Inquiry',
        '--------------------------------------------',
        `Full Name: ${data.name.trim()}`,
        `Company / Brand Name: ${data.company.trim() || 'Not provided'}`,
        `Work Email: ${data.email.trim()}`,
        `Partnership Track: ${data.inquiryType}`,
        '',
        'Project & Market Details:',
        data.message.trim(),
      ].join('\n')
    );

    return `mailto:cs@lumora-vibe.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const snapshot = {
      name: formData.name.trim(),
      company: formData.company.trim() || 'Not provided',
      email: formData.email.trim(),
      inquiryType: formData.inquiryType,
      message: formData.message.trim(),
    };

    let sentToNetlify = false;
    try {
      await submitNetlifyForm('connect', formData);
      sentToNetlify = true;
    } catch {
      sentToNetlify = false;
    }

    setNetlifySent(sentToNetlify);
    setSummary(snapshot);
    setStatus('success');
    setFormData(INITIAL_FORM);

    if (typeof window !== 'undefined') {
      window.location.href = buildMailtoUrl(snapshot);
    }
  };

  return (
    <section id="connect" className="py-20 sm:py-28 bg-[#F3ECE4]/60 border-t border-[#B87333]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Inquiries + HK Visual */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A5B2A]">
                  Direct Partnership Desk
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1A2A3A]">
                  Let&apos;s Connect
                </h2>
                <p className="text-base sm:text-lg font-semibold text-[#1A2A3A] leading-relaxed">
                  We invite innovative brands, brokers, and retail partners to build the future of
                  connected global commerce together.
                </p>
                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                  Whether expanding into new international territories or sourcing differentiated,
                  compliant inventory for your distribution channels, LumoraVibe provides the
                  network, speed, and market access your business requires.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5 shadow-glass">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#1A2A3A] text-[#B87333] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1A2A3A]">Direct Inquiries</h3>
                    <p className="text-xs font-medium text-[#9A5B2A]">Response guaranteed.</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#B87333]/15 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#4A5568] font-medium">Email</span>
                    <a
                      href="mailto:cs@lumora-vibe.com"
                      className="font-semibold text-[#1A2A3A] hover:text-[#9A5B2A] transition-colors"
                    >
                      cs@lumora-vibe.com
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#4A5568] font-medium">Web</span>
                    <a
                      href="https://www.lumora-vibe.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1A2A3A] hover:text-[#9A5B2A] transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#B87333]" />
                      <span>www.lumora-vibe.com</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#B87333]/20 relative">
                  <img
                    src="/images/hk-gateway.jpg"
                    alt="Hong Kong free-trade port terminal"
                    className="w-full h-36 object-cover"
                  />
                  <div className="px-4 py-2.5 bg-white/90 text-xs font-medium text-[#4A5568] flex items-center justify-between">
                    <span>Headquartered in Hong Kong</span>
                    <span className="text-[#9A5B2A] font-semibold">Global Gateway</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Connect Form */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-editorial border border-[#B87333]/25">
                {status === 'success' && summary ? (
                  <div className="py-6 space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#F3ECE4] text-[#9A5B2A] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#1A2A3A]">Inquiry Summary</h3>
                        <p className="text-sm text-[#4A5568] mt-1 leading-relaxed">
                          {netlifySent
                            ? 'Your inquiry was submitted and prepared for cs@lumora-vibe.com.'
                            : 'Your inquiry summary is ready below and opened in your mail client for cs@lumora-vibe.com.'}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#FAF8F5] border border-[#B87333]/20 p-5 text-sm text-[#1A2A3A] space-y-2">
                      <p>
                        <span className="font-semibold">Full Name:</span> {summary.name}
                      </p>
                      <p>
                        <span className="font-semibold">Company / Brand Name:</span>{' '}
                        {summary.company}
                      </p>
                      <p>
                        <span className="font-semibold">Work Email:</span> {summary.email}
                      </p>
                      <p>
                        <span className="font-semibold">Partnership Track:</span>{' '}
                        {summary.inquiryType}
                      </p>
                      <div>
                        <p className="font-semibold">Project &amp; Market Details:</p>
                        <p className="text-[#4A5568] whitespace-pre-line mt-0.5">
                          {summary.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <a
                        href={buildMailtoUrl(summary)}
                        className="text-sm font-semibold text-[#9A5B2A] hover:underline"
                      >
                        Open email to cs@lumora-vibe.com again
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle');
                          setSummary(null);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A2A3A] text-[#FAF8F5] text-sm font-semibold hover:bg-[#253A50] transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    name="connect"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input type="hidden" name="form-name" value="connect" />
                    <p className="hidden">
                      <label>
                        Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                      </label>
                    </p>

                    <div className="space-y-1 pb-2 border-b border-[#B87333]/15">
                      <h3 className="text-xl font-bold text-[#1A2A3A]">Start a Conversation</h3>
                      <p className="text-xs sm:text-sm text-[#4A5568]">
                        Share your brand goals or channel sourcing requirements.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="connect-name"
                          className="block text-xs font-semibold text-[#1A2A3A]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="connect-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Alex Chan"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/50 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="connect-company"
                          className="block text-xs font-semibold text-[#1A2A3A]"
                        >
                          Company / Brand Name
                        </label>
                        <input
                          id="connect-company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Organization"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/50 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="connect-email"
                          className="block text-xs font-semibold text-[#1A2A3A]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="connect-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/50 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="connect-type"
                          className="block text-xs font-semibold text-[#1A2A3A]"
                        >
                          Partnership Track
                        </label>
                        <select
                          id="connect-type"
                          name="inquiryType"
                          value={formData.inquiryType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#B87333]/25 text-sm text-[#1A2A3A] focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20 transition-all"
                        >
                          <option value="Brand Partner Expansion">Brand Partner Expansion</option>
                          <option value="Buyer & Channel Sourcing">Buyer &amp; Channel Sourcing</option>
                          <option value="Logistics & Broker Ecosystem">
                            Logistics &amp; Broker Ecosystem
                          </option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="connect-message"
                        className="block text-xs font-semibold text-[#1A2A3A]"
                      >
                        Project &amp; Market Details *
                      </label>
                      <textarea
                        id="connect-message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your product category, target markets, or sourcing needs..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/50 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20 transition-all resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <span className="inline-flex items-center gap-2 text-xs text-[#4A5568]">
                        <ShieldCheck className="w-4 h-4 text-[#B87333]" />
                        Direct to cs@lumora-vibe.com · Response guaranteed.
                      </span>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1A2A3A] text-[#FAF8F5] text-sm font-semibold hover:bg-[#253A50] disabled:opacity-60 shadow-editorial transition-all duration-300 group"
                      >
                        <span>{status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}</span>
                        <Send className="w-4 h-4 text-[#B87333] transition-transform duration-300 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
