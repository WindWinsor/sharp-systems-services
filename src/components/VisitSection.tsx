import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import {
  BUSINESS_INFO,
  DEVICE_TYPES,
  INQUIRY_TYPES,
  buildWhatsAppUrl,
} from '../data/business';
import { Reveal } from './MotionPrimitives';

interface FormErrors {
  name?: string;
  phone?: string;
  details?: string;
}

export function VisitSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [deviceType, setDeviceType] = useState<string>(DEVICE_TYPES[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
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

    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const trimmedDetails = details.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (trimmedDetails.length < 8) {
      nextErrors.details = 'Add a brief note about the model, issue, or budget.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = [
      `Hello Sharp Systems & Services,`,
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Need: ${inquiryType}`,
      `Device: ${deviceType}`,
      `Details: ${trimmedDetails}`,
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
              Visit the shop
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-[#c8b7b9]">
              Walk in directly, or call ahead to check that the model, ink bottle, or replacement part you need is in stock.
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
              Send a quick enquiry
            </h3>
            <p className="mt-2 text-base text-ink-700 dark:text-[#c8b7b9]">
              Describe what you need and we will prepare a clean WhatsApp message ready to send straight to the shop.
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
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Patil"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-sm font-medium text-maroon-700 dark:text-gold-400">
                        {errors.name}
                      </p>
                    )}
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
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98230 00000"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base tabular-nums text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-sm font-medium text-maroon-700 dark:text-gold-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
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
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:focus:border-gold-400"
                    >
                      {INQUIRY_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-device"
                      className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                    >
                      Device type
                    </label>
                    <select
                      id="enquiry-device"
                      name="deviceType"
                      value={deviceType}
                      onChange={(e) => setDeviceType(e.target.value)}
                      className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base text-ink-900 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:focus:border-gold-400"
                    >
                      {DEVICE_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="block text-sm font-semibold text-ink-900 dark:text-ivory-100"
                  >
                    Model, issue, or budget
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Example: Looking for a 512 GB SSD upgrade for an older laptop, or asking about Epson EcoTank printer availability."
                    aria-invalid={Boolean(errors.details)}
                    className="mt-1.5 w-full border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-base leading-relaxed text-ink-900 placeholder:text-ink-500/70 focus:border-maroon-700 dark:border-[#423032] dark:bg-[#140d0e] dark:text-ivory-100 dark:placeholder:text-[#8c787a] dark:focus:border-gold-400"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-sm font-medium text-maroon-700 dark:text-gold-400">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-sheen inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-maroon-700 px-6 py-3 text-base font-semibold text-ivory-50 transition-colors hover:bg-maroon-600 dark:bg-gold-500 dark:text-maroon-800 dark:hover:bg-gold-400"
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
