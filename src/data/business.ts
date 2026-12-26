export type ServiceCategoryId =
  | 'networking'
  | 'hardware'
  | 'storage'
  | 'it-security'
  | 'surveillance'
  | 'web-development';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  title: string;
  intro: string;
  whatsappMessage: string;
  services: ServiceItem[];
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
  established: '2009',
  tagline: 'IT infrastructure for business and industry',
  ratingSummary: '5.0 / 5 on Justdial',
  phoneDisplay: '+91 98901 60087',
  phoneShort: '98901 60087',
  phoneHref: 'tel:+919890160087',
  whatsappNumber: '919890160087',
  openingTime: 'Opens at 10:00 AM',
  hoursNote: 'Please call ahead to arrange a meeting or to confirm evening and Sunday hours.',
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

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'networking',
    label: 'Networking',
    title: 'Business networking',
    intro:
      'Wired, fiber and wireless networks for offices, factories and warehouses, planned around your building, your users and the machines that need to stay connected.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we need a networking solution for our organisation. Please contact us to discuss the requirement.',
    services: [
      {
        id: 'high-speed-network',
        title: 'High-speed network',
        description:
          'Switching and routing sized for your real traffic, so ERP, file sharing, video calls and CCTV can share one network without slowing each other down.',
        points: [
          'Gigabit and 10-gigabit LAN design',
          'Managed switches and routers',
          'VLANs to separate departments and devices',
        ],
      },
      {
        id: 'structured-network',
        title: 'Structured network cabling',
        description:
          'Orderly, labelled cabling for data, voice and cameras. Faults are quicker to trace, and new desks or machines can be added without rewiring the site.',
        points: [
          'Cat6 and Cat6A copper cabling',
          'Patch panels, I/O points and cable routing',
          'Labelled and tested network points',
        ],
      },
      {
        id: 'fiber-network',
        title: 'Fiber network',
        description:
          'Optical fiber links between buildings, floors and production sheds, where distances are too long for copper or heavy machinery causes electrical interference.',
        points: [
          'Single-mode and multi-mode fiber',
          'Building-to-building backbone links',
          'Splicing, termination and link testing',
        ],
      },
      {
        id: 'wireless-network',
        title: 'Wireless network',
        description:
          'Business Wi-Fi with access points placed for even coverage across offices, shop floors and stores, and guest access kept apart from company systems.',
        points: [
          'Indoor and outdoor access points',
          'Coverage planning for large areas',
          'Separate staff and guest networks',
        ],
      },
    ],
  },
  {
    id: 'hardware',
    label: 'Computer hardware',
    title: 'Computer hardware',
    intro:
      'Servers and computers specified for the work they will do, from billing desks to CAD stations, supplied and set up for your team.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we need a quotation for servers or computers for our organisation.',
    services: [
      {
        id: 'servers',
        title: 'Rack and tower servers',
        description:
          'Servers for ERP, databases, file sharing and virtual machines. Choose rack models for a server room, or tower models for offices without one.',
        points: [
          'Processor, memory and RAID sizing',
          'Redundant power and storage options',
          'Operating system and role configuration',
        ],
      },
      {
        id: 'workstations',
        title: 'Workstations',
        description:
          'High-performance machines for engineering, design and production teams running CAD, CAM, 3D modelling, simulation or rendering software.',
        points: [
          'Professional graphics card options',
          'High-memory, multi-core configurations',
          'Matched to your software requirements',
        ],
      },
      {
        id: 'desktops',
        title: 'Business desktops',
        description:
          'Dependable desktop PCs for accounts, administration, dispatch and shop-floor data entry, with matching configurations that are easier to maintain.',
        points: [
          'Single units or bulk orders',
          'Monitors, peripherals and UPS',
          'Set up for your users and network',
        ],
      },
      {
        id: 'laptops',
        title: 'Business laptops',
        description:
          'Laptops for managers, sales teams and hybrid staff, selected for battery life, durability and the security features your organisation needs.',
        points: [
          'Business-class configurations',
          'Docking stations and accessories',
          'Ready for domain and device management',
        ],
      },
      {
        id: 'mobile-workstations',
        title: 'Mobile workstations',
        description:
          'Workstation-grade performance in a portable form for engineers and designers who take large drawings and 3D models to client sites or the shop floor.',
        points: [
          'Dedicated professional graphics',
          'High-resolution display options',
          'Suited to CAD, BIM and 3D work',
        ],
      },
    ],
  },
  {
    id: 'storage',
    label: 'Storage & backup',
    title: 'Storage and backup',
    intro:
      'Keep drawings, accounts and production records in one controlled place, with copies you can restore when a disk fails or a file is lost.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we would like to discuss NAS storage or a backup solution for our business data.',
    services: [
      {
        id: 'nas-storage',
        title: 'NAS storage',
        description:
          'Central network storage that gives every department shared folders with the right permissions, instead of files scattered across individual PCs.',
        points: [
          'RAID protection against disk failure',
          'User and department access control',
          'Capacity that can grow with your data',
        ],
      },
      {
        id: 'backup-solutions',
        title: 'Backup solutions',
        description:
          'Scheduled backups for servers, computers and shared data, planned around how much work you can afford to lose and how quickly you need to be running again.',
        points: [
          'Automatic server and PC backups',
          'Local, off-site and cloud copies',
          'Restore checks and ransomware recovery planning',
        ],
      },
    ],
  },
  {
    id: 'it-security',
    label: 'IT security',
    title: 'IT security',
    intro:
      'Layered protection for your network, computers, mobile devices and company data, managed centrally rather than machine by machine.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we want to improve IT security in our organisation. Please contact us to discuss.',
    services: [
      {
        id: 'firewalls',
        title: 'Firewalls',
        description:
          'A business firewall controls what enters and leaves your network, blocks known threats and gives remote staff and branch offices a secure way to connect.',
        points: [
          'Firewall selection and rule setup',
          'VPN for branches and remote users',
          'Web, application and intrusion filtering',
        ],
      },
      {
        id: 'dlp-mdm',
        title: 'DLP and MDM',
        description:
          'Data Loss Prevention helps stop confidential files leaving by USB, email or upload. Mobile Device Management applies company policy to phones, tablets and laptops.',
        points: [
          'USB, email and upload controls',
          'Device enrolment and app policies',
          'Remote lock and wipe for lost devices',
        ],
      },
      {
        id: 'endpoint-security',
        title: 'Endpoint security and antivirus',
        description:
          'Endpoint protection (EPS) defends every PC, laptop and server against viruses, ransomware and malicious websites, with one console to see and manage them all.',
        points: [
          'Centrally managed antivirus',
          'Ransomware and web protection',
          'Licensing, deployment and renewals',
        ],
      },
      {
        id: 'domain-server',
        title: 'Domain server',
        description:
          'One central system for user logins, passwords and permissions, so you decide who can access which computers and folders and can remove access when someone leaves.',
        points: [
          'Active Directory setup',
          'Group policies and password rules',
          'Central user and access management',
        ],
      },
    ],
  },
  {
    id: 'surveillance',
    label: 'CCTV & security',
    title: 'CCTV, racks and security systems',
    intro:
      'Physical security and equipment housing for plants, warehouses and offices, installed as part of the same network plan.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we need CCTV, a network rack or a security system for our premises.',
    services: [
      {
        id: 'cctv-network',
        title: 'CCTV network',
        description:
          'IP camera systems covering gates, production areas, stores and offices, with recording capacity planned for the number of days you need to keep footage.',
        points: [
          'Indoor, outdoor and night-vision cameras',
          'NVR recording and storage planning',
          'Live viewing on PC and mobile',
        ],
      },
      {
        id: 'network-rack',
        title: 'Network rack',
        description:
          'Wall-mounted and floor-standing racks that keep switches, servers and patch panels secure, ventilated and easy to service.',
        points: [
          'Rack sizing, supply and installation',
          'Cable management and labelling',
          'Power distribution and cooling fans',
        ],
      },
      {
        id: 'security-systems',
        title: 'Security systems',
        description:
          'Electronic security that controls and records who enters your premises, and works alongside your cameras to protect people, stock and equipment.',
        points: [
          'Card and biometric access control',
          'Time and attendance devices',
          'Intrusion alarms and sensors',
        ],
      },
    ],
  },
  {
    id: 'web-development',
    label: 'Web development',
    title: 'Web development for business',
    intro:
      'A professional website helps buyers and procurement teams find you, understand what you make and send an enquiry.',
    whatsappMessage:
      'Hello Sharp Systems & Services, we would like to discuss a website for our business.',
    services: [
      {
        id: 'business-websites',
        title: 'Business website development',
        description:
          'Fast, mobile-friendly company websites for manufacturers, suppliers and service firms, with clear pages for your products, capabilities and contact details.',
        points: [
          'Company, product and catalogue websites',
          'Search-friendly page structure and content',
          'Enquiry forms, WhatsApp and Google Maps',
          'Domain, hosting and ongoing updates',
        ],
      },
    ],
  },
];

