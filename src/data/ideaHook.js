/**
 * Accroche « Vous avez une idée fintech ? » (page d'accueil).
 *
 * NOMBRE DE PROJETS PAR SECTEUR : laisser `null` tant que le chiffre réel n'est pas connu.
 * Avec un nombre (0, 1, 2…), le secteur affiche « PayTech · 10 » et le message du radar
 * s'adapte (terrain vierge, peu exploré, en croissance, très concurrentiel).
 */
export const SECTOR_COUNTS = {
  PayTech: null,
  LendTech: null,
  WealthTech: null,
  InsurTech: null,
  'Cybersécurité': null,
};

/** Les 13 secteurs de l'écosystème, dans l'ordre de l'orbite de la page d'accueil. */
export const ORBIT = [
  'PayTech', 'InsurTech', 'RegTech', 'Cybersécurité', 'Néobanques', 'LendTech',
  'WealthTech', 'AgriTech', 'ID numérique', 'Data & Analytics', 'Blockchain', 'Crypto',
  'Asset Tokenization',
];

/** Question 1 : chaque réponse renvoie à un secteur de l'orbite (null = autre domaine). */
export const PROBLEMS = [
  { label: 'Payer et transférer', sub: 'Paiements, Mobile Money, transferts', sector: 'PayTech' },
  { label: 'Prêter et emprunter', sub: 'Crédit digital, scoring', sector: 'LendTech' },
  { label: 'Épargner et investir', sub: 'Épargne, placements', sector: 'WealthTech' },
  { label: 'Assurer', sub: 'Micro-assurance, assurance mobile', sector: 'InsurTech' },
  { label: 'Sécuriser et vérifier', sub: 'Fraude, identité, cybersécurité', sector: 'Cybersécurité' },
  { label: 'Autre chose', sub: 'Data, blockchain, agritech…', sector: null },
];

/** Question 2 et feuilles de route : les 2 premières étapes sont offertes, les suivantes réservées aux membres. */
export const STAGES = [
  {
    label: 'J’ai une idée', sub: 'Rien n’est encore construit', short: 'Idée',
    road: [
      ['Valider le problème', 'Parlez à 20 utilisateurs potentiels avant d’écrire une ligne de code.'],
      ['Choisir votre modèle économique', 'Commission, abonnement ou licence : qui paie, combien et pourquoi ?'],
      ['Identifier l’agrément nécessaire (COBAC, BEAC)'],
      ['Construire un prototype avec un partenaire de paiement'],
      ['Pitcher devant les investisseurs du Hub'],
    ],
  },
  {
    label: 'J’ai un prototype', sub: 'Une première version existe', short: 'Prototype',
    road: [
      ['Tester avec de vrais utilisateurs', 'Fixez trois indicateurs simples : inscriptions, usage, avis.'],
      ['Améliorer chaque semaine', 'Une nouvelle version guidée par ce que disent vos testeurs.'],
      ['Préparer le dossier réglementaire'],
      ['Trouver une banque ou un EMF partenaire'],
      ['Pitcher devant les investisseurs du Hub'],
    ],
  },
  {
    label: 'J’ai mes premiers clients', sub: 'Des utilisateurs paient ou testent', short: 'Premiers clients',
    road: [
      ['Rassembler vos preuves de traction', 'Chiffres d’usage, revenus, témoignages : tout ce qui rassure un investisseur.'],
      ['Sécuriser la conformité KYC et LBC-FT', 'Avant de grandir, mettez vos procédures à niveau.'],
      ['Recruter les profils clés'],
      ['Nouer des partenariats bancaires'],
      ['Lever des fonds'],
    ],
  },
];
