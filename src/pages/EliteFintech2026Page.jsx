import { Link } from 'react-router-dom';
import { Eyebrow } from '../components/Eyebrow';
import { Button } from '../components/Button';
import { Icon, cx } from '../components/Icon';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoMeta } from '../components/SeoMeta';
import { LiveStreamLinks } from '../components/LiveStreamLinks';
import { RecapVideo } from '../components/RecapVideo';
import { efc2026 } from '../data/efc2026';
import {
  getEventPhase,
  INVITATIONS_CLOSE_LABEL,
  EFC_2026_PATH,
  PHOTO_LINKS,
} from '../config/eventPhase';

export function EliteFintech2026Page() {
  const phase = getEventPhase();
  const closed = phase === 'live' || phase === 'replay';

  const facts = [
    { label: 'Date', value: efc2026.date },
    { label: 'Horaires', value: efc2026.hours },
    { label: 'Lieu', value: efc2026.venue },
    { label: 'Enjeu', value: `${efc2026.finalists} · ${efc2026.prize}` },
  ];

  return (
    <>
      <SeoMeta
        title="Elite FinTech Competition 2026 · Programme, direct et photos · Gabon FinTech Hub"
        description="Finale de la 1re édition de l'Elite FinTech Competition, samedi 5 décembre 2026 à l'Hôtel L'Orchidée (Owendo) : programme, retransmission en direct sur LinkedIn et YouTube, photos."
        ogUrl={EFC_2026_PATH}
      />

      {/* ── 1. En-tête ── */}
      <section className="relative isolate overflow-hidden bg-navy-800 pb-14 pt-28 text-white md:pb-20 md:pt-32">
        <div className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full border border-blue-400/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-96 w-96 rounded-full border border-amber-300/10" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <ScrollReveal>
            <nav aria-label="Fil d'Ariane" className="mb-5 text-xs text-white/60">
              <Link to="/evenements" className="hover:text-white hover:underline">Événements</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-white/85">Elite FinTech Competition 2026</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2.5">
              <Eyebrow light>
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-blue-300" />
                EN ROUTE VERS LE CANADA · 2027
              </Eyebrow>
              <span className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                {efc2026.edition}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-.06em] md:text-6xl">
              <span className="text-amber-300">Elite</span> FinTech Competition 2026
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ivory-100/85 md:text-lg">
              Six fintechs gabonaises finalistes pitchent devant un jury d'experts. La lauréate
              représentera le Gabon au Canada Africa FinTech Summit 2027 à Toronto.
            </p>

            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <dt className="text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/80">{f.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-white">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              {closed ? (
                <StatusClosed phase={phase} />
              ) : (
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button to="/invitation" light className="font-bold">
                    Demander une invitation <Icon className="h-4 w-4" />
                  </Button>
                  <p className="text-xs leading-5 text-white/70">
                    Demandes d'invitation ouvertes jusqu'au {INVITATIONS_CLOSE_LABEL}.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Récap vidéo ── */}
      {efc2026.recap && (
        <section id="video" className="overflow-hidden bg-ivory-100/60 py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <ScrollReveal>
              <RecapVideo
                {...efc2026.recap}
                title="Revivez la finale en 40 secondes"
                text="Six fintechs, un jury d'experts et un billet pour Toronto : l'ambiance de la grande finale du 5 décembre 2026 à l'Hôtel L'Orchidée, à Owendo."
              />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* ── 2. Suivre en direct ── */}
      <section id="direct" className="border-b border-navy-900/10 bg-blue-100">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <ScrollReveal>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.18em] text-blue-800">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
              </span>
              {phase === 'replay' ? 'Replay' : 'Retransmission en direct'}
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-navy-950 md:text-3xl">
              {phase === 'replay' ? 'Revivez la finale' : 'Suivez la finale où que vous soyez'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-navy-800/75">
              {phase === 'replay'
                ? 'La finale du 5 décembre est à revoir sur nos pages LinkedIn et YouTube.'
                : 'La finale est retransmise en direct le samedi 5 décembre 2026 à partir de 10h30 (heure de Libreville) sur notre page LinkedIn et notre chaîne YouTube.'}
            </p>
          </ScrollReveal>
          <LiveStreamLinks />
        </div>
      </section>

      {/* ── 3. Programme ── */}
      <section id="programme" className="mx-auto max-w-7xl px-5 py-16 md:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-start xl:grid-cols-[1fr_500px]">
          <ScrollReveal>
            <Eyebrow>PLAN DE VOL · PROGRAMME</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-[-.05em] text-navy-950 md:text-4xl">
              Le programme de la finale
            </h2>
            <p className="mt-3 text-sm text-navy-800/70">
              {efc2026.date} · {efc2026.hours} · {efc2026.venue}
            </p>
            <ol className="mt-8 divide-y divide-dashed divide-navy-900/15 border-y border-dashed border-navy-900/15">
              {efc2026.programme.map((item) => (
                <li
                  key={item.time}
                  className={cx(
                    'grid grid-cols-[118px_1fr] gap-4 px-3 py-3 text-sm sm:grid-cols-[140px_1fr]',
                    item.highlight === 'pitch' && 'rounded-xl bg-navy-900/5 font-bold',
                    item.highlight === 'prize' && 'rounded-xl bg-gradient-to-r from-amber-300 to-amber-500 font-bold text-navy-950'
                  )}
                >
                  <span className="font-display font-bold text-blue-800">{item.time}</span>
                  <span className="text-navy-900">{item.label}</span>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          <ScrollReveal>
            <a
              href={efc2026.programmeImage}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-[0_20px_60px_rgba(13,35,71,0.18)] transition hover:-translate-y-1"
              title="Ouvrir le programme en grand"
            >
              <img
                src={efc2026.programmeImage}
                alt="Programme de l'Elite FinTech Competition 2026 sous forme de carte d'embarquement Libreville – Toronto : samedi 5 décembre 2026, de 10h30 à 15h00, Hôtel L'Orchidée."
                width="1296"
                height="1620"
                loading="lazy"
                className="h-auto w-full"
              />
            </a>
            <p className="mt-3 text-center text-xs text-navy-700/70">
              Cliquez sur l'image pour l'ouvrir en grand.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 4. Photos ── */}
      <section id="photos" className="bg-ivory-100/60 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>EN IMAGES</Eyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-[-.05em] text-navy-950 md:text-4xl">
                Les photos de la finale
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-navy-800/70">
              {efc2026.photos.length
                ? 'Quelques moments forts de la finale du 5 décembre 2026. Retrouvez toutes les photos sur LinkedIn et Facebook.'
                : 'Les photos seront publiées ici après la finale. Retrouvez-les toutes sur nos pages LinkedIn et Facebook.'}
            </p>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {efc2026.photos.length
              ? efc2026.photos.slice(0, 3).map((p) => (
                  <figure key={p.src} className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white">
                    <a href={p.src} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden" title="Ouvrir la photo en grand">
                      <img
                        src={p.src}
                        alt={p.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </a>
                    {p.caption && (
                      <figcaption className="px-4 py-3 text-sm font-semibold text-navy-900">{p.caption}</figcaption>
                    )}
                  </figure>
                ))
              : [0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="grid aspect-[4/3] place-items-center rounded-3xl border border-dashed border-navy-900/20 bg-white/70 text-center"
                  >
                    <div>
                      <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-blue-100 text-blue-800">
                        <Icon name="camera" className="h-5 w-5" ariaHidden={true} />
                      </span>
                      <p className="mt-3 text-xs font-semibold text-navy-800/70">Photo à venir · 5 décembre</p>
                    </div>
                  </div>
                ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={PHOTO_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" className="h-4 w-4" ariaHidden={true} /> Toutes les photos sur LinkedIn
            </Button>
            <Button href={PHOTO_LINKS.facebook} target="_blank" rel="noopener noreferrer" variant="outline">
              <Icon name="facebook" className="h-4 w-4" ariaHidden={true} /> Toutes les photos sur Facebook
            </Button>
          </div>
        </div>
      </section>

      {/* ── 5. Pour aller plus loin ── */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex flex-col gap-4 rounded-3xl bg-navy-800 p-7 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold">Découvrir la compétition</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Les étapes, les critères d'évaluation et l'objectif : représenter le Gabon au Canada Africa FinTech Summit 2027.
            </p>
          </div>
          <Button to="/concours" light>
            En savoir plus <Icon className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </>
  );
}

function StatusClosed({ phase }) {
  return (
    <div className="rounded-2xl border border-amber-300/30 bg-amber-400/10 p-5 md:p-6">
      <p className="text-sm font-semibold text-amber-100">
        {phase === 'replay'
          ? 'La finale a eu lieu le 5 décembre 2026. Merci à toutes et à tous !'
          : "Les demandes d'invitation sont closes. Merci pour votre intérêt !"}
      </p>
      <p className="mt-1 text-sm text-white/80">
        {phase === 'replay'
          ? 'Revivez la finale sur LinkedIn et YouTube.'
          : 'Suivez la finale en direct le samedi 5 décembre à partir de 10h30 (heure de Libreville).'}
      </p>
      <LiveStreamLinks light className="mt-4" />
    </div>
  );
}
