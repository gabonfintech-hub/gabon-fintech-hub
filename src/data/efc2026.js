/**
 * Elite FinTech Competition 2026 · 1re édition
 * Contenu de la page /evenements/elite-fintech-competition-2026.
 */
export const efc2026 = {
  title: 'Elite FinTech Competition 2026',
  edition: '1re édition',
  date: 'Samedi 5 décembre 2026',
  hours: '10h30 – 15h00',
  venue: 'Hôtel L’Orchidée, Owendo',
  finalists: '6 finalistes',
  prize: '1 billet pour Toronto',
  programmeImage: '/assets/efc-2026-programme.jpg',

  programme: [
    { time: '10h30 – 11h00', label: 'Accueil des candidats et des distingués invités' },
    { time: '11h00 – 11h50', label: 'Brunch et networking' },
    { time: '11h50 – 11h55', label: 'Présentation par le MC' },
    { time: '11h55 – 12h00', label: 'Allocution du Président de Gabon Fintech Hub' },
    { time: '12h00 – 12h05', label: 'Allocution du CEO de Africa Fintech Network' },
    { time: '12h05 – 12h20', label: 'Keynote d’ouverture' },
    { time: '12h20 – 12h25', label: 'Présentation du jury' },
    { time: '12h25 – 13h25', label: 'Pitchs des 6 projets finalistes', highlight: 'pitch' },
    { time: '13h25 – 13h45', label: 'Délibération du jury et échanges B2B' },
    { time: '13h45 – 14h00', label: 'Proclamation des résultats et remise des prix', highlight: 'prize' },
    { time: '14h00 – 15h00', label: 'Clôture et networking' },
  ],

  /**
   * Trois photos de la finale (déposer les fichiers dans public/assets/).
   * Tant que la liste est vide, la page affiche « Photos à venir ».
   * Exemple : { src: '/assets/efc-2026-photo-1.jpg', alt: 'Les six finalistes sur scène' }
   */
  photos: [],
};
