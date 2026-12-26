import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { type FormEvent, type SyntheticEvent, useEffect, useRef, useState } from 'react';
import {
  BUSINESS_INFO,
  INQUIRY_TYPES,
  TEAM_SIZES,
  buildWhatsAppUrl,
} from '../data/business';
import {
  type EnquiryErrors,
  LIMITS,
  checkForBot,
  recordEnquiry,
  validateEnquiry,
} from '../lib/enquiry';
import { Reveal } from './MotionPrimitives';

const FIELD_IDS: Record<keyof EnquiryErrors, string> = {
  name: 'enquiry-name',
  phone: 'enquiry-phone',
  company: 'enquiry-company',
  inquiryType: 'enquiry-type',
  teamSize: 'enquiry-team-size',
  details: 'enquiry-details',
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-maroon-700 dark:text-gold-400">
      {message}
    </p>
  ) : null;
}

export function VisitSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [teamSize, setTeamSize] = useState<string>(TEAM_SIZES[0]);
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  // The prerendered form must not submit before React takes over: a native submit
  // would put the visitor's details in the page URL.
  const [ready, setReady] = useState(false);
  const firstInteractionAt = useRef<number | null>(null);

  useEffect(() => setReady(true), []);

  const noteInteraction = (event: SyntheticEvent) => {
    if (event.nativeEvent.isTrusted) {
      firstInteractionAt.current ??= Date.now();
    }
  };

  const clearError = (field: keyof EnquiryErrors) => {
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError(null);
  };
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | 'message' | null>(null);

  const copyText = async (value: string, field: 'address' | 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { errors: nextErrors, values } = validateEnquiry({
      name,
      company,
      phone,
      inquiryType,
      teamSize,
      details,
    });
    setErrors(nextErrors);
    setFormError(null);

    const firstInvalid = (Object.keys(FIELD_IDS) as (keyof EnquiryErrors)[]).find(
      (field) => nextErrors[field]
    );
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const botMessage = checkForBot({ honeypot, firstInteractionAt: firstInteractionAt.current });
    if (botMessage) {
      setFormError(botMessage);
      return;
    }
    recordEnquiry();

    const message = [
      `Hello Sharp Systems & Services,`,
      `Name: ${values.name}`,
      ...(values.company ? [`Company: ${values.company}`] : []),
      `Phone: ${values.phone}`,
      `Need: ${values.inquiryType}`,
      `Team size: ${values.teamSize}`,
      `Details: ${values.details}`,
    ].join('\n');

    setPreparedMessage(message);
  };

  return (
    <section
      id="visit"
      className="border-t border-ivory-300 bg-ivory-100 py-16 sm:py-22 dark:border-[#3a2a2c] dark:bg-[#140d0e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-maroon-700 dark:text-gold-400">
              Ganesh Nagar · Mumbai-Agra Highway
            </p>
            <h2 className="font-display mt-2 text-balance text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl dark:text-ivory-100">
              Talk to us about your project
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
              Call, send an enquiry or meet us at our Ganesh Nagar office to discuss your IT requirement.
            </p>

            <dl className="mt-8 space-y-6 border-t border-ivory-300 pt-7 dark:border-[#3a2a2c]">
              <div>
                <dt className="text-xs font-semibold text-ink-500 dark:text-[#b5a2a4]">
                  Address
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-ink-900 dark:text-ivory-100">
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                  <br />
                  {BUSINESS_INFO.addressLine3}
                </dd>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 bg-ink-900 px-4 py-2 text-sm font-semibold text-ivory-50 transition-colors hover:bg-maroon-700 dark:bg-gold-500 dark:text-maroon-800 dark:hover:bg-gold-400"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Get directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS_INFO.fullAddress, 'address')}
                    className="inline-flex min-h-10 items-center gap-1.5 border border-ivory-300 bg-white px-3.5 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-maroon-700 hover:text-maroon-700 dark:border-[#3a2a2c] dark:bg-[#1e1213] dark:text-[#d9c3c5] dark:hover:border-gold-400 dark:hover:text-gold-400"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-4 w-4 shrink-0 text-maroon-700 dark:text-gold-400" aria-hidden="true" />
                        <span>Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-ivory-300/80 pt-5 dark:border-[#322224]">
                <dt className="text-xs font-semibold text-ink-500 dark:text-[#b5a2a4]">
                  Phone and WhatsApp
                </dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-display text-xl font-bold tabular-nums text-maroon-700 transition-colors hover:text-gold-600 dark:text-gold-400 dark:hover:text-gold-300"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(BUSINESS_INFO.phoneDisplay, 'phone')}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-ink-700 underline decoration-ivory-300 underline-offset-4 transition-colors hover:text-maroon-700 dark:text-[#d9c3c5] dark:decoration-[#4f3b3e] dark:hover:text-gold-400"
                  >
                    {copiedField === 'phone' ? 'Copied' : 'Copy number'}
                  </button>
                </dd>
              </div>

              <div className="border-t border-ivory-300/80 pt-5 dark:border-[#322224]">
                <dt className="text-xs font-semibold text-ink-500 dark:text-[#b5a2a4]">
                  Opening time
                </dt>
                <dd className="mt-1.5 text-base font-semibold text-ink-900 dark:text-ivory-100">
                  {BUSINESS_INFO.openingTime}
                </dd>
                <p className="mt-1 text-sm leading-relaxed text-ink-500 dark:text-[#b5a2a4]">
                  {BUSINESS_INFO.hoursNote}
                </p>
              </div>

              <div className="border-t border-ivory-300/80 pt-5 dark:border-[#322224]">
                <dt className="text-xs font-semibold text-ink-500 dark:text-[#b5a2a4]">
                  Business listing
                </dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-ink-700 dark:text-[#d9c3c5]">
                  <span>Est. {BUSINESS_INFO.established}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BUSINESS_INFO.ratingSummary}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={BUSINESS_INFO.justdialSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-maroon-700 underline underline-offset-4 hover:text-gold-600 dark:text-gold-400"
                  >
                    <span>Google listing</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={90} className="editorial-frame border border-ivory-300 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#3a2a2c] dark:bg-[#1e1213]">
            <h3 className="font-display text-2xl font-bold tracking-tight text-ink-900 dark:text-ivory-100">
              Send an enquiry
            </h3>
            <p className="mt-2 text-base text-ink-700 dark:text-[#c8b7b9]">
              Describe what you need. We will turn it into a WhatsApp message for you to check and send.
            </p>

            {preparedMessage ? (
              <div className="animate-panel-in mt-6 border border-gold-500/60 bg-ivory-50 p-5 dark:bg-[#271819]">
                <p className="text-sm font-semibold text-maroon-700 dark:text-gold-400">
                  Enquiry ready to send
                </p>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink-900 dark:text-ivory-100">
                  {preparedMessage}
                </pre>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 bg-maroon-700 px-5 py-2.5 text-sm font-semibold text-ivory-50 transition-colors hover:bg-maroon-600 dark:bg-gold-500 dark:text-maroon-800 dark:hover:bg-gold-400"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(preparedMessage, 'message')}
                    className="inline-flex min-h-11 items-center gap-2 border border-ivory-300 bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-maroon-700 dark:border-[#4b383a] dark:bg-[#1e1213] dark:text-ivory-100 dark:hover:border-gold-400"
                  >
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copiedField === 'message' ? 'Message copied' : 'Copy message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreparedMessage(null)}
                    className="min-h-11 px-3 py-2 text-sm font-semibold text-ink-700 underline underline-offset-4 hover:text-maroon-700 dark:text-[#d9c3c5] dark:hover:text-gold-400"
                  >
                    Edit details
                  </button>
                </div>
                <p className="mt-4 text-xs text-ink-500 dark:text-[#b5a2a4]">
                  Prefer speaking directly?{' '}
                  <a href={BUSINESS_INFO.phoneHref} className="font-semibold underline">
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                method="post"
                onSubmit={handleSubmit}
                onPointerDownCapture={noteInteraction}
                onKeyDownCapture={noteInteraction}
                onClickCapture={noteInteraction}
                noValidate
                className="relative mt-6 space-y-5"
              >
                {/* Hidden from people and screen readers. Only bots fill this in. */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="enquiry-reference">Leave this field empty</label>
                  <input
                    id="enquiry-reference"
                    name="reference_code"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                    >
                      Your name
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => { setName(e.target.value); clearError('name'); }}
                      placeholder="e.g. Rajesh Patil"
                      maxLength={LIMITS.name}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                    />
                    <FieldError id="enquiry-name" message={errors.name} />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                    >
                      Phone number
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); clearError('phone'); }}
                      placeholder="e.g. 98230 00000"
                      maxLength={LIMITS.phone}
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base tabular-nums text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                    />
                    <FieldError id="enquiry-phone" message={errors.phone} />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-company"
                    className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                  >
                    Company <span className="font-normal text-ink-500 dark:text-[#b5a2a4]">(optional)</span>
                  </label>
                  <input
                    id="enquiry-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={LIMITS.company}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'enquiry-company-error' : undefined}
                    value={company}
                    onChange={(e) => { setCompany(e.target.value); clearError('company'); }}
                    className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:focus:border-gold-400"
                  />
                  <FieldError id="enquiry-company" message={errors.company} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                    >
                      What do you need?
                    </label>
                    <select
                      id="enquiry-type"
                      name="inquiryType"
                      value={inquiryType}
                      onChange={(e) => { setInquiryType(e.target.value); clearError('inquiryType'); }}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:focus:border-gold-400"
                    >
                      {INQUIRY_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError id="enquiry-type" message={errors.inquiryType} />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-team-size"
                      className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                    >
                      Number of users
                    </label>
                    <select
                      id="enquiry-team-size"
                      name="teamSize"
                      value={teamSize}
                      onChange={(e) => { setTeamSize(e.target.value); clearError('teamSize'); }}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:focus:border-gold-400"
                    >
                      {TEAM_SIZES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError id="enquiry-team-size" message={errors.teamSize} />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                  >
                    Your requirement
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="details"
                    rows={4}
                    value={details}
                    onChange={(e) => { setDetails(e.target.value); clearError('details'); }}
                    placeholder="Example: New plant office with 40 users. Need cabling, Wi-Fi, a server, a firewall and 16 CCTV cameras."
                    maxLength={LIMITS.details}
                    required
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'enquiry-details-error' : undefined}
                    className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base leading-relaxed text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                  />
                  <FieldError id="enquiry-details" message={errors.details} />
                </div>

                <p role="alert" className="text-sm font-medium text-maroon-700 empty:hidden dark:text-gold-400">
                  {formError}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={!ready}
                    className="btn-sheen disabled:opacity-60 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-maroon-700 px-6 py-3 text-base font-semibold text-ivory-50 transition-colors hover:bg-maroon-600 dark:bg-gold-500 dark:text-maroon-800 dark:hover:bg-gold-400"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Prepare WhatsApp message</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-ink-700 transition-colors hover:text-maroon-700 dark:text-[#d9c3c5] dark:hover:text-gold-400"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Or call {BUSINESS_INFO.phoneShort}</span>
                  </a>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
