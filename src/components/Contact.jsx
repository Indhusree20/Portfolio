import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { CODING_PROFILES, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import SectionHeading from './SectionHeading';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const githubUrl = CODING_PROFILES.find((p) => p.id === 'github')?.url;
  const linkedinUrl = CODING_PROFILES.find((p) => p.id === 'linkedin')?.url;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Indhusree,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n(${form.email.trim()})`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatus({
          type: 'error',
          text:
            data?.error ||
            'Unable to submit right now. You can use the email client or copy option below.',
          showMailFallback: true,
        });
        return;
      }

      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        text: data.message || 'Thank you! Your message has been received.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Backend API is unreachable. You can send directly via your email app or copy your message to ${PERSONAL_INFO.email}.`,
        showMailFallback: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PERSONAL_INFO.email}\nFrom: ${form.name.trim() || 'Visitor'} <${
      form.email.trim() || 'not-provided'
    }>\nSubject: ${form.subject.trim() || 'Portfolio Inquiry'}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to access clipboard. You can email ${PERSONAL_INFO.email} directly.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-[#080D1A] bg-grid-dark border-t border-slate-800/60 text-[#F8FAFC] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#3B82F6]/10 blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Amazing Together."
          subtitle="I'm always interested in exploring innovative ideas, collaborating on exciting projects, and connecting with people who share a passion for technology."
          theme="dark"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl glass-navy animated-border-card text-[#F8FAFC] p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold">Direct Contact Details</h3>
              <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                Send a message through the form or reach out directly via email, LinkedIn, or GitHub.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#101A2D]/85 border border-slate-800 hover:border-[#3B82F6]/60 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/15 text-[#22D3EE] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-semibold">
                      Email
                    </p>
                    <p className="text-sm font-medium text-[#F8FAFC] group-hover:text-[#22D3EE] truncate transition-colors">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#101A2D]/85 border border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#94A3B8] font-semibold">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#F8FAFC]">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap gap-3">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#101A2D] hover:bg-[#172540] border border-slate-700/80 text-[#F8FAFC] transition-colors"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#101A2D] hover:bg-[#172540] border border-slate-700/80 text-[#F8FAFC] transition-colors"
                >
                  <FaGithub className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Accessible Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-navy rounded-3xl p-7 sm:p-9 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/35 ${
                      errors.name ? 'border-red-500' : 'border-slate-700/80 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/35 ${
                      errors.email ? 'border-red-500' : 'border-slate-700/80 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, opportunity, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/35 ${
                    errors.subject ? 'border-red-500' : 'border-slate-700/80 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#CBD5E1] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share a bit about what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full px-4 py-3 rounded-xl bg-[#080D1A]/85 border text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/35 resize-y ${
                    errors.message ? 'border-red-500' : 'border-slate-700/80 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`rounded-xl p-3.5 text-xs sm:text-sm space-y-2 ${
                    status.type === 'success'
                      ? 'bg-emerald-950/60 text-emerald-200 border border-emerald-500/40'
                      : 'bg-red-950/60 text-red-200 border border-red-500/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                    )}
                    <span>{status.text}</span>
                  </div>
                  {status.showMailFallback && (
                    <div className="pl-6">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 font-semibold underline hover:text-white"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App instead</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] shadow-md shadow-[#3B82F6]/20 transition-all cursor-pointer disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#CBD5E1] bg-[#101A2D] hover:bg-[#172540] border border-slate-700/80 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
