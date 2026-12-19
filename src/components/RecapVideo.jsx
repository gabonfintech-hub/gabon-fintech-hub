import { useEffect, useRef, useState } from 'react';
import { Icon, cx } from './Icon';
import { Eyebrow } from './Eyebrow';

/**
 * Vidéo récap verticale dans un cadre de téléphone :
 * lecture automatique, en boucle et sans le son (comme une story),
 * bouton pour activer le son, lien YouTube facultatif.
 */
export function RecapVideo({ video, poster, youtubeUrl, credit, title, text }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  // Lecture seulement quand la vidéo est visible (économise batterie et data)
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduce) v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
      {/* Téléphone */}
      <div className="relative mx-auto w-[260px] sm:w-[290px]">
        <div
          className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgba(203,160,66,0.35),transparent_65%)] blur-2xl"
          aria-hidden="true"
        />
        <div className="group relative rotate-[-3deg] rounded-[2.6rem] bg-navy-950 p-2.5 shadow-[0_30px_80px_rgba(13,35,71,0.35)] ring-1 ring-white/10 transition duration-500 hover:rotate-0">
          <div className="absolute left-1/2 top-4 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2.1rem] bg-black">
            <video
              ref={ref}
              src={video}
              poster={poster}
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onClick={togglePlay}
              className="aspect-[9/16] w-full cursor-pointer object-cover"
              aria-label="Vidéo récapitulative de la finale de l'Elite FinTech Competition 2026"
            />
            <span className="absolute left-3 top-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              Récap · 5 déc. 2026
            </span>
            <button
              type="button"
              onClick={toggleSound}
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-navy-950 shadow-lg backdrop-blur transition hover:bg-white"
              aria-pressed={!muted}
            >
              <SoundIcon muted={muted} />
              {muted ? 'Activer le son' : 'Couper le son'}
            </button>
            {!playing && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 grid place-items-center bg-black/15"
                aria-label="Lire la vidéo"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-navy-950 shadow-xl">
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Texte */}
      <div className="text-center md:text-left">
        <Eyebrow>RÉCAP VIDÉO</Eyebrow>
        <h2 className="font-display text-3xl font-semibold tracking-[-.05em] text-navy-950 md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-navy-800/75 md:mx-0">{text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-navy-800 px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy-900"
          >
            <SoundIcon muted={muted} />
            {muted ? 'Regarder avec le son' : 'Couper le son'}
          </button>
          {youtubeUrl && (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#FF0000] px-5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#cc0000]"
            >
              <Icon name="youtube" className="h-4 w-4" ariaHidden={true} />
              Voir sur YouTube
            </a>
          )}
        </div>
        {credit && <p className={cx('mt-5 text-xs text-navy-700/60')}>Vidéo : {credit}</p>}
      </div>
    </div>
  );
}

function SoundIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
      {muted ? (
        <>
          <path d="m22 9-6 6" />
          <path d="m16 9 6 6" />
        </>
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      )}
    </svg>
  );
}