export const INDUSTRY_NEEDS = [
  {
    title: 'Manufacturing plants',
    description:
      'Fiber between sheds, reliable shop-floor connectivity, CAD workstations and cameras on gates and production lines.',
  },
  {
    title: 'Warehouses and logistics',
    description:
      'Wide-area Wi-Fi for scanners and tablets, CCTV over loading bays and controlled entry to stores.',
  },
  {
    title: 'Corporate and branch offices',
    description:
      'Structured cabling, domain logins, business laptops, firewalls and secure links between locations.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share your requirement',
    description:
      'Call, message on WhatsApp or send the enquiry form. Tell us about your site, the number of users and what you want to add or improve.',
  },
  {
    number: '02',
    title: 'Assessment and quotation',
    description:
      'We review your existing setup and site conditions, recommend a suitable solution and confirm the scope and cost before any work starts.',
  },
  {
    number: '03',
    title: 'Installation and handover',
    description:
      'Equipment is installed, configured and tested on your premises, then handed over with a walkthrough for the people who will use it.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'organisations-served',
    question: 'What kind of organisations do you work with?',
    answer:
      'We provide IT infrastructure for industrial companies, manufacturers, warehouses, corporate offices and growing businesses in and around Nashik, including the Satpur and Ambad industrial areas.',
  },
  {
    id: 'complete-setup',
    question: 'Can you set up the complete IT infrastructure for a new office or factory?',
    answer:
      'Yes. We can cover cabling, network racks, switches, Wi-Fi, servers, computers, storage, firewalls, endpoint security and CCTV as one project, so everything is planned to work together.',
  },
  {
    id: 'fiber-or-copper',
    question: 'Do we need a fiber network or is copper cabling enough?',
    answer:
      'Copper Ethernet cabling suits most desks and devices within 100 metres of a switch. Fiber is the better choice for longer runs, links between buildings, and areas where heavy machinery causes electrical interference. Many industrial sites use both.',
  },
  {
    id: 'dlp-mdm-difference',
    question: 'What is the difference between DLP and MDM?',
    answer:
      'DLP (Data Loss Prevention) protects the data itself by controlling how confidential files can be copied, emailed or uploaded. MDM (Mobile Device Management) controls the devices, letting you enforce settings, manage apps and lock or wipe a lost phone or laptop.',
  },
  {
    id: 'nas-and-backup',
    question: 'If we have NAS storage, do we still need a backup?',
    answer:
      'Yes. RAID in a NAS protects against a disk failure, but not against deleted files, ransomware, theft or fire. A separate backup, with at least one copy kept off-site, lets you recover from those situations.',
  },
  {
    id: 'quotation-details',
    question: 'What information do you need to prepare a quotation?',
    answer:
      'The site location, number of users or devices, approximate area to cover, and any equipment already in place. A floor plan helps for networking and CCTV. If you do not have all the details, contact us and we will work through them with you.',
  },
];

export const INQUIRY_TYPES = [
  ...SERVICE_CATEGORIES.map((category) => category.title),
  'Complete IT setup for a new site',
];

export const TEAM_SIZES = [
  'Not sure yet',
  'Up to 10 users',
  '11 to 50 users',
  '51 to 200 users',
  'More than 200 users',
];
