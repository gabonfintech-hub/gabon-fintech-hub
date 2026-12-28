import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../components/ScrollReveal';
import { ORBIT, PROBLEMS, STAGES, SECTOR_COUNTS } from '../../data/ideaHook';
import './ideaHook.css';

/** Position d'un secteur sur l'orbite (en %). */
function pos(i, rx, ry) {
  const a = (((i * 360) / ORBIT.length - 90) * Math.PI) / 180;
  return { left: `${(50 + rx * Math.cos(a)).toFixed(1)}%`, top: `${(50 + ry * Math.sin(a)).toFixed(1)}%` };
}

function countOf(sector) {
  const n = sector ? SECTOR_COUNTS[sector] : null;
  return typeof n === 'number' ? n : null;
}

function radar(sector) {
  const n = countOf(sector);
  if (!sector) {
    return { num: '13', color: '#38bdf8', msg: 'Le Hub réunit des porteurs de projet dans 13 secteurs de la fintech. Membre, vous saurez qui travaille près de votre idée.' };
  }
  if (n === null) {
    return { num: null, msg: `Membre, vous saurez combien de projets ${sector} existent déjà au Hub, et qui les porte.` };
  }
  if (n === 0) return { num: '0', color: '#e8be5c', msg: `Aucun projet ${sector} au Hub pour l’instant : un terrain vierge, à vous de le prendre.` };
  if (n <= 2) return { num: String(n), color: '#38bdf8', msg: `${n} projet${n > 1 ? 's' : ''} ${sector} au Hub : peu de concurrence, et de belles alliances possibles.` };
  if (n <= 5) return { num: String(n), color: '#38bdf8', msg: `${n} projets ${sector} au Hub : un créneau en croissance, où votre différence comptera.` };
  return { num: String(n), color: '#38bdf8', msg: `${n} projets ${sector} déjà au Hub : votre pitch devra montrer ce qui vous distingue.` };
}

