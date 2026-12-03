import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github, Play } from 'lucide-react';
import { terminalSound } from '../../utils/terminalSound';

const fade = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

function StatusLine({ project }) {
  const live = project.status === 'Live';
  return (
    <p className="flex items-center gap-2 font-mono text-[11px] text-text-secondary">
      <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-slate-400 dark:bg-slate-500'}`} aria-hidden="true" />
      <span className="font-semibold text-text-primary">{project.status}</span>
      <span aria-hidden="true">·</span>
      <span>{project.year}</span>
      <span aria-hidden="true">·</span>
      <span className="uppercase">{project.category}</span>
    </p>
  );
}

function StackLine({ project, limit = 4 }) {
  const shown = project.techStack.slice(0, limit);
  const rest = project.techStack.length - shown.length;
  return (
    <p className="font-mono text-[11px] leading-relaxed text-text-secondary">
      {shown.join('  ·  ')}{rest > 0 ? `  ·  +${rest} more` : ''}
    </p>
  );
}

function CaseNotes({ project }) {
  return (
    <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 text-left dark:border-white/10">
      {[
        ['Problem', project.problem],
        ['Built', project.built],
        ['Proof', project.proof],
      ].map(([label, value]) => (
        <div key={label}>
          <h5 className="mb-1.5 font-mono text-[10px] font-bold uppercase text-sky-700 dark:text-nano-cyan">{label}</h5>
          {Array.isArray(value) ? (
            <ul className="space-y-1">
              {value.map((item) => (
                <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-text-secondary">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] leading-relaxed text-text-secondary">{value}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ProjectShowcase({ projects, onSimulate }) {
  const [expandedId, setExpandedId] = useState(null);
  const featured = projects.find((p) => p.featured) || projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);
  const liveCount = projects.filter((p) => p.live).length;

  const openSim = (project) => {
    terminalSound.playCommandEnter();
    onSimulate(project);
  };
  const toggle = (id) => {
    terminalSound.playHoverTick();
    setExpandedId((cur) => (cur === id ? null : id));
  };

  return (
    <div className="w-full text-left">
      <header className="border-t border-slate-300 pt-8 dark:border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] font-semibold text-sky-700 dark:text-nano-cyan">02 — Selected work</p>
            <h2 className="font-space text-4xl font-bold leading-[1.05] tracking-tight text-text-primary md:text-5xl">
              Work that ships,<br />shown working.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-secondary">
              Four products, each with a live demo you can run right here — no signup, no video. Read the case notes, then press play.
            </p>
          </div>
          <dl className="flex gap-8 font-mono text-[11px] text-text-secondary">
            <div><dt className="sr-only">Projects</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(projects.length).padStart(2, '0')}</dd><dd>projects</dd></div>
            <div><dt className="sr-only">Live</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(liveCount).padStart(2, '0')}</dd><dd>live site</dd></div>
            <div><dt className="sr-only">Demos</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(projects.length).padStart(2, '0')}</dd><dd>interactive demos</dd></div>
          </dl>
        </div>
      </header>

      <motion.article {...fade} viewport={{ once: true, margin: '-8% 0px' }} className="mt-10 overflow-hidden rounded-xl border border-slate-300 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="flex items-center justify-between gap-4">
              <StatusLine project={featured} />
              <span className="font-mono text-[11px] text-text-secondary">01 / Featured</span>
            </div>
            <h3 className="mt-5 font-space text-3xl font-bold tracking-tight text-text-primary">{featured.title}</h3>
            <p className="mt-2 text-[17px] font-medium leading-snug text-text-primary">{featured.outcome}</p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{featured.description}</p>
            <ul className="mt-5 space-y-2">
              {featured.built.slice(0, 3).map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
                  <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-sky-600 dark:bg-nano-cyan" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6"><StackLine project={featured} limit={5} /></div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {featured.live && (
                <a href={featured.live} target="_blank" rel="noreferrer" data-hoverable="true"
                  className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 dark:focus-visible:ring-nano-cyan">
                  Visit live site <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <button type="button" onClick={() => openSim(featured)} data-hoverable="true"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/15 dark:hover:border-white/30 dark:hover:bg-white/5 dark:focus-visible:ring-nano-cyan">
                <Play size={14} aria-hidden="true" /> {featured.simLabel}
              </button>
              <a href={featured.github} target="_blank" rel="noreferrer" aria-label={`${featured.title} source on GitHub`} data-hoverable="true"
                className="rounded-md p-2.5 text-text-secondary transition-colors hover:bg-slate-100 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:hover:bg-white/5 dark:focus-visible:ring-nano-cyan">
                <Github size={17} aria-hidden="true" />
              </a>
            </div>
            <button type="button" onClick={() => toggle(featured.id)} aria-expanded={expandedId === featured.id} data-hoverable="true"
              className="mt-6 inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-nano-cyan dark:focus-visible:ring-nano-cyan">
              Case notes <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${expandedId === featured.id ? 'rotate-180' : ''}`} />
            </button>
            {expandedId === featured.id && <CaseNotes project={featured} />}
          </div>

          <figure className="border-t border-slate-200 dark:border-white/10 lg:col-span-7 lg:border-l lg:border-t-0">
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-2.5 dark:border-white/10" aria-hidden="true">
                <span className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" /></span>
                <span className="truncate rounded bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-text-secondary dark:bg-white/5">syncsocio.com</span>
                <span className="ml-auto hidden font-mono text-[10px] text-emerald-600 dark:text-emerald-400 sm:block">live</span>
              </div>
              <iframe title="SyncSocio live product" src={featured.preview} loading="lazy"
                className="min-h-[320px] w-full flex-1 bg-white md:min-h-[400px]"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
              <figcaption className="border-t border-slate-200 px-4 py-2.5 font-mono text-[11px] text-text-secondary dark:border-white/10">
                Fig. 01 — The actual product, embedded live. If your network blocks embeds, use Visit live site.
              </figcaption>
            </div>
          </figure>
        </div>
      </motion.article>

      <div className="mt-14 flex items-center gap-4">
        <h3 className="font-mono text-[11px] font-semibold text-text-secondary">More work</h3>
        <span className="h-px flex-1 bg-slate-300 dark:bg-white/10" aria-hidden="true" />
        <span className="font-mono text-[11px] text-text-secondary">{rest.length} projects</span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {rest.map((proj, i) => (
          <motion.article key={proj.id} {...fade} viewport={{ once: true, margin: '-8% 0px' }}
            className="flex flex-col rounded-lg border border-slate-300 bg-white/70 p-6 transition-colors hover:border-slate-400 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20">
            <div className="flex items-center justify-between gap-3">
              <StatusLine project={proj} />
              <span className="font-mono text-[11px] text-text-secondary">{String(i + 2).padStart(2, '0')}</span>
            </div>
            <h4 className="mt-4 font-space text-xl font-bold leading-tight tracking-tight text-text-primary">{proj.title}</h4>
            <p className="mt-2 text-sm font-medium leading-snug text-text-primary">{proj.outcome}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">{proj.description}</p>
            <ul className="mt-4 space-y-1.5">
              {proj.proof.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-text-secondary">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5"><StackLine project={proj} /></div>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6">
              <button type="button" onClick={() => openSim(proj)} data-hoverable="true"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sky-700 transition-colors hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-nano-cyan dark:hover:text-white dark:focus-visible:ring-nano-cyan">
                <Play size={13} aria-hidden="true" /> {proj.simLabel}
              </button>
              <a href={proj.github} target="_blank" rel="noreferrer" aria-label={`${proj.title} source on GitHub`} data-hoverable="true"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-nano-cyan">
                <Github size={14} aria-hidden="true" /> Code
              </a>
              <button type="button" onClick={() => toggle(proj.id)} aria-expanded={expandedId === proj.id} data-hoverable="true"
                className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-nano-cyan">
                Notes <ChevronDown size={13} aria-hidden="true" className={`transition-transform ${expandedId === proj.id ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {expandedId === proj.id && <CaseNotes project={proj} />}
          </motion.article>
        ))}
      </div>

      <p className="mt-10 border-t border-slate-300 pt-4 font-mono text-[11px] leading-relaxed text-text-secondary dark:border-white/10">
        Everything above runs in your browser. Source for all four projects is on GitHub — the demos mirror the real system logic, simplified to fit here.
      </p>
    </div>
  );
}
