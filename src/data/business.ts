export type ServiceCategory = 'all' | 'sales' | 'repairs' | 'printers' | 'office' | 'web';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  details: string[];
  whatsappMessage: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Sharp Systems & Services',
  shortName: 'Sharp Systems',
  proprietor: 'Mr. Vinod',
  established: '2017',
  partnerTitle: 'Epson Certified Channel Partner',
  ratingSummary: '5.0 / 5 on Justdial',
  phoneDisplay: '+91 98901 60087',
  phoneShort: '98901 60087',
  phoneHref: 'tel:+919890160087',
  whatsappNumber: '919890160087',
  openingTime: 'Opens at 9:00 AM',
  hoursNote: 'Call ahead to confirm evening closing time, stock availability, or Sunday hours.',
  addressLine1: 'Plot No. 4, Indrayani, Ganesh Nagar',
  addressLine2: 'Mumbai-Agra Highway, opposite Bal Bharti',
  addressLine3: 'Rajiv Nagar, Nashik, Maharashtra 422009',
  fullAddress:
    'Plot No. 4, Indrayani, Ganesh Nagar, Mumbai-Agra Highway, opposite Bal Bharti, Rajiv Nagar, Nashik, Maharashtra 422009',
  landmark: 'Opposite Bal Bharti School, near Rajiv Nagar on Mumbai-Agra Highway',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sharp+Systems+%26+Services+Ganesh+Nagar+Opposite+Bal+Bharti+Nashik+422009',
  justdialSearchUrl:
    'https://www.google.com/search?q=Sharp+Systems+%26+Services+Ganesh+Nagar+Nashik',
  logoSrc: '/assets/sharp-logo.png',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'sales', label: 'Computers & Parts' },
  { id: 'repairs', label: 'Repairs & Upgrades' },
  { id: 'printers', label: 'Epson Printers' },
  { id: 'office', label: 'Shop & Office IT' },
  { id: 'web', label: 'Web Design' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'laptops-desktops',
    number: '01',
    title: 'New laptops and desktops',
    category: 'sales',
    categoryLabel: 'Sales',
    summary:
      'Systems matched to how you actually work — home study, daily accounting, office work, or design. Tell us your budget and we will recommend configurations that fit without unnecessary extras.',
    details: [
      'Home, student, and business laptops',
      'Branded and assembled desktop PCs',
      'Monitors, keyboards, mice, and UPS systems',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I am looking for a new laptop or desktop. Could you help suggest options for my budget?',
    featured: true,
  },
  {
    id: 'repairs-servicing',
    number: '02',
    title: 'Repairs and servicing',
    category: 'repairs',
    categoryLabel: 'Repairs',
    summary:
      'Slow startup, overheating fan, sudden shutdowns, hinge damage, or a blank display — bring the system in for honest diagnosis and practical repair options before replacing the machine.',
    details: [
      'Power, charging, and motherboard troubleshooting',
      'Screen, keyboard, and laptop battery replacement',
      'Thermal cleaning, OS re-installation, and servicing',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I need repair or servicing for my computer/laptop.',
    featured: true,
  },
  {
    id: 'upgrades-parts',
    number: '03',
    title: 'Hardware upgrades and genuine parts',
    category: 'repairs',
    categoryLabel: 'Upgrades',
    summary:
      'Give a sluggish laptop or desktop years of extra life with a fast SSD, additional RAM, or a healthy replacement battery for popular models.',
    details: [
      'SATA and NVMe SSD speed upgrades',
      'Desktop and laptop RAM expansion',
      'Replacement batteries, chargers, and motherboards',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I want to check availability and pricing for a laptop/desktop upgrade or spare part.',
  },
  {
    id: 'epson-printers',
    number: '04',
    title: 'Epson printers and ink supplies',
    category: 'printers',
    categoryLabel: 'Printers',
    summary:
      'As an Epson Certified Channel Partner in Nashik, we supply EcoTank ink-tank printers, printing solutions, and consumables suited for homes, schools, clinics, and commercial desks.',
    details: [
      'Epson EcoTank printer selection & setup',
      'Original Epson ink bottles and consumables',
      'Driver installation and print troubleshooting',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I would like to enquire about Epson printers or original ink supplies.',
  },
  {
    id: 'office-setups',
    number: '05',
    title: 'Setups for shops and offices',
    category: 'office',
    categoryLabel: 'Business IT',
    summary:
      'Setting up a billing counter, clinic desk, classroom, or small office in Nashik? We supply the hardware, configure software and printers, and hand over machines ready to use on day one.',
    details: [
      'Multi-PC workstation and billing desk supply',
      'Shared printer and local network configuration',
      'Ongoing hardware support and parts sourcing',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I need computers or printers set up for my shop/office in Nashik.',
  },
  {
    id: 'web-designing',
    number: '06',
    title: 'Web designing for local businesses',
    category: 'web',
    categoryLabel: 'Web Design',
    summary:
      'Clean, fast, mobile-ready websites for Nashik shops, clinics, coaching classes, professionals, and growing businesses — built to look trustworthy and turn visitors into calls or WhatsApp enquiries.',
    details: [
      'Responsive business websites, portfolios & landing pages',
      'WhatsApp enquiry, click-to-call & Google Maps integration',
      'Domain, hosting setup & straightforward ongoing updates',
    ],
    whatsappMessage:
      'Hello Sharp Systems & Services, I would like to enquire about web designing for my business.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Call or walk in',
    description:
      'Call or message on WhatsApp to check part availability, or bring your laptop, desktop, or printer to our Ganesh Nagar shop opposite Bal Bharti.',
  },
  {
    number: '02',
    title: 'Plain-language diagnosis',
    description:
      'We inspect the issue carefully, explain whether a repair or upgrade makes financial sense, and confirm the expected cost before starting work.',
  },
  {
    number: '03',
    title: 'Service, test, and handover',
    description:
      'Work is completed with suitable parts, basic stability and display checks are run, and your system is handed back ready for daily work.',
  },
];

export const EPSON_HIGHLIGHTS = [
  {
    title: 'Authorized Epson EcoTank range',
    description:
      'Low cost-per-page ink-tank printers recommended for home study, coaching classes, billing counters, and small offices.',
  },
  {
    title: 'Genuine ink and consumables',
    description:
      'Keep printheads healthy and print quality crisp by sourcing compatible original Epson ink bottles directly from a certified partner.',
  },
  {
    title: 'Installation and everyday help',
    description:
      'USB and Wi-Fi printer configuration, driver setup on Windows laptops and desktops, and straightforward guidance on routine care.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'call-before-visit',
    question: 'Should I call or WhatsApp before visiting the shop?',
    answer:
      'Calling or sending a quick WhatsApp message with your laptop model or part name helps us confirm stock and pricing immediately, saving you a trip across Nashik. Walk-ins are also welcome starting at 9:00 AM.',
  },
  {
    id: 'brands-repaired',
    question: 'Which laptop and desktop issues can you look at?',
    answer:
      'We inspect common hardware and software problems across mainstream laptop and desktop brands — including slow performance, blank displays, dead batteries, faulty keyboards, charging issues, noisy fans, and motherboard replacements.',
  },
  {
    id: 'ssd-upgrade',
    question: 'My older laptop is very slow. Will an SSD or RAM upgrade help?',
    answer:
      'In most cases, moving from a mechanical hard drive to an SSD and increasing memory makes the biggest noticeable difference in boot speed and everyday responsiveness — often at a fraction of the cost of a new machine.',
  },
  {
    id: 'epson-support',
    question: 'What Epson products do you supply?',
    answer:
      'Sharp Systems & Services is an Epson Certified Channel Partner. We supply Epson printers including EcoTank models, original ink supplies, and assist with setup and printing needs for both home users and Nashik businesses.',
  },
  {
    id: 'bring-for-repair',
    question: 'What should I bring along when dropping off a device?',
    answer:
      'For laptops, please bring the original charger adapter as well so power and battery issues can be tested accurately. If possible, back up any irreplaceable personal files beforehand and let us know any symptoms you noticed.',
  },
  {
    id: 'web-design-services',
    question: 'Do you also design websites for shops and businesses?',
    answer:
      'Yes. In addition to computer sales, repairs, and Epson printers, we design clean, mobile-friendly websites for local businesses, clinics, professionals, and offices — complete with WhatsApp, phone, and Google Maps contact links plus help getting your domain live.',
  },
];

export const INQUIRY_TYPES = [
  'Buy a laptop or desktop',
  'Repair or diagnostic',
  'SSD / RAM / battery upgrade',
  'Epson printer or ink',
  'Shop or office IT setup',
  'Web designing / business website',
] as const;

export const DEVICE_TYPES = [
  'Laptop',
  'Desktop PC',
  'Epson Printer',
  'Multiple office systems',
  'Website / Online presence',
  'Not sure yet',
] as const;
