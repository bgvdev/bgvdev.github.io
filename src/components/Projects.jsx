import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    title: 'AI Interview Suite',
    summary:
      'Practice technical interviews with AI. Upload your resume and a job description, answer five questions written for that role, and get a scored report with feedback on each answer. You can retake the interview to improve, and chat with an AI coach about your results.',
    live: 'https://aiinterviewsuite.vercel.app',
    repos: [{ label: 'GitHub', href: 'https://github.com/ai-interview-suite' }],
  },
  {
    title: 'DocChat',
    summary:
      'Chat with your own documents. Upload PDF or text files, ask questions and watch the answers appear live, each one showing the passages it came from. It can also read and summarize whole documents, remembers the conversation, and never deletes anything without your confirmation.',
    live: 'https://aidocchat.vercel.app',
    repos: [{ label: 'GitHub', href: 'https://github.com/bgvdev/docchat' }],
  },
  {
    title: 'TrakSpend',
    summary:
      'Keep track of where your money goes. Log expenses by category and payment method, search and filter your history, and export it when you need to. A dashboard and reports with charts show your spending by category, payment method, day and month.',
    live: 'https://trakspend.vercel.app',
    repos: [{ label: 'GitHub', href: 'https://github.com/bgvdev/expense-tracker' }],
  },
]

const linkClass =
  'inline-flex items-center gap-1.5 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant transition-colors hover:text-primary'

// Centered on the carousel's edge, hidden when there is nothing further that way.
const arrowClass =
  'absolute top-1/2 -translate-y-1/2 z-10 flex h-14 w-9 md:w-11 items-center justify-center rounded border border-outline-variant bg-surface-container-high text-primary shadow-lg transition-all hover:bg-primary hover:text-on-primary hover:border-primary disabled:opacity-0 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'

// Fades the cards into the page on a side that has more to scroll to.
const shadowClass =
  'pointer-events-none absolute inset-y-0 w-6 md:w-20 from-surface to-transparent transition-opacity duration-300'

function ProjectCard({ project }) {
  return (
    <li className="group shrink-0 snap-start w-[85%] md:w-[46%] flex flex-col gap-5 p-6 md:p-8 rounded-2xl border border-outline-variant/50 bg-surface-container-low transition-colors duration-300 hover:border-primary">
      <div className="flex flex-col gap-1">
        <h3 className="font-headline-md text-[24px] md:text-[28px] leading-tight font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{project.summary}</p>
      <div className="mt-auto pt-5 border-t border-outline-variant/30 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a className={`${linkClass} text-primary`} href={project.live} target="_blank" rel="noopener noreferrer">
          Live
          <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
        </a>
        {project.repos.map((repo) => (
          <a key={repo.href} className={linkClass} href={repo.href} target="_blank" rel="noopener noreferrer">
            <span className="material-symbols-outlined text-[16px]">code</span>
            {repo.label}
          </a>
        ))}
      </div>
    </li>
  )
}

export default function Projects() {
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  // Keeps the arrows and shadows in step with the scroll position, however it
  // was reached (arrow, swipe, trackpad or keyboard).
  useEffect(() => {
    const track = trackRef.current
    const update = () => {
      const start = track.scrollLeft <= 1
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(track)
    return () => {
      track.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  // Moves by one card, measured so it includes the gap.
  const step = (direction) => {
    const track = trackRef.current
    const [first, second] = track.children
    if (!second) return
    track.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
  }

  return (
    <section
      className="relative z-10 w-full px-margin-mobile md:px-margin-tablet lg:px-margin-desktop py-stack-lg bg-surface"
      id="projects"
    >
      <div className="max-w-container-max mx-auto w-full flex flex-col gap-stack-md">
        <h2 className="font-headline-md text-[24px] font-bold leading-[1.3] sm:text-headline-md text-on-surface tracking-tight">
          What I've Built
        </h2>

        <div className="relative">
          <button
            type="button"
            className={`${arrowClass} left-0 -translate-x-1/2`}
            aria-label="Previous project"
            aria-controls="projects-track"
            disabled={edges.start}
            onClick={() => step(-1)}
          >
            <span className="material-symbols-outlined text-[26px]">chevron_left</span>
          </button>
          <ul
            ref={trackRef}
            id="projects-track"
            aria-label="Projects"
            tabIndex={0}
            className="relative flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
          <div aria-hidden="true" className={`${shadowClass} left-0 bg-gradient-to-r ${edges.start ? 'opacity-0' : ''}`}></div>
          <div aria-hidden="true" className={`${shadowClass} right-0 bg-gradient-to-l ${edges.end ? 'opacity-0' : ''}`}></div>
          <button
            type="button"
            className={`${arrowClass} right-0 translate-x-1/2`}
            aria-label="Next project"
            aria-controls="projects-track"
            disabled={edges.end}
            onClick={() => step(1)}
          >
            <span className="material-symbols-outlined text-[26px]">chevron_right</span>
          </button>
        </div>
      </div>
    </section>
  )
}
