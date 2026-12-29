import { logos } from './logos'

// Only the core stack, in three static rows. `inset` staggers them.
const rows = [
  { inset: '', skills: ['Python', 'TypeScript', 'FastAPI', 'Next.js', 'React'] },
  { inset: 'lg:px-24', skills: ['LangGraph', 'LangChain', 'RAG pipelines', 'Tool calling'] },
  { inset: 'lg:px-10', skills: ['PostgreSQL', 'Redis', 'Kafka', 'Docker', 'AWS'] },
]

// Material Symbols stand-ins for skills that have no brand logo.
const icons = {
  'RAG pipelines': 'manage_search',
  'Tool calling': 'build',
}

function SkillCard({ name }) {
  return (
    <li className="flex md:flex-1 items-center md:justify-center gap-2.5 lg:gap-3 lg:py-5 lg:text-[17px] whitespace-nowrap px-4 py-3 rounded-xl border border-outline-variant/50 bg-surface-container-low font-body-md text-[15px] leading-5 font-medium text-on-surface transition-colors duration-300 hover:border-primary">
      <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center text-primary">
        {logos[name] ? (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
            <path d={logos[name]} />
          </svg>
        ) : (
          <span className="material-symbols-outlined text-[20px]">{icons[name]}</span>
        )}
      </span>
      {name}
    </li>
  )
}

export default function Skills() {
  return (
    <section
      className="relative z-10 w-full px-margin-mobile md:px-margin-tablet lg:px-margin-desktop py-stack-lg bg-surface-container-lowest"
      id="skills"
    >
      <div className="max-w-container-max mx-auto w-full flex flex-col gap-stack-md">
        <h2 className="font-headline-md text-[24px] font-bold leading-[1.3] sm:text-headline-md text-on-surface tracking-tight">
          What I Work With
        </h2>
        {/* Soft shadow on both sides */}
        <div className="flex flex-col gap-2 md:gap-4 md:[mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]">
          {rows.map((row, i) => (
            <ul key={i} aria-label={`Skills, row ${i + 1}`} className={`flex flex-wrap gap-2 md:gap-4 ${row.inset}`}>
              {row.skills.map((name) => (
                <SkillCard key={name} name={name} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
