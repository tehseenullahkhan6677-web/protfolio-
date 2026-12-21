import { type FormEvent, type RefObject, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_TOPICS,
  PORTFOLIO_PROFILE,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/portfolioData';
import { SectionReveal } from './SectionReveal';

interface ContactProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  onNotify: (message: string) => void;
}

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ nameInputRef, onNotify }: ContactProps) {
  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<{
    mailtoUrl: string;
    whatsappUrl: string;
    subject: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const validate = (values: FormFields): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters in your message.';
    }
    return next;
  };

  const handleChange = (field: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedInquiry) {
      setPreparedInquiry(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedInquiry(null);
      return;
    }

    const formattedBody = [
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Subject: ${fields.subject.trim()}`,
      '',
      fields.message.trim(),
    ].join('\n');

    const whatsappMessage = [
      `Hi Mubashir, I'm ${fields.name.trim()}.`,
      `Subject: ${fields.subject.trim()}`,
      `Reply email: ${fields.email.trim()}`,
      '',
      fields.message.trim(),
    ].join('\n');

    setErrors({});
    setPreparedInquiry({
      mailtoUrl: buildMailtoUrl(fields.subject.trim(), formattedBody),
      whatsappUrl: buildWhatsAppUrl(whatsappMessage),
      subject: fields.subject.trim(),
    });
  };

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(`Copied ${value}`);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      onNotify('Copy failed in this browser');
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hi Mubashir, I visited your portfolio and would like to connect regarding a project or opportunity.'
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 lg:py-28 dark:bg-[#080F1E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Direct Contact Options */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0B1221] dark:text-[#F8FAFC]"
              >
                {PORTFOLIO_PROFILE.contactHeadline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300/90">
                {PORTFOLIO_PROFILE.contactSupporting}
              </p>

              <dl className="mt-9 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                <div className="flex items-start justify-between gap-4 py-4">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${PORTFOLIO_PROFILE.email}`}
                          className="text-sm font-medium text-[#0B1221] transition-colors hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                        >
                          {PORTFOLIO_PROFILE.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PORTFOLIO_PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-300 dark:hover:border-slate-500"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Phone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={PORTFOLIO_PROFILE.phoneHref}
                          className="font-mono text-sm tabular-nums font-medium text-[#0B1221] transition-colors hover:text-[#2563EB] dark:text-slate-100 dark:hover:text-[#60A5FA]"
                        >
                          {PORTFOLIO_PROFILE.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PORTFOLIO_PROFILE.phoneDisplay)}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-300 dark:hover:border-slate-500"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 py-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#0B1221] dark:text-slate-100">
                      {PORTFOLIO_PROFILE.location}
                    </dd>
                  </div>
                </div>
              </dl>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-[#F8FAFC] px-5 py-2.5 text-sm font-medium text-[#0B1221] transition-colors hover:border-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0D1526] dark:text-slate-100 dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight
                  className="h-4 w-4 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Right Column: Validated Form with Quick Topics & Honest Direct Delivery */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-800/90 dark:bg-[#0D1526]">
                {/* Quick topic selector for faster recruiter outreach */}
                <div className="mb-6">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Quick subject select
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CONTACT_TOPICS.map((topic) => {
                      const active = fields.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleChange('subject', topic)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6] dark:text-[#060B16]'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-[#080F1E] dark:text-slate-300 dark:hover:border-slate-500'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-[#0B1221] dark:text-slate-200"
                      >
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0B1221] placeholder:text-slate-400 transition-colors dark:bg-[#080F1E] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:border-[#2563EB] dark:border-slate-700 dark:focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-[#0B1221] dark:text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0B1221] placeholder:text-slate-400 transition-colors dark:bg-[#080F1E] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:border-[#2563EB] dark:border-slate-700 dark:focus:border-[#3B82F6]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-sm font-medium text-[#0B1221] dark:text-slate-200"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={fields.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      placeholder="Junior developer role, internship, or website project"
                      className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0B1221] placeholder:text-slate-400 transition-colors dark:bg-[#080F1E] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                        errors.subject
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#2563EB] dark:border-slate-700 dark:focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-[#0B1221] dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={fields.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Share a brief overview of what you have in mind..."
                      className={`w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0B1221] placeholder:text-slate-400 transition-colors dark:bg-[#080F1E] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:border-[#2563EB] dark:border-slate-700 dark:focus:border-[#3B82F6]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
                    >
                      Prepare Message
                    </button>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Sends via your email app or WhatsApp
                    </span>
                  </div>
                </form>

                {preparedInquiry && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-md border border-[#2563EB]/30 bg-[#2563EB]/5 p-5 dark:border-[#3B82F6]/35 dark:bg-[#3B82F6]/10"
                  >
                    <p className="text-sm font-semibold text-[#0B1221] dark:text-white">
                      Your message is ready to send
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      No automated email server is connected yet, so nothing has been
                      submitted automatically. Choose how you would like to send
                      &ldquo;{preparedInquiry.subject}&rdquo; directly to Mubashir:
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={preparedInquiry.mailtoUrl}
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 dark:bg-[#3B82F6] dark:text-[#060B16] dark:font-semibold dark:hover:bg-[#60A5FA]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                      <a
                        href={preparedInquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0B1221] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-600 dark:bg-[#080F1E] dark:text-slate-100 dark:hover:bg-[#131F37]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-start gap-2.5 border-t border-slate-200/90 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <p>
                    Direct delivery note: Because this portfolio runs without a backend
                    mail service, messages open in your email client or WhatsApp. To
                    enable automatic background delivery later, connect a form endpoint
                    such as Formspree or a serverless email API (for example, Resend)
                    using environment variables.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
