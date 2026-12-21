import { useEffect, useId, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SERVICES, SITE_INFO, type ServiceId } from '../data/siteContent';

interface ContactSectionProps {
  selectedService: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

interface FormValues {
  name: string;
  email: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const TIMELINE_OPTIONS = [
  'Flexible / Exploratory',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Urgent audit or launch fix',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const nameId = useId();
  const emailId = useId();
  const serviceId = useId();
  const timelineId = useId();
  const messageId = useId();

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    timeline: TIMELINE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  useEffect(() => {
    if (!emailCopied) return;
    const timer = window.setTimeout(() => setEmailCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [emailCopied]);

  useEffect(() => {
    if (!briefCopied) return;
    const timer = window.setTimeout(() => setBriefCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [briefCopied]);

  const serviceLabel =
    SERVICES.find((item) => item.id === selectedService)?.title ??
    'General Website Inquiry';

  const copyToClipboard = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = current.name.trim();
    const trimmedEmail = current.email.trim();
    const trimmedMessage = current.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (trimmedMessage.length < 20) {
      nextErrors.message =
        'Please share at least 20 characters about your project or audit needs.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const subject = `WebCrftr Inquiry: ${serviceLabel} — ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Service: ${serviceLabel}`,
      `Timeline: ${values.timeline}`,
      '',
      'Project Details:',
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedBrief({ subject, body, mailtoHref });
  };

  const handleResetForm = () => {
    setSubmittedBrief(null);
    setErrors({});
    setValues({
      name: '',
      email: '',
      timeline: TIMELINE_OPTIONS[0],
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="bg-[#111110] py-20 text-[#F7F7F5] md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-5">
              <p className="text-sm font-medium tracking-[0.01em] text-[#B8B8B0]">
                Start a Conversation
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white">
                Tell me what you need built or fixed.
              </h2>
              <p className="max-w-[44ch] text-[15px] leading-relaxed tracking-[0.01em] text-[#C8C8C0]">
                Share a brief summary of your website, landing page, web app, or
                readiness audit. You can prepare a structured email brief right
                here or write directly to Prince Rana.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#2D2D2A] pt-6">
              <p className="text-xs tracking-[0.01em] text-[#A8A8A0]">
                Direct studio email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 break-all text-base font-medium text-white underline decoration-[#4A4A44] underline-offset-4 transition-colors hover:decoration-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(SITE_INFO.email, () => setEmailCopied(true))
                  }
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#2D2D2A] bg-[#1A1A18] px-3 py-2 text-xs font-medium text-[#E8E8E2] transition-colors hover:border-[#4A4A44] hover:bg-[#232320]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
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
              <p className="text-xs leading-relaxed text-[#A8A8A0]">
                No third-party trackers. Briefs stay in your browser until you
                send them from your own email app.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#2D2D2A] bg-[#1A1A18] p-6 md:p-8">
              {submittedBrief ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#86EFAC]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Project brief ready to send</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Open your email app or copy your brief below.
                    </h3>
                    <p className="text-sm leading-relaxed text-[#C8C8C0]">
                      Because this static Vercel deployment stores zero form
                      data on a remote server, sending completes securely through
                      your own email client addressed to {SITE_INFO.email}.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#2D2D2A] bg-[#111110] p-4">
                    <p className="mb-2 font-mono text-xs text-[#A8A8A0]">
                      {submittedBrief.subject}
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E8E8E2]">
                      {submittedBrief.body}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedBrief.mailtoHref}
                      className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
                    >
                      <span>Open Email Client</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard(
                          `${submittedBrief.subject}\n\n${submittedBrief.body}`,
                          () => setBriefCopied(true),
                        )
                      }
                      className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#3A3A35] bg-[#232320] px-5 py-3 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2D2D2A]"
                    >
                      {briefCopied ? (
                        <>
                          <Check className="h-4 w-4 text-[#86EFAC]" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center px-3 text-sm font-medium text-[#C8C8C0] underline underline-offset-4 transition-colors hover:text-white"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={nameId}
                        className="block text-sm font-medium text-[#E8E8E2]"
                      >
                        Your name
                      </label>
                      <input
                        id={nameId}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${nameId}-error` : undefined}
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Full name"
                        className={`min-h-[46px] w-full rounded-lg border bg-[#111110] px-3.5 py-2.5 text-sm text-white placeholder:text-[#787870] transition-colors ${
                          errors.name
                            ? 'border-[#F87171]'
                            : 'border-[#3A3A35] focus:border-[#60A5FA]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id={`${nameId}-error`}
                          role="alert"
                          className="text-xs text-[#FCA5A5]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={emailId}
                        className="block text-sm font-medium text-[#E8E8E2]"
                      >
                        Email address
                      </label>
                      <input
                        id={emailId}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? `${emailId}-error` : undefined}
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@domain.com"
                        className={`min-h-[46px] w-full rounded-lg border bg-[#111110] px-3.5 py-2.5 text-sm text-white placeholder:text-[#787870] transition-colors ${
                          errors.email
                            ? 'border-[#F87171]'
                            : 'border-[#3A3A35] focus:border-[#60A5FA]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id={`${emailId}-error`}
                          role="alert"
                          className="text-xs text-[#FCA5A5]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor={serviceId}
                        className="block text-sm font-medium text-[#E8E8E2]"
                      >
                        Service needed
                      </label>
                      <select
                        id={serviceId}
                        name="service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value as ServiceId)}
                        className="min-h-[46px] w-full rounded-lg border border-[#3A3A35] bg-[#111110] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#60A5FA]"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={timelineId}
                        className="block text-sm font-medium text-[#E8E8E2]"
                      >
                        Target timeline
                      </label>
                      <select
                        id={timelineId}
                        name="timeline"
                        value={values.timeline}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="min-h-[46px] w-full rounded-lg border border-[#3A3A35] bg-[#111110] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-[#60A5FA]"
                      >
                        {TIMELINE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-4">
                      <label
                        htmlFor={messageId}
                        className="block text-sm font-medium text-[#E8E8E2]"
                      >
                        Project overview
                      </label>
                      <span className="font-mono text-xs text-[#A8A8A0] tabular-nums">
                        {values.message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id={messageId}
                      name="message"
                      rows={5}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? `${messageId}-error` : undefined}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="Briefly describe your goals, existing URL (if any), and key pages or fixes required."
                      className={`w-full resize-y rounded-lg border bg-[#111110] px-3.5 py-3 text-sm leading-relaxed text-white placeholder:text-[#787870] transition-colors ${
                        errors.message
                          ? 'border-[#F87171]'
                          : 'border-[#3A3A35] focus:border-[#60A5FA]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id={`${messageId}-error`}
                        role="alert"
                        className="text-xs text-[#FCA5A5]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF]"
                    >
                      <span>Prepare Email Brief</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#A8A8A0]">
                      Generates a ready-to-send email to {SITE_INFO.founder}.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