export function IdeaHook() {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState(null);
  const [hover, setHover] = useState(null);
  const [stage, setStage] = useState(0);

  const optIdx = step === 0 ? hover : problem;
  const sector = optIdx !== null ? PROBLEMS[optIdx].sector : null;
  const act = sector ? ORBIT.indexOf(sector) : -1;
  const cnt = countOf(sector);

  const coreSub =
    step === 0
      ? sector ? (cnt !== null ? `${cnt} projet${cnt > 1 ? 's' : ''} au Hub` : sector) : 'Et votre idée ?'
      : step === 1 ? 'Votre idée prend forme' : 'Bienvenue dans l’écosystème';

  const dot = step < 2 ? { left: '50%', top: '50%' } : act >= 0 ? pos(act, 27, 30) : { left: '50%', top: '72%' };
  const r = radar(problem !== null ? PROBLEMS[problem].sector : null);
  const secName = problem !== null ? PROBLEMS[problem].sector || 'Autre domaine' : '';

  const btn =
    'flex min-h-[64px] flex-col gap-1 rounded-2xl border-[1.5px] border-[#e2e1d6] bg-white px-4 py-3.5 text-left text-navy-950 transition hover:border-blue-600 hover:bg-blue-50/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500';

  return (
    <section id="idee-fintech" aria-label="Vous avez une idée fintech ?" className="relative isolate overflow-hidden border-t border-white/10 bg-navy-950 px-5 py-16 text-white lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 hidden h-[520px] w-[520px] rounded-full border border-blue-300/20 md:block" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-56 -left-32 -z-10 hidden h-[440px] w-[440px] rounded-full border border-amber-300/15 md:block" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-12">
        {/* ── Écosystème animé ── */}
        <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
          <p className="m-0 text-[15px] font-semibold text-blue-300">Pour les porteurs de projet</p>
          <h2 className="m-0 font-display text-4xl font-extrabold leading-[1.05] tracking-[-.03em] md:text-[46px]">Vous avez une idée fintech&nbsp;?</h2>
          <p className="m-0 max-w-[470px] text-[17px] leading-relaxed text-[#c7d6ea]">
            Trouvez sa place dans l’écosystème. Deux questions, et nous vous montrons le chemin pour en faire une entreprise.
          </p>
          <div className="ih-orb" role="img" aria-label={act >= 0 ? `Écosystème fintech : ${ORBIT[act]} mis en avant` : 'Écosystème fintech : 13 secteurs autour du Hub'}>
            <div className="ih-ring" style={{ width: '74%', height: '74%', border: '1px solid rgba(186,230,253,0.28)', borderRadius: '44%', animationDuration: '38s' }} />
            <div className="ih-ring" style={{ width: '52%', height: '86%', border: '1px solid rgba(255,255,255,0.18)', animationDuration: '46s', animationDirection: 'reverse' }} />
            <div className="ih-ring" style={{ width: '94%', height: '54%', border: '1px solid rgba(255,255,255,0.13)', animationDuration: '54s' }} />
            <div className="ih-core" aria-hidden="true">
              <span className="font-display text-[30px] font-extrabold leading-none tracking-[-.08em]">GF<span className="text-blue-300">H</span></span>
              <span className="mt-1.5 px-2 text-center text-[10px] font-semibold text-[#c7d6ea]">{coreSub}</span>
            </div>
            {ORBIT.map((label, i) => {
              const on = i === act;
              const p = pos(i, 38, 45);
              return (
                <span
                  key={label}
                  aria-hidden="true"
                  className={on ? 'ih-chip on' : act >= 0 ? 'ih-chip dim' : 'ih-chip'}
                  style={{ ...p, animationDelay: `${(i * 0.31).toFixed(2)}s, ${(i * 0.6).toFixed(2)}s` }}
                >
                  {on && cnt !== null ? `${label} · ${cnt}` : label}
                </span>
              );
            })}
            <div className="ih-proj" style={{ ...dot, opacity: step === 0 ? 0 : 1 }} aria-hidden="true">
              <span>Votre projet</span>
            </div>
          </div>
        </div>

        {/* ── Questions et feuille de route ── */}
        <ScrollReveal className="min-w-0 flex-[1_1_520px]">
          <div className="flex flex-col gap-5 rounded-3xl bg-ivory-50 p-6 text-navy-950 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-7" aria-live="polite">
            {step < 2 && (
              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between text-sm font-semibold text-[#4d5b73]">
                  <span>Question {step + 1} sur 2</span>
                  <span>1 minute</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-1.5 rounded bg-blue-600" />
                  <div className={`h-1.5 rounded ${step >= 1 ? 'bg-blue-600' : 'bg-[#e2e1d6]'}`} />
                </div>
              </div>
            )}

            {step === 0 && (
              <div className="flex flex-col gap-4">
                <h3 className="m-0 font-display text-[26px] font-bold leading-tight tracking-[-.02em]">Quel problème votre idée résout-elle&nbsp;?</h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PROBLEMS.map((p, i) => (
                    <button
                      key={p.label}
                      type="button"
                      className={btn}
                      onClick={() => { setProblem(i); setHover(null); setStep(1); }}
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onBlur={() => setHover(null)}
                    >
                      <span className="text-base font-bold">{p.label}</span>
                      <span className="text-[13px] text-[#4d5b73]">{p.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col gap-4">
                <h3 className="m-0 font-display text-[26px] font-bold leading-tight tracking-[-.02em]">Où en est votre projet&nbsp;?</h3>
                <div className="flex flex-col gap-2.5">
                  {STAGES.map((g, j) => (
                    <button key={g.label} type="button" className={btn} onClick={() => { setStage(j); setStep(2); }}>
                      <span className="text-base font-bold">{g.label}</span>
                      <span className="text-[13px] text-[#4d5b73]">{g.sub}</span>
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setStep(0)} className="min-h-11 self-start px-1 text-[15px] font-semibold text-blue-700 hover:underline">
                  ← Changer de domaine
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-[18px]">
                <div className="flex flex-col gap-2">
                  <span className="self-start rounded-full bg-blue-100 px-3 py-1 text-[13px] font-bold text-blue-700">
                    {secName} · {STAGES[stage].short}
                  </span>
                  <h3 className="m-0 font-display text-[26px] font-bold leading-tight tracking-[-.02em]">Votre feuille de route en 5 étapes</h3>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl bg-navy-800 px-4 py-3.5 text-white">
                  {r.num !== null ? (
                    <span className="min-w-[44px] text-center font-display text-[40px] font-extrabold leading-none" style={{ color: r.color }}>{r.num}</span>
                  ) : (
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-blue-300/15 text-blue-300" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12 18 6" /></svg>
                    </span>
                  )}
                  <span className="text-sm leading-snug text-[#dbe6f3]">{r.msg}</span>
                </div>

                <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {STAGES[stage].road.map(([title, desc], k) =>
                    k < 2 ? (
                      <li key={title} className="flex items-start gap-3.5">
                        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-blue-600 font-display text-[15px] font-extrabold text-white">{k + 1}</span>
                        <span className="flex flex-col gap-0.5">
                          <span className="text-base font-bold">{title}</span>
                          <span className="text-sm text-[#4d5b73]">{desc}</span>
                        </span>
                      </li>
                    ) : (
                      <li key={title} className="flex items-start gap-3.5">
                        <span className="grid h-8 w-8 flex-none place-items-center rounded-full border-[1.5px] border-dashed border-[#b9b6a3] bg-ivory-100" aria-label="Étape réservée aux membres">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b6857" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                        </span>
                        <span className="flex flex-col gap-0.5">
                          <span className="text-base font-bold text-[#3d4757]">{title}</span>
                          <span className="text-[13px] text-[#6b6857]">Guide, modèles et contacts réservés aux membres</span>
                        </span>
                      </li>
                    )
                  )}
                </ol>

                <div className="flex flex-col gap-2.5 border-t border-[#e2e1d6] pt-4">
                  <Link
                    to="/adhesion"
                    className="flex min-h-[52px] items-center justify-center rounded-full bg-[#e8be5c] px-5 text-center text-base font-bold text-navy-950 transition hover:-translate-y-0.5 hover:bg-[#dfb04a]"
                  >
                    Débloquer ma feuille de route complète
                  </Link>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13px] text-[#4d5b73]">Adhésion gratuite jusqu’en 2030 · 2 minutes</span>
                    <button type="button" onClick={() => { setStep(0); setProblem(null); }} className="min-h-11 px-1 text-sm font-semibold text-blue-700 hover:underline">
                      Recommencer
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
