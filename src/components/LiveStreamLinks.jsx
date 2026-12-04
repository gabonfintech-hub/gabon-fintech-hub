import { Icon, cx } from './Icon';
import { LIVE_LINKS } from '../config/eventPhase';

/** Boutons « Suivre la finale » sur LinkedIn et YouTube. */
export function LiveStreamLinks({ light = false, className = '' }) {
  const base =
    'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-500';
  return (
    <div className={cx('flex flex-wrap items-center gap-3', className)}>
      <a
        href={LIVE_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(base, 'bg-[#0A66C2] text-white hover:bg-[#004182]')}
      >
        <Icon name="linkedin" className="h-4 w-4" ariaHidden={true} />
        En direct sur LinkedIn
      </a>
      <a
        href={LIVE_LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className={cx(
          base,
          light
            ? 'bg-white text-navy-950 hover:bg-ivory-100'
            : 'bg-[#FF0000] text-white hover:bg-[#cc0000]'
        )}
      >
        <Icon name="youtube" className={cx('h-4 w-4', light && 'text-[#FF0000]')} ariaHidden={true} />
        En direct sur YouTube
      </a>
    </div>
  );
}
