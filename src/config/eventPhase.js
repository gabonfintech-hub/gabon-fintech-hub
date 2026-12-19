/**
 * Calendrier de l'Elite FinTech Competition (heure de Libreville, UTC+1).
 * - Jusqu'au 12 novembre 2026 inclus : candidatures des fintechs ouvertes.
 * - À partir du 13 novembre 2026 : candidatures closes, demandes d'invitation ouvertes.
 * - Vendredi 4 décembre 2026 à 19h00 : demandes d'invitation closes, place au direct.
 * - Samedi 5 décembre 2026 à 15h00 : fin de la finale, place au replay.
 *
 * Aperçu avant l'heure : ajouter à n'importe quelle URL du site (mémorisé pour l'onglet)
 *   ?apercu=invitation  → demandes d'invitation ouvertes
 *   ?apercu=direct      → inscriptions closes, invitation à suivre le direct
 *   ?apercu=replay      → finale terminée, invitation à revoir la finale
 *   ?apercu=0           → affichage normal
 */
export const APPLICATIONS_DEADLINE_LABEL = '12 novembre 2026';
export const INVITATIONS_OPEN_LABEL = '13 novembre 2026';
export const INVITATIONS_OPEN_AT = new Date('2026-11-13T00:00:00+01:00');
export const INVITATIONS_CLOSE_AT = new Date('2026-12-04T19:00:00+01:00');
export const INVITATIONS_CLOSE_LABEL = 'vendredi 4 décembre 2026 à 19h00 (heure de Libreville)';
export const FINALE_END_AT = new Date('2026-12-05T15:00:00+01:00');
export const APPLICATION_URL = 'https://postuler.gabonfintech-hub.com';

/** Page de l'événement dans la rubrique Événements. */
export const EFC_2026_PATH = '/evenements/elite-fintech-competition-2026';

/** Où suivre la finale en direct. */
export const LIVE_LINKS = {
  linkedin: 'https://www.linkedin.com/company/gabon-fintech-hub',
  youtube: 'https://www.youtube.com/@financialinclusiontv7635',
};

/** Où retrouver toutes les photos (publication LinkedIn de la finale). */
export const PHOTO_LINKS = {
  linkedin: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7535493755596890112/?actorCompanyId=144008444',
  facebook: 'https://www.facebook.com/profile.php?id=61595892881091',
};

const PREVIEW_KEY = 'gfh_apercu_phase';
const PREVIEWS = ['invitation', 'direct', 'replay'];

function preview() {
  try {
    const param = new URLSearchParams(window.location.search).get('apercu');
    if (PREVIEWS.includes(param)) sessionStorage.setItem(PREVIEW_KEY, param);
    if (param === '0') sessionStorage.removeItem(PREVIEW_KEY);
    return sessionStorage.getItem(PREVIEW_KEY);
  } catch {
    return null;
  }
}

/**
 * Phase actuelle : 'applications' | 'invitation' | 'live' | 'replay'.
 * 'live' = inscriptions closes, finale à venir ou en cours.
 */
export function getEventPhase() {
  if (typeof window === 'undefined') return 'applications';
  const p = preview();
  if (p === 'invitation') return 'invitation';
  if (p === 'direct') return 'live';
  if (p === 'replay') return 'replay';
  const now = Date.now();
  if (now >= FINALE_END_AT.getTime()) return 'replay';
  if (now >= INVITATIONS_CLOSE_AT.getTime()) return 'live';
  if (now >= INVITATIONS_OPEN_AT.getTime()) return 'invitation';
  return 'applications';
}

/** true à partir du 13 novembre 2026 : les candidatures sont closes. */
export function isInvitationPhase() {
  return getEventPhase() !== 'applications';
}

/** true à partir du 4 décembre 2026 à 19h00 : les demandes d'invitation sont closes. */
export function isRegistrationClosed() {
  const phase = getEventPhase();
  return phase === 'live' || phase === 'replay';
}

/** Libellé d'appel à l'action une fois les inscriptions closes. */
export function liveCtaLabel() {
  return getEventPhase() === 'replay' ? 'Revoir la finale' : 'Suivre la finale en direct';
}
