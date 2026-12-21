import { useEffect, useId, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  buildWhatsAppUrl,
  SERVICE_CATEGORIES,
  SITE_INFO,
  TIMELINE_OPTIONS,
  type ServiceId,
} from '../data/siteContent';
import { QrCodeCard } from '../components/QrCodeCard';

interface ContactPageProps {
  selectedService: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

interface InquiryValues {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  budget: string;
  timeline: string;
  description: string;
  websiteTrap: string; // honeypot spam check
}

interface InquiryErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  description?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;

export function ContactPage({
  selectedService,
  onServiceChange,
}: ContactPageProps) {
  const fullNameId = useId();
  const businessId = useId();
  const emailId = useId();
  const phoneId = useId();
  const serviceId = useId();
  const budgetId = useId();
  const timelineId = useId();
  const descId = useId();
  const trapId = useId();

  const [values, setValues] = useState<InquiryValues>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    budget: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    description: '',
    websiteTrap: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [prepared, setPrepared] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
    whatsappHref: string;
  } | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  useEffect(() => {
    if (!emailCopied) return;
    const t = window.setTimeout(() => setEmailCopied(false), 2400);
    return () => window.clearTimeout(t);
  }, [emailCopied]);

  useEffect(() => {
    if (!briefCopied) return;
    const t = window.setTimeout(() => setBriefCopied(false), 2400);
    return () => window.clearTimeout(t);
  }, [briefCopied]);

  const serviceLabel =
    SERVICE_CATEGORIES.find((item) => item.id === selectedService)?.title ??
    'Website Development';

