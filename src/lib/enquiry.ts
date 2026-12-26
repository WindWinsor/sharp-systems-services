import { INQUIRY_TYPES, TEAM_SIZES } from '../data/business';

export const LIMITS = { name: 60, company: 100, phone: 20, details: 1000 } as const;

export interface EnquiryValues {
  name: string;
  company: string;
  phone: string;
  inquiryType: string;
  teamSize: string;
  details: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

/** Drops control and invisible characters, then tidies whitespace. */
function clean(value: string, multiline = false): string {
  const visible = value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, ' ');
  return multiline
    ? visible.replace(/ +/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
    : visible.replace(/\s+/g, ' ').trim();
}

/** Returns the 10-digit Indian number (mobile, or landline with STD code), or null. */
export function normalisePhone(value: string): string | null {
  const trimmed = value.trim();
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) {
    return null;
  }
  let digits = trimmed.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return /^[1-9]\d{9}$/.test(digits) && !/^(\d)\1{9}$/.test(digits) ? digits : null;
}

export function validateEnquiry(raw: EnquiryValues): { errors: EnquiryErrors; values: EnquiryValues } {
  const phone = normalisePhone(raw.phone);
  const values: EnquiryValues = {
    name: clean(raw.name),
    company: clean(raw.company),
    phone: phone ? `+91 ${phone}` : raw.phone,
    inquiryType: raw.inquiryType,
    teamSize: raw.teamSize,
    details: clean(raw.details, true),
  };
  const errors: EnquiryErrors = {};

  // \p{L} and \p{M} accept names in any script, including Marathi and Hindi.
  if (values.name.length < 2 || !/^\p{L}[\p{L}\p{M}\u200C\u200D .'’-]*$/u.test(values.name)) {
    errors.name = 'Please enter your name using letters only.';
  } else if (values.name.length > LIMITS.name) {
    errors.name = `Please keep your name under ${LIMITS.name} characters.`;
  }

  if (values.company && !/[\p{L}\p{N}]/u.test(values.company)) {
    errors.company = 'Please enter a valid company name, or leave this empty.';
  } else if (values.company.length > LIMITS.company) {
    errors.company = `Please keep the company name under ${LIMITS.company} characters.`;
  }

  if (!phone) {
    errors.phone = 'Please enter a valid 10-digit Indian phone number.';
  }

  if (!INQUIRY_TYPES.includes(values.inquiryType)) {
    errors.inquiryType = 'Please choose an option from the list.';
  }
  if (!TEAM_SIZES.includes(values.teamSize)) {
    errors.teamSize = 'Please choose an option from the list.';
  }

  const letters = values.details.match(/\p{L}/gu)?.length ?? 0;
  const links = values.details.match(/https?:\/\/|www\./gi)?.length ?? 0;
  if (values.details.length < 15 || letters < 8) {
    errors.details = 'Please describe your requirement in a few words (at least 15 characters).';
  } else if (values.details.length > LIMITS.details) {
    errors.details = `Please keep this under ${LIMITS.details} characters.`;
  } else if (links > 2) {
    errors.details = 'Please include no more than two website links.';
  }

  return { errors, values };
}

const MIN_FILL_MS = 3000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const RATE_KEY = 'sharp-systems-enquiries';

export interface BotSignals {
  /** Contents of a field that people cannot see. */
  honeypot: string;
  /** Time of the first real click, tap or key press in the form, or null if none. */
  firstInteractionAt: number | null;
}

function recentEnquiries(now: number): number[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(RATE_KEY) ?? '[]');
    return Array.isArray(saved)
      ? saved.filter((t): t is number => typeof t === 'number' && t <= now && now - t < RATE_WINDOW_MS)
      : [];
  } catch {
    return [];
  }
}

/**
 * Returns a message when the attempt looks automated, otherwise null.
 * These run in the browser, so they stop ordinary form bots, not a determined
 * attacker. If the form ever posts to a server, repeat every check there.
 */
export function checkForBot({ honeypot, firstInteractionAt }: BotSignals, now = Date.now()): string | null {
  if (honeypot !== '' || firstInteractionAt === null) {
    return 'We could not verify this enquiry. Please call us instead.';
  }
  if (now - firstInteractionAt < MIN_FILL_MS) {
    return 'That was very quick. Please check your details and try again in a few seconds.';
  }
  if (recentEnquiries(now).length >= RATE_MAX) {
    return 'You have prepared several enquiries already. Please try again in 10 minutes, or call us.';
  }
  return null;
}

export function recordEnquiry(now = Date.now()): void {
  try {
    window.localStorage.setItem(RATE_KEY, JSON.stringify([...recentEnquiries(now), now]));
  } catch {
    // Storage can be blocked in private browsing. The other checks still apply.
  }
}
