import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Github, Play, ShieldCheck } from 'lucide-react';
import { terminalSound } from '../../utils/terminalSound';

const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

function StatusLine({ project }) {
  const live = project.status === 'Live';
  return (
    <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-text-secondary">
      <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-slate-400 dark:bg-slate-500'}`} aria-hidden="true" />
      <span className="font-semibold text-text-primary">{project.status}</span>
      <span aria-hidden="true">·</span><span>{project.year}</span>
      <span aria-hidden="true">·</span><span className="uppercase">{project.category}</span>
    </p>
  );
}

function StackLine({ project, limit = 5 }) {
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
    <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4 text-left">
      {[
        ['Problem', project.problem],
        ['Built', project.built],
        ['How it works', project.architecture],
        ['My contribution', project.contribution],
        ['Proof', project.proof],
      ].filter(([, v]) => v).map(([label, value]) => (
        <div key={label}>
          <h5 className="mb-1.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-primary)]">{label}</h5>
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

/* ── Live product embed (same treatment for every live exhibit) ──────────── */

function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
}

function LiveEmbed({ project, figureNo, tall = false }) {
  const src = project.preview || project.live;
  const host = hostOf(src);
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-card)] shadow-[0_24px_60px_-24px_rgba(2,6,23,0.45)]">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3" aria-hidden="true">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" /><span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" /><span className="h-2.5 w-2.5 rounded-full bg-[var(--border)]" />
          </span>
          <span className="truncate rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-text-secondary">{host}</span>
          <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> LIVE PRODUCT
          </span>
        </div>
        <iframe title={`${project.title} live product`} src={src} loading="lazy"
          className={`w-full bg-white ${tall ? 'h-[420px] md:h-[520px]' : 'h-[400px] md:h-[500px]'}`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-text-secondary">
        <span>Fig. {figureNo} — The actual product, embedded live. Fully interactive — try it right here.</span>
        <a href={project.live || src} target="_blank" rel="noreferrer" data-hoverable="true" className="font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-none">
          Open {host} instead →
        </a>
      </figcaption>
    </figure>
  );
}

/* ── Schematics for products with no public live site ── */

function CheckoutVisual() {
  const steps = [
    ['Cart received', '3 items · ₹2,747', 'seen'],
    ['Spending cap ₹2,000', 'over cap → negotiate, never silently charge', 'guard'],
    ['Negotiation floor', 'seller minimum respected', 'guard'],
    ['Decision', 'CONFIRM at ₹1,999 · reason written to audit log first', 'decision'],
  ];
  return (
    <div className="flex h-full flex-col justify-center p-6 sm:p-8" role="img" aria-label="Schematic of the checkout agent: a cart is checked against a spending cap and negotiation floor, then a confirm decision is written to the audit log">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-text-secondary">Agent on duty · schematic</p>
      <ol className="mt-5 space-y-0">
        {steps.map(([title, note, kind], i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.4, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {i < steps.length - 1 && <span className="absolute left-[13px] top-7 h-[calc(100%-24px)] w-px bg-[var(--border)]" aria-hidden="true" />}
            <span className={`z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-bold ${
              kind === 'decision'
                ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                : 'border-[var(--border)] bg-[var(--surface-elevated)] text-text-secondary'
            }`} aria-hidden="true">
              {kind === 'decision' ? <ShieldCheck size={13} /> : i + 1}
            </span>
            <span className="min-w-0 pt-0.5">
              <span className="block font-space text-[15px] font-bold leading-tight text-text-primary">{title}</span>
              <span className="mt-0.5 block text-[13px] leading-relaxed text-text-secondary">{note}</span>
            </span>
          </motion.li>
        ))}
      </ol>
      <p className="mt-5 border-t border-[var(--border)] pt-3 font-mono text-[10.5px] leading-relaxed text-text-secondary">
        audit.log → <span className="text-text-primary">decision + human-readable reason, written before any payment</span>
      </p>
    </div>
  );
}

function RoastVisual() {
  return (
    <div className="flex h-full items-center justify-center p-6 sm:p-8" role="img" aria-label="Schematic of RoastMyResume: a resume document beside a sample rejection-risk score and missing keyword gaps">
      <div className="grid w-full max-w-[430px] gap-3 sm:grid-cols-5">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4 sm:col-span-3">
          <div className="h-2 w-2/3 rounded bg-text-primary/70" aria-hidden="true" />
          <div className="mt-2 h-1.5 w-1/3 rounded bg-text-secondary/40" aria-hidden="true" />
          <div className="mt-4 space-y-1.5" aria-hidden="true">
            <div className="h-1.5 w-full rounded bg-text-secondary/25" /><div className="h-1.5 w-11/12 rounded bg-text-secondary/25" />
            <div className="h-1.5 w-full rounded bg-text-secondary/25" /><div className="h-1.5 w-4/5 rounded bg-[var(--error)]/50" />
            <div className="h-1.5 w-full rounded bg-text-secondary/25" /><div className="h-1.5 w-3/5 rounded bg-text-secondary/25" />
          </div>
          <p className="mt-4 font-mono text-[9.5px] leading-relaxed text-text-secondary">sample resume · weak bullet flagged<br />“improved performance” — by how much?</p>
        </div>
        <div className="flex flex-col gap-3 sm:col-span-2">
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-card)] p-4 text-center">
            <span className="font-space text-3xl font-bold text-text-primary">0–100</span>
            <span className="mt-1 font-mono text-[9.5px] uppercase leading-snug text-text-secondary">rejection-risk<br />score</span>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-card)] p-3.5">
            <p className="font-mono text-[9.5px] font-bold uppercase text-text-secondary">JD gaps found</p>
            <p className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-text-primary">CI/CD · Docker · testing</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const VISUALS = { 2: CheckoutVisual, 4: RoastVisual };
