export default function Hero() {
  return (
    <section
      className="relative z-10 w-full min-h-[min(870px,calc(100svh-5rem))] flex items-center justify-center px-margin-mobile md:px-margin-tablet lg:px-margin-desktop py-stack-lg border-b border-outline-variant/30"
      id="hero"
    >
      <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-12 lg:col-span-4 lg:order-last flex justify-start lg:justify-end items-center mb-4 lg:mb-0">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-full lg:h-auto lg:max-w-sm lg:aspect-square animate-fade-in-up">
            {/* Faint ring with an accent arc that circles the photo. The clip keeps
                the spinning box's corners from widening the page. */}
            <div className="absolute -inset-2 lg:-inset-4 rounded-full overflow-hidden" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary animate-[spin_10s_linear_infinite]"></div>
            </div>
            <picture>
              <source srcSet="/profile.webp" type="image/webp" />
              <img
                src="/profile.jpg"
                alt="Bhargav Gohel"
                width="640"
                height="640"
                fetchPriority="high"
                className="relative w-full h-full object-cover rounded-full border border-outline-variant/40 shadow-xl bg-surface-container"
              />
            </picture>
          </div>
        </div>
        <div className="md:col-span-12 lg:col-span-8 flex flex-col items-start justify-center gap-stack-md">
          <div className="flex flex-col items-start gap-4">
            <span className="font-code-sm text-code-sm uppercase tracking-widest text-primary inline-flex items-center gap-3">
              <span className="w-8 h-px bg-primary"></span>
              Software Engineer · Full Stack & AI Integration
            </span>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-surface max-w-4xl tracking-tighter mix-blend-difference">
              Building <span className="text-primary-fixed-dim">scalable</span> web apps & backend systems.
            </h1>
          </div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            For 3.5+ years I have been turning ideas into product features that hold up in the real world. I build the
            interface, the backend and everything that ties them together. AI is part of how I build now, shaped into
            features that save people time every day.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 w-full sm:w-auto">
            <a
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider rounded overflow-hidden shadow-lg transition-all hover:bg-primary-hover hover:shadow-primary/20 hover:-translate-y-1"
              href="#projects"
            >
              <span className="relative z-10 font-bold">View Projects</span>
              <span className="material-symbols-outlined relative z-10 text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </a>
            <a
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-outline text-on-surface font-label-caps text-label-caps uppercase tracking-wider rounded transition-all hover:border-primary hover:text-primary hover:-translate-y-1"
              href="#contact"
            >
              Say Hello
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