  const copyText = async (text: string, onSuccess: () => void) => {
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

  const validate = (current: InquiryValues): InquiryErrors => {
    const next: InquiryErrors = {};

    if (current.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    if (!EMAIL_PATTERN.test(current.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }

    if (
      current.phone.trim().length > 0 &&
      !PHONE_PATTERN.test(current.phone.trim())
    ) {
      next.phone = 'Please enter a valid phone number (7–20 digits).';
    }

    if (current.description.trim().length < 20) {
      next.description =
        'Please include at least 20 characters describing your goals or requirements.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Silently ignore obvious automated spam submissions filling hidden honeypot
    if (values.websiteTrap.trim().length > 0) {
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `WebCrftr Project Inquiry: ${serviceLabel} — ${values.fullName.trim()}`;
    const bodyLines = [
      `Full Name: ${values.fullName.trim()}`,
      `Business Name: ${values.businessName.trim() || 'Not specified'}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim() || 'Not specified'}`,
      `Service Required: ${serviceLabel}`,
      `Estimated Budget: ${values.budget}`,
      `Target Timeline: ${values.timeline}`,
      '',
      'Project Description:',
      values.description.trim(),
    ];
    const body = bodyLines.join('\n');

    setPrepared({
      subject,
      body,
      mailtoHref: `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`,
      whatsappHref: buildWhatsAppUrl(`${subject}\n\n${body}`),
    });
  };

  const handleReset = () => {
    setPrepared(null);
    setErrors({});
    setValues({
      fullName: '',
      businessName: '',
      email: '',
      phone: '',
      budget: BUDGET_OPTIONS[0],
      timeline: TIMELINE_OPTIONS[0],
      description: '',
      websiteTrap: '',
    });
  };

  return (
    <div className="page-enter">
      <section className="border-b border-[#D8E0E8] bg-[#F2F5F8] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#475261]">
              Contact &amp; Project Inquiry
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1116]">
              Start a direct conversation with {SITE_INFO.founder}.
            </h1>
            <p className="max-w-[60ch] text-base leading-relaxed text-[#475261] md:text-lg">
              Share your requirements through the inquiry form to generate a
              structured brief for email or WhatsApp—or reach out directly using
              the contact details below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Contact Card */}
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-2 border-b border-[#D8E0E8] pb-6">
                <h2 className="font-display text-2xl font-bold text-[#0E1116]">
                  {SITE_INFO.brand}
                </h2>
                <p className="text-sm font-medium text-[#475261]">
                  {SITE_INFO.designation}
                </p>
                <p className="font-display text-base font-semibold text-[#0E1116]">
                  {SITE_INFO.founder}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D8E0E8] bg-[#F2F5F8] p-4">
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="flex min-w-0 items-center gap-3 font-medium text-[#0E1116] hover:text-[#1B3B6F]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                    <span className="break-all">{SITE_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(SITE_INFO.email, () => setEmailCopied(true))
                    }
                    className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D8E0E8] bg-white px-3 py-1.5 text-xs font-medium text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#166534]" aria-hidden="true" />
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

                <a
                  href={`tel:${SITE_INFO.phoneTel}`}
                  className="flex items-center gap-3 rounded-xl border border-[#D8E0E8] bg-[#F2F5F8] p-4 font-medium text-[#0E1116] transition-colors hover:border-[#0E1116]/40 hover:text-[#1B3B6F]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={SITE_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#D8E0E8] bg-[#F2F5F8] p-4 font-medium text-[#0E1116] transition-colors hover:border-[#0E1116]/40 hover:text-[#1B3B6F]"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#1B3B6F]" aria-hidden="true" />
                  <span className="break-all">{SITE_INFO.websiteUrl}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Studio</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#166534]/30 bg-[#F0FDF4] px-4 py-2.5 text-sm font-medium text-[#166534] transition-colors hover:bg-[#DCFCE7]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <QrCodeCard />
            </div>

            {/* Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#D8E0E8] bg-[#F2F5F8] p-6 md:p-8">
                {prepared ? (
                  <div className="space-y-6" role="status" aria-live="polite">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-[#166534]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Project brief validated and ready</span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-[#0E1116]">
                        Choose how you would like to send your inquiry.
                      </h2>
                      <p className="text-sm leading-relaxed text-[#475261]">
                        This website stores zero form data on a remote server.
                        Launch your pre-filled email to {SITE_INFO.email}, send
                        straight via WhatsApp to {SITE_INFO.phoneDisplay}, or
                        copy the brief below.
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#D8E0E8] bg-white p-4">
                      <p className="mb-2 font-mono text-xs text-[#647082]">
                        {prepared.subject}
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#0E1116]">
                        {prepared.body}
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={prepared.mailtoHref}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1B3B6F]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <a
                        href={prepared.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#166534]/30 bg-[#F0FDF4] px-5 py-3 text-sm font-medium text-[#166534] transition-colors hover:bg-[#DCFCE7]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            `${prepared.subject}\n\n${prepared.body}`,
                            () => setBriefCopied(true),
                          )
                        }
                        className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D8E0E8] bg-white px-5 py-3 text-sm font-medium text-[#0E1116] transition-colors hover:bg-[#E9EEF4]"
                      >
                        {briefCopied ? (
                          <>
                            <Check className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                            <span>Copied</span>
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
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] cursor-pointer items-center px-2 text-sm font-medium text-[#475261] underline underline-offset-4 hover:text-[#0E1116]"
                      >
                        Edit details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="space-y-1">
                      <h2 className="font-display text-xl font-bold text-[#0E1116]">
                        Project Inquiry Form
                      </h2>
                      <p className="text-xs text-[#647082]">
                        Fields marked required help prepare an accurate scoping
                        brief for {SITE_INFO.email}.
                      </p>
                    </div>

                    {/* Honeypot field for spam protection */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor={trapId}>Leave this field empty</label>
                      <input
                        id={trapId}
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.websiteTrap}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            websiteTrap: e.target.value,
                          }))
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor={fullNameId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Full name *
                        </label>
                        <input
                          id={fullNameId}
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? `${fullNameId}-error` : undefined
                          }
                          value={values.fullName}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              fullName: e.target.value,
                            }));
                            if (errors.fullName) {
                              setErrors((prev) => ({
                                ...prev,
                                fullName: undefined,
                              }));
                            }
                          }}
                          placeholder="Your full name"
                          className={`min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0E1116] placeholder:text-[#8692A3] ${
                            errors.fullName
                              ? 'border-[#DC2626]'
                              : 'border-[#BCC8D6] focus:border-[#1B3B6F]'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id={`${fullNameId}-error`}
                            role="alert"
                            className="text-xs text-[#B91C1C]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={businessId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Business name
                        </label>
                        <input
                          id={businessId}
                          type="text"
                          autoComplete="organization"
                          value={values.businessName}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              businessName: e.target.value,
                            }))
                          }
                          placeholder="Company or studio (optional)"
                          className="min-h-[46px] w-full rounded-lg border border-[#BCC8D6] bg-white px-3.5 py-2.5 text-sm text-[#0E1116] placeholder:text-[#8692A3] focus:border-[#1B3B6F]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor={emailId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Email *
                        </label>
                        <input
                          id={emailId}
                          type="email"
                          autoComplete="email"
                          required
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? `${emailId}-error` : undefined
                          }
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }));
                            if (errors.email) {
                              setErrors((prev) => ({
                                ...prev,
                                email: undefined,
                              }));
                            }
                          }}
                          placeholder="you@domain.com"
                          className={`min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0E1116] placeholder:text-[#8692A3] ${
                            errors.email
                              ? 'border-[#DC2626]'
                              : 'border-[#BCC8D6] focus:border-[#1B3B6F]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id={`${emailId}-error`}
                            role="alert"
                            className="text-xs text-[#B91C1C]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={phoneId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id={phoneId}
                          type="tel"
                          autoComplete="tel"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? `${phoneId}-error` : undefined
                          }
                          value={values.phone}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }));
                            if (errors.phone) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                            }
                          }}
                          placeholder="+91 98XXXXXXXX (optional)"
                          className={`min-h-[46px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0E1116] placeholder:text-[#8692A3] ${
                            errors.phone
                              ? 'border-[#DC2626]'
                              : 'border-[#BCC8D6] focus:border-[#1B3B6F]'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id={`${phoneId}-error`}
                            role="alert"
                            className="text-xs text-[#B91C1C]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor={serviceId}
                        className="block text-sm font-medium text-[#0E1116]"
                      >
                        Service required
                      </label>
                      <select
                        id={serviceId}
                        value={selectedService}
                        onChange={(e) =>
                          onServiceChange(e.target.value as ServiceId)
                        }
                        className="min-h-[46px] w-full rounded-lg border border-[#BCC8D6] bg-white px-3.5 py-2.5 text-sm text-[#0E1116] focus:border-[#1B3B6F]"
                      >
                        {SERVICE_CATEGORIES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.code}. {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor={budgetId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Project budget
                        </label>
                        <select
                          id={budgetId}
                          value={values.budget}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              budget: e.target.value,
                            }))
                          }
                          className="min-h-[46px] w-full rounded-lg border border-[#BCC8D6] bg-white px-3.5 py-2.5 text-sm text-[#0E1116] focus:border-[#1B3B6F]"
                        >
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={timelineId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Target timeline
                        </label>
                        <select
                          id={timelineId}
                          value={values.timeline}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              timeline: e.target.value,
                            }))
                          }
                          className="min-h-[46px] w-full rounded-lg border border-[#BCC8D6] bg-white px-3.5 py-2.5 text-sm text-[#0E1116] focus:border-[#1B3B6F]"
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
                          htmlFor={descId}
                          className="block text-sm font-medium text-[#0E1116]"
                        >
                          Project description *
                        </label>
                        <span className="font-mono text-xs text-[#647082] tabular-nums">
                          {values.description.trim().length} chars
                        </span>
                      </div>
                      <textarea
                        id={descId}
                        rows={5}
                        required
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={
                          errors.description ? `${descId}-error` : undefined
                        }
                        value={values.description}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }));
                          if (errors.description) {
                            setErrors((prev) => ({
                              ...prev,
                              description: undefined,
                            }));
                          }
                        }}
                        placeholder="Describe your website, software, mobile app, AI/ML idea, or automation workflow, including any existing URLs or deadlines."
                        className={`w-full resize-y rounded-lg border bg-white px-3.5 py-3 text-sm leading-relaxed text-[#0E1116] placeholder:text-[#8692A3] ${
                          errors.description
                            ? 'border-[#DC2626]'
                            : 'border-[#BCC8D6] focus:border-[#1B3B6F]'
                        }`}
                      />
                      {errors.description && (
                        <p
                          id={`${descId}-error`}
                          role="alert"
                          className="text-xs text-[#B91C1C]"
                        >
                          {errors.description}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0E1116] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1B3B6F]"
                      >
                        <span>Prepare Project Brief</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <p className="text-xs text-[#647082]">
                        Creates a ready-to-send email &amp; WhatsApp brief.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