const VISUAL_TINT = {
  2: 'bg-[var(--surface-card)]',
  4: 'bg-rose-50 dark:bg-rose-950/20',
};

function ProjectActions({ project, onSimulate, expanded, onToggle }) {
  return (
    <>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => onSimulate(project)} data-hoverable="true" className="btn-primary !px-5">
          <Play size={14} aria-hidden="true" /> {project.simLabel}
        </button>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" data-hoverable="true" className="btn-secondary !px-5">
            Visit live <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} source on GitHub`} data-hoverable="true" className="icon-btn" title="Source on GitHub">
          <Github size={16} aria-hidden="true" />
        </a>
      </div>
      <button type="button" onClick={onToggle} aria-expanded={expanded} data-hoverable="true"
        className="mt-5 inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-[var(--accent-primary)] focus-visible:outline-none">
        Read the case notes <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
      {expanded && <CaseNotes project={project} />}
    </>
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
  const toggle = (id) => setExpandedId((cur) => (cur === id ? null : id));

  return (
    <div className="w-full text-left">
      <header className="border-t border-[var(--border)] pt-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">02 — Selected work</p>
            <h2 className="font-space text-4xl font-bold leading-[1.05] tracking-tight text-text-primary md:text-5xl">
              Products, exhibited<br />
              <span className="serif-i font-medium">while they run.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-secondary">
              Four real products. The live ones are embedded right here — interact with them in place; every exhibit also has a working demo. No signup, no video, no mockup theatre.
            </p>
          </div>
          <dl className="flex gap-8 font-mono text-[11px] text-text-secondary">
            <div><dt className="sr-only">Projects</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(projects.length).padStart(2, '0')}</dd><dd>exhibits</dd></div>
            <div><dt className="sr-only">Live</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(liveCount).padStart(2, '0')}</dd><dd>live sites</dd></div>
            <div><dt className="sr-only">Demos</dt><dd className="font-space text-2xl font-bold text-text-primary">{String(projects.length).padStart(2, '0')}</dd><dd>run here</dd></div>
          </dl>
        </div>
      </header>

      {/* ── Featured exhibit: SyncSocio, cinematic live frame ── */}
      <motion.article {...fade} viewport={{ once: true, margin: '-8% 0px' }} className="mt-12">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-4">
              <StatusLine project={featured} />
              <span className="font-mono text-[11px] text-text-secondary">Exhibit 01</span>
            </div>
            <h3 className="mt-4 font-space text-4xl font-bold tracking-tight text-text-primary">{featured.title}</h3>
            <p className="serif-i mt-2 text-xl leading-snug text-text-primary">{featured.outcome}</p>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{featured.description}</p>
            <ul className="mt-5 space-y-2">
              {featured.proof.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
                  <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5"><StackLine project={featured} /></div>
            <ProjectActions project={featured} onSimulate={openSim} expanded={expandedId === featured.id} onToggle={() => toggle(featured.id)} />
          </div>

          <div className="lg:col-span-8">
            <LiveEmbed project={featured} figureNo="01" tall />
          </div>
        </div>
      </motion.article>

      {/* ── Remaining exhibits: live embed when the product is public ── */}
      <div className="mt-20 space-y-20 md:space-y-24">
        {rest.map((proj, i) => {
          const Visual = VISUALS[proj.id] || CheckoutVisual;
          const flipped = i % 2 === 1;
          const hasLiveEmbed = Boolean(proj.preview || proj.live);
          return (
            <motion.article key={proj.id} {...fade} viewport={{ once: true, margin: '-8% 0px' }}>
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${flipped ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center justify-between gap-4">
                    <StatusLine project={proj} />
                    <span className="font-mono text-[11px] text-text-secondary">Exhibit {String(i + 2).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-4 font-space text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">{proj.title}</h3>
                  <p className="serif-i mt-2 text-lg leading-snug text-text-primary">{proj.outcome}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{proj.description}</p>
                  <ul className="mt-4 space-y-2">
                    {proj.proof.slice(0, 2).map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
                        <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5"><StackLine project={proj} limit={4} /></div>
                  <ProjectActions project={proj} onSimulate={openSim} expanded={expandedId === proj.id} onToggle={() => toggle(proj.id)} />
                </div>
                <div className={`lg:col-span-7 ${flipped ? 'lg:order-1' : ''}`}>
                  {hasLiveEmbed ? (
                    <LiveEmbed project={proj} figureNo={String(i + 2).padStart(2, '0')} />
                  ) : (
                    <>
                      <div className={`min-h-[340px] overflow-hidden rounded-2xl border border-[var(--border)] ${VISUAL_TINT[proj.id] || ''}`}>
                        <Visual />
                      </div>
                      <p className="mt-3 font-mono text-[11px] text-text-secondary">
                        Fig. {String(i + 2).padStart(2, '0')} — No public live site, so here is a schematic of the real flow. Press “{proj.simLabel}” to run it.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <p className="mt-16 border-t border-[var(--border)] pt-4 font-mono text-[11px] leading-relaxed text-text-secondary">
        Everything above runs in your browser. Source for all four projects is on GitHub — the demos mirror the real system logic, simplified to fit here.
      </p>
    </div>
  );
}
