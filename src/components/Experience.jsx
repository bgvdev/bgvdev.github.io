import { useRef, useState } from 'react'

// Product names that should resolve to the live site when they appear in copy.
const links = {
  'auctionalgo.com': 'https://auctionalgo.com',
  'bidsquare.com': 'https://www.bidsquare.com',
  '1stopbedrooms.com': 'https://www.1stopbedrooms.com',
}

const linkPattern = new RegExp(`(${Object.keys(links).map((k) => k.replace(/\./g, '\\.')).join('|')})`)

// Splits a sentence on any known product name and links those fragments.
function withLinks(text) {
  return text.split(linkPattern).map((part, i) =>
    links[part] ? (
      <a
        key={`${part}-${i}`}
        href={links[part]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary font-medium underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

const roles = [
  {
    company: 'JBK Technologies',
    title: 'Full Stack Developer',
    period: 'Aug 2024 - Present',
    years: '2024-Now',
    current: true,
    focus: 'Backend & AI',
    summary: 'Full stack work on auctionalgo.com, an in-house multi-tenant auction product, and on client platforms.',
    tags: ['FastAPI', 'Next.js', 'PostgreSQL', 'Kafka', 'Redis', 'LangGraph'],
    location: 'Remote (Pune, India)',
    points: [
      "Built features for both sides of auctionalgo.com, JBK's own auction product: the panel where sellers manage their auctions and the site where users take part.",
      "Built storefronts that sellers can style from their own panel, choosing the sections, content and layout of their store without asking a developer for changes.",
      "Made one auction system serve many sellers, keeping each seller's data separate and controlling what each role can do. It was also reused on bidsquare.com and a real estate app.",
      "Made the platform respond faster by moving bid notifications, emails and search updates into the background, so people no longer wait for them to finish.",
      "Added an AI assistant that answers admins' questions about guides, auctions, items and invoices, and autofill that suggests item details such as name and price from photos.",
    ],
  },
  {
    company: 'Cybercom Creation',
    title: 'Software Developer',
    period: 'Feb 2023 - Aug 2024',
    years: '2023-2024',
    focus: 'E-commerce',
    summary: 'Features and performance work on 1stopbedrooms.com, a large-scale US e-commerce platform.',
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'jQuery'],
    location: 'Ahmedabad, India',
    points: [
      "Added improvements and fixed speed problems on a large-scale US e-commerce store, working on features that were already live for its customers.",
      "Built the services behind parts of the storefront and its links to outside providers, along with interactive screens that update without reloading the page.",
      "Looked after the automated jobs that process more than 10,000 inventory records every day across multiple brands.",
      "Sped up slow parts of the system that depend on large sets of data, cutting the time some of them took by as much as half.",
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const role = roles[active]

  const onKeyDown = (event) => {
    const keys = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: roles.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (keys[event.key] + roles.length) % roles.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      className="relative z-10 w-full px-margin-mobile md:px-margin-tablet lg:px-margin-desktop py-stack-lg bg-surface"
      id="experience"
    >
      <div className="max-w-container-max mx-auto w-full flex flex-col gap-stack-md">
        <h2 className="font-headline-md text-[24px] font-bold leading-[1.3] sm:text-headline-md text-on-surface tracking-tight">
          Where I've Worked
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[21rem_1fr] gap-4 lg:gap-8 items-start">
          <div role="tablist" aria-label="Work experience" onKeyDown={onKeyDown} className="flex flex-col gap-3">
            {roles.map((item, i) => {
              const selected = i === active
              return (
                <button
                  key={item.company}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={`experience-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="experience-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative overflow-hidden text-left flex flex-col gap-1.5 px-7 py-5 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    selected
                      ? 'border-primary/70 bg-surface-container'
                      : 'border-outline-variant/50 bg-surface-container-low hover:border-primary/50'
                  }`}
                >
                  {item.current && (
                    <span className="absolute top-4 right-4 font-code-sm text-[11px] text-primary bg-primary/10 rounded-full px-3 py-1">
                      Current
                    </span>
                  )}
                  {selected && (
                    <span aria-hidden="true" className="absolute left-0 inset-y-3 w-1 rounded-r-full bg-primary"></span>
                  )}
                  <span className={`font-code-sm text-[12px] ${selected ? 'text-primary' : 'text-on-surface-variant'}`}>
                    {String(i + 1).padStart(2, '0')} · {item.years}
                  </span>
                  <span className="font-headline-md text-[20px] leading-7 font-bold tracking-tight text-on-surface">
                    {item.company}
                  </span>
                  <span className="font-body-md text-[14px] leading-5 text-on-surface-variant">{item.title}</span>
                </button>
              )
            })}
          </div>

          <div
            key={active}
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`experience-tab-${active}`}
            tabIndex={0}
            className="min-w-0 flex flex-col gap-6 p-6 md:p-9 rounded-2xl border border-outline-variant/50 bg-surface-container-low animate-fade-in-up focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <header className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-outline-variant/40">
              <div className="flex flex-col gap-3">
                <p className="font-code-sm text-[13px] text-on-surface-variant">
                  <span className="text-primary font-bold">{role.period}</span> · {role.location}
                </p>
                <h3 className="font-headline-md text-[24px] md:text-[30px] leading-tight font-bold tracking-tight text-on-surface">
                  {role.title} <span className="text-primary">@ {role.company}</span>
                </h3>
              </div>
              <span className="self-start shrink-0 whitespace-nowrap font-code-sm text-[12px] text-on-surface-variant px-4 py-2 rounded-full border border-outline-variant/60 bg-surface-container">
                {role.focus}
              </span>
            </header>

            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">{withLinks(role.summary)}</p>

            <ul className="flex flex-col gap-3 list-disc pl-5 marker:text-primary">
              {role.points.map((point) => (
                <li key={point} className="pl-1 font-body-md text-body-md text-on-surface leading-relaxed">
                  {withLinks(point)}
                </li>
              ))}
            </ul>

            <ul aria-label="Technologies" className="flex flex-wrap gap-2 pt-5 border-t border-outline-variant/40">
              {role.tags.map((tag) => (
                <li key={tag} className="font-code-sm text-[12px] text-on-surface-variant bg-surface-container px-3 py-1 rounded-md">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
