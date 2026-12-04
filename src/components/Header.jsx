import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Icon, cx } from './Icon';
import { Button } from './Button';
import { isInvitationPhase, isRegistrationClosed, liveCtaLabel, EFC_2026_PATH } from '../config/eventPhase';

export function Header() {
  const invite = isInvitationPhase();
  const closed = isRegistrationClosed();
  const ctaTo = closed ? `${EFC_2026_PATH}#direct` : invite ? '/invitation' : '/concours';
  const ctaLabel = closed ? liveCtaLabel() : invite ? 'Assister à la finale' : 'Participer au concours';
  const [open, setOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le menu mobile lors d'un changement de route
  useEffect(() => {
    setOpen(false);
    setEventsOpen(false);
  }, [location.pathname]);

  const links = [
    { label: 'À propos', to: '/a-propos' },
    { label: 'Adhésion', to: '/adhesion' },
    { label: 'Communautés', to: '/communautes' },
    {
      label: 'Événements',
      to: '/evenements',
      children: [
        { label: 'Tous les événements', to: '/evenements', hint: 'Agenda et rendez-vous FinTech' },
        { label: 'Elite FinTech Competition 2026', to: EFC_2026_PATH, hint: 'Programme, direct et photos' },
      ],
    },
    { label: 'Ressources', to: '/ressources' },
    { label: 'Contact', to: '/contact' },
  ];

  // La navbar est en mode sombre/transparent uniquement tout en haut de page (non scrollé) et menu fermé
  const isSolid = isScrolled || open;

  return (
    <header
      className={cx(
        'sticky top-0 z-40 -mb-[76px] transition-all duration-300 ease-in-out',
        isSolid
          ? 'border-b border-navy-900/10 bg-white/95 shadow-[0_4px_24px_rgba(13,35,71,0.08)] backdrop-blur-md'
          : 'border-b border-white/10 bg-navy-800/0'
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo avec variantes claire et foncée */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-90 shrink-0"
          aria-label="Gabon FinTech Hub, accueil"
          onClick={() => setOpen(false)}
        >
          <img
            src={isSolid ? '/assets/gfh-logo.png' : '/assets/gfh-logo-white.png'}
            alt="Gabon FinTech Hub"
            width="318"
            height="138"
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        {/* Navigation Desktop */}
        <nav
          className={cx(
            // Mobile menu drawer
            'absolute inset-x-0 top-[75px] flex-col border-b border-navy-900/10 bg-white px-5 pb-6 pt-2 shadow-2xl transition-all duration-300',
            // Desktop navigation
            'lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 xl:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
            open ? 'flex' : 'hidden'
          )}
          aria-label="Navigation principale"
        >
          {links.map(({ label, to, children }) => {
            const linkClass = ({ isActive }) =>
              cx(
                'border-b border-navy-900/5 py-3 text-sm font-medium transition-all duration-200 lg:border-0 lg:py-2 whitespace-nowrap',
                isActive
                  ? isSolid
                    ? 'font-semibold text-blue-700 underline underline-offset-8 decoration-2 decoration-blue-600'
                    : 'font-semibold text-blue-300 underline underline-offset-8 decoration-2 decoration-blue-300 lg:text-blue-300'
                  : isSolid
                    ? 'text-navy-800 hover:text-blue-600'
                    : 'text-navy-800 hover:text-blue-600 lg:text-white/85 lg:hover:text-white'
              );

            if (!children) {
              return (
                <NavLink key={to} to={to} onClick={() => setOpen(false)} className={linkClass}>
                  {label}
                </NavLink>
              );
            }

            return (
              <div
                key={to}
                className="group relative flex flex-col lg:flex-row lg:items-center"
                onMouseLeave={() => setEventsOpen(false)}
              >
                <div className="flex items-center justify-between lg:gap-1">
                  <NavLink to={to} end={false} onClick={() => setOpen(false)} className={linkClass}>
                    {label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label={`Sous-menu ${label}`}
                    aria-expanded={eventsOpen}
                    aria-haspopup="true"
                    onClick={() => setEventsOpen((v) => !v)}
                    className={cx(
                      'hidden h-7 w-7 place-items-center rounded-full transition lg:grid',
                      isSolid ? 'text-navy-800 hover:bg-navy-900/5' : 'text-white/85 hover:bg-white/10'
                    )}
                  >
                    <Icon
                      name="chevron-down"
                      className={cx('h-4 w-4 transition-transform duration-200 group-hover:rotate-180', eventsOpen && 'rotate-180')}
                      ariaHidden={true}
                    />
                  </button>
                </div>

                {/* Sous-menu : en ligne dans le menu mobile, déroulant sur grand écran */}
                <div
                  className={cx(
                    'flex flex-col pb-2 pl-3 lg:absolute lg:left-1/2 lg:top-full lg:z-50 lg:w-80 lg:-translate-x-1/2 lg:pb-0 lg:pl-0 lg:pt-3',
                    eventsOpen ? 'lg:flex' : 'lg:hidden lg:group-hover:flex lg:group-focus-within:flex'
                  )}
                >
                  <div className="flex flex-col lg:rounded-2xl lg:border lg:border-navy-900/10 lg:bg-white lg:p-2 lg:shadow-[0_18px_50px_rgba(13,35,71,0.18)]">
                    {children.map((c) => (
                      <NavLink
                        key={c.to}
                        to={c.to}
                        end
                        onClick={() => {
                          setOpen(false);
                          setEventsOpen(false);
                        }}
                        className={({ isActive }) =>
                          cx(
                            'flex flex-col rounded-xl px-3 py-2.5 text-sm transition',
                            isActive ? 'bg-blue-100 text-blue-800' : 'text-navy-800 hover:bg-ivory-100 hover:text-blue-700'
                          )
                        }
                      >
                        <span className="font-semibold">{c.label}</span>
                        <span className="text-xs text-navy-700/70">{c.hint}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Point d'entrée Concours dans le menu mobile */}
          <div className="mt-4 flex flex-col gap-3 border-t border-navy-900/10 pt-4 lg:hidden">
            <Link
              to={ctaTo}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-between rounded-2xl bg-blue-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-800/80 text-blue-200">
                  <Icon name="spark" className="h-4 w-4" ariaHidden={true} />
                </span>
                <span>{ctaLabel}</span>
              </div>
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                {closed ? 'LinkedIn · YouTube' : 'Sur invitation'}
              </span>
            </Link>

            <Button
              to="/adhesion"
              variant="outline"
              className="w-full justify-center text-xs"
              onClick={() => setOpen(false)}
            >
              Rejoindre le Hub
            </Button>
          </div>
        </nav>

        {/* Actions & Burger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bouton d'action CONCOURS : distinct, couleur d'accent bleue, lisible sur tous les fonds */}
          <Link
            to={ctaTo}
            onClick={() => setOpen(false)}
            className={cx(
              'inline-flex min-h-9 sm:min-h-10 items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-4 text-[11px] sm:text-xs md:text-sm font-bold shadow-sm transition-all duration-200 whitespace-nowrap select-none hover:-translate-y-0.5',
              isSolid
                ? 'bg-blue-700 text-white hover:bg-blue-800 hover:shadow-md ring-1 ring-blue-600/30'
                : 'bg-blue-300 text-navy-950 hover:bg-blue-200 hover:shadow-[0_0_15px_rgba(56,189,248,0.45)] ring-1 ring-blue-200/50'
            )}
            title={closed ? 'Finale du 5 décembre 2026 · En direct sur LinkedIn et YouTube' : invite ? 'Finale du 5 décembre 2026 · Demander une invitation' : 'Elite FinTech Competition · 1re édition · Sur invitation'}
          >
            <span>{ctaLabel}</span>
            <Icon name="spark" className="h-3.5 w-3.5 shrink-0" ariaHidden={true} />
          </Link>

          {/* Bouton secondaire d'adhésion sur grand écran */}
          <Button
            to="/adhesion"
            variant={isSolid ? 'outline' : 'ghost'}
            className={cx(
              'hidden xl:inline-flex min-h-10 px-3.5 text-xs font-semibold transition-all duration-200',
              !isSolid && '!text-white hover:!bg-white/10'
            )}
            onClick={() => setOpen(false)}
          >
            Adhésion
          </Button>

          {/* Bouton Menu Mobile */}
          <button
            className={cx(
              'grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-xl border transition-colors duration-300 lg:hidden shrink-0',
              isSolid
                ? 'border-navy-900/15 bg-white text-navy-900 hover:bg-ivory-50'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            )}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
