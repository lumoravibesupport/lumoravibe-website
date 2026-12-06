import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { submitNetlifyForm } from '../utils/netlifyForms';

export default function EshopView({ onBackToOverview }) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('Brand Partner');
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [summary, setSummary] = useState(null);
  const [netlifySent, setNetlifySent] = useState(false);

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(`LumoraVibe E-Shop Coming Soon Inquiry (${data.role})`);
    const body = encodeURIComponent(
      [
        'LumoraVibe E-Shop - Early Access / Coming Soon Summary',
        '------------------------------------------------------',
        `Email: ${data.email}`,
        `Company / Brand: ${data.company}`,
        `Role: ${data.role}`,
      ].join('\n')
    );
    return `mailto:cs@lumora-vibe.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const cleanEmail = email.trim();
    const cleanCompany = company.trim();
    const entrySummary = {
      email: cleanEmail,
      company: cleanCompany || 'Not provided',
      role,
    };

    let sentToNetlify = false;
    try {
      await submitNetlifyForm('waitlist', {
        email: cleanEmail,
        company: cleanCompany,
        role,
      });
      sentToNetlify = true;
    } catch {
      sentToNetlify = false;
    }

    setNetlifySent(sentToNetlify);
    setSummary(entrySummary);
    setStatus('success');
    setEmail('');
    setCompany('');

    if (typeof window !== 'undefined') {
      window.location.href = buildMailtoUrl(entrySummary);
    }
  };

  return (
    <main className="relative overflow-hidden py-16 sm:py-24 min-h-[calc(100vh-140px)]">
      {/* Soft ambient glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-[#B87333]/20 via-[#9A5B2A]/10 to-transparent blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-20 w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-[#1A2A3A]/10 via-[#B87333]/10 to-transparent blur-3xl animate-float-delayed"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <button
            type="button"
            onClick={onBackToOverview}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 border border-[#B87333]/25 text-sm font-semibold text-[#1A2A3A] hover:bg-[#F3ECE4] transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-[#9A5B2A]" />
            <span>Back to Overview</span>
          </button>
        </div>

        {/* Hero Teaser Card */}
        <div className="glass-panel rounded-[2rem] p-8 sm:p-12 shadow-editorial border border-[#B87333]/30 relative overflow-hidden">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A2A3A] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em]">
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              Coming Soon
            </span>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#1A2A3A] leading-[1.12]">
              LumoraVibe E-Shop:{' '}
              <span className="text-bronze-gradient block sm:inline">
                Boundaryless Commerce, Direct.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
              Our curated digital storefront is coming soon—connecting global shoppers and wholesale
              buyers directly with curated international brands and cross-border fulfillment through
              Hong Kong.
            </p>
          </div>

          {/* Waitlist / Inquiry Form */}
          <div className="mt-10 pt-8 border-t border-[#B87333]/20">
            {status === 'success' && summary ? (
              <div className="rounded-2xl bg-[#F3ECE4] border border-[#B87333]/30 p-6 sm:p-8 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#1A2A3A] text-[#B87333] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#1A2A3A]">Submission Summary</h2>
                      <p className="text-sm text-[#4A5568] mt-1">
                        {netlifySent
                          ? 'Your details were submitted and prepared for '
                          : 'Your details are ready below and opened in your mail client for '}
                        <a
                          href="mailto:cs@lumora-vibe.com"
                          className="font-semibold text-[#9A5B2A] hover:underline"
                        >
                          cs@lumora-vibe.com
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setSummary(null);
                    }}
                    className="self-start sm:self-center px-4 py-2 rounded-full bg-white text-xs font-semibold text-[#1A2A3A] border border-[#B87333]/25 hover:bg-[#FAF8F5]"
                  >
                    Submit Another
                  </button>
                </div>

                <div className="rounded-xl bg-white/90 border border-[#B87333]/20 p-4 text-sm text-[#1A2A3A] space-y-1.5">
                  <p>
                    <span className="font-semibold">Email:</span> {summary.email}
                  </p>
                  <p>
                    <span className="font-semibold">Company / Brand:</span> {summary.company}
                  </p>
                  <p>
                    <span className="font-semibold">Interest Role:</span> {summary.role}
                  </p>
                </div>

                <div>
                  <a
                    href={buildMailtoUrl(summary)}
                    className="text-xs font-semibold text-[#9A5B2A] hover:underline"
                  >
                    Open email to cs@lumora-vibe.com again
                  </a>
                </div>
              </div>
            ) : (
              <form
                name="waitlist"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="waitlist" />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                  </label>
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#1A2A3A]">
                    Request Early Access &amp; Launch Updates
                  </h2>
                  <span className="text-xs font-medium text-[#9A5B2A]">
                    Priority invites for Brands &amp; Buyers
                  </span>
                </div>

                <div className="grid sm:grid-cols-12 gap-3.5">
                  <div className="sm:col-span-5">
                    <label htmlFor="waitlist-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="waitlist-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address *"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="waitlist-company" className="sr-only">
                      Company or Brand
                    </label>
                    <input
                      id="waitlist-company"
                      name="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company / Brand (optional)"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#B87333]/25 text-sm text-[#1A2A3A] placeholder:text-[#4A5568]/60 focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label htmlFor="waitlist-role" className="sr-only">
                      Interest role
                    </label>
                    <select
                      id="waitlist-role"
                      name="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#B87333]/25 text-sm text-[#1A2A3A] focus:outline-none focus:border-[#9A5B2A] focus:ring-2 focus:ring-[#B87333]/20"
                    >
                      <option value="Brand Partner">Brand Partner</option>
                      <option value="Retail Buyer / Broker">Retail Buyer / Broker</option>
                      <option value="Early Shopper">Early Shopper</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#4A5568]">
                    Questions before launch? Contact{' '}
                    <a
                      href="mailto:cs@lumora-vibe.com"
                      className="font-semibold text-[#9A5B2A] hover:underline"
                    >
                      cs@lumora-vibe.com
                    </a>
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1A2A3A] text-[#FAF8F5] text-sm font-semibold hover:bg-[#253A50] disabled:opacity-60 shadow-editorial transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4 text-[#B87333]" />
                    <span>{status === 'submitting' ? 'Submitting...' : 'Submit'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
