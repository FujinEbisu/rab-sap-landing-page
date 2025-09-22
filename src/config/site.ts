export const site = {
  name: 'SARL R.A.B',
  title: 'Services à la Personne - SARL R.A.B',
  description: "Entreprise familiale offrant garde d'enfants, entretien de la maison et aide administrative. Confiance, relations humaines et qualité pour améliorer votre quotidien.",
  locale: 'fr_FR',
  author: 'Gover_Studio',
  contactEmail: 'contact@rab-sap.fr',
  twitter: '',
  linkedin: '',
  company: {
    name: 'SARL R.A.B',
    url: 'https://www.rab-sap.fr',
  },
  accentColor: '#2F6F5E',
  textColor: '#252525',
  background: '#F7F9FA'
} as const;

export type SiteConfig = typeof site;
