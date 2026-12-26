import { ArrowUpRight } from 'lucide-react';
import { INDUSTRY_NEEDS, buildWhatsAppUrl } from '../data/business';
import { Reveal } from './MotionPrimitives';

const SITE_NODES = [
  { x: 10, y: 262, title: 'Servers & NAS', detail: 'Data and backup' },
  { x: 250, y: 262, title: 'Office LAN', detail: 'PCs and laptops' },
  { x: 10, y: 352, title: 'Shop-floor Wi-Fi', detail: 'Over fiber links' },
  { x: 250, y: 352, title: 'CCTV & access', detail: 'Gates and stores' },
];

function SiteNetworkDiagram() {
  return (
    <svg
      viewBox="0 0 480 430"
      role="img"
      aria-label="Example site network: the internet connects through a firewall to a core switch in the network rack, which links servers and NAS, the office LAN, shop-floor Wi-Fi, and CCTV and access control."
      className="mx-auto h-auto w-full max-w-lg"
    >
      <g fill="none" className="stroke-gold-500" strokeWidth="2">
        <path d="M240 52V82M240 142V172M240 232V382M230 292H250M230 382H250" />
      </g>
      <g textAnchor="middle" className="font-display">
        <text x="240" y="38" fontSize="18" fontWeight="600" className="fill-ivory-200">
          Internet
        </text>
        <rect x="130" y="82" width="220" height="60" className="fill-gold-500" />
        <text x="240" y="119" fontSize="19" fontWeight="700" className="fill-maroon-800">
          Firewall
        </text>
        <rect x="130" y="172" width="220" height="60" className="fill-maroon-800 stroke-gold-500" strokeWidth="2" />
        <text x="240" y="198" fontSize="18" fontWeight="700" className="fill-white">
          Core switch
        </text>
        <text x="240" y="219" fontSize="15" className="fill-ivory-200">
          In the network rack
        </text>
        {SITE_NODES.map((node) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y={node.y}
              width="220"
              height="60"
              className="fill-maroon-800 stroke-gold-500/50"
              strokeWidth="1.5"
            />
            <text x={node.x + 110} y={node.y + 26} fontSize="18" fontWeight="700" className="fill-white">
              {node.title}
            </text>
            <text x={node.x + 110} y={node.y + 47} fontSize="15" className="fill-ivory-200">
              {node.detail}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function IndustriesSection() {
  return (
    <section id="industries" className="py-10 sm:py-14">
      <div className="blade-top-section bg-maroon-700 pt-18 pb-16 text-ivory-50 sm:pt-22 sm:pb-20 dark:bg-maroon-900">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <h2 className="font-display text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                One connected plan for your whole site
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory-200/90">
                Industrial sites depend on networks, computers and security working together. Planning them as one system avoids gaps between vendors and leaves room to expand.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Sharp Systems & Services, we would like to discuss IT infrastructure for our site.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-gold-500 px-5 py-3 text-sm font-semibold text-maroon-800 transition-colors hover:bg-gold-400"
              >
                <span>Discuss your site</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
            <Reveal delay={100} variant="fade">
              <SiteNetworkDiagram />
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 border-t border-gold-500/25 pt-10 md:grid-cols-3">
            {INDUSTRY_NEEDS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90} variant="fade">
                <h3 className="font-display text-lg font-bold tracking-tight text-white">{item.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ivory-200/85">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
