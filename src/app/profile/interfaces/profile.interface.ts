export interface Language {
  name: string;
  level: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

/** Solo datos de contacto autorizados para mostrarse públicamente. */
export interface PublicContact {
  email: string;
  linkedin: ExternalLink;
}

export interface ProfileSummary {
  /** Frase destacada (se muestra en negrita). */
  lead: string;
  paragraphs: string[];
}

export interface Profile {
  name: string;
  fullName: string;
  title: string;
  /** Roles que se muestran juntos en el Hero (eyebrow). */
  roles: string[];
  /** Frase principal del Hero. */
  headline: string;
  /** Datos breves bajo las acciones del Hero. */
  keyFacts: string[];
  /** Párrafos de presentación (ya no se muestran en el Hero; reservados para Acerca de mí). */
  intro: string[];
  summary: ProfileSummary;
  location: string;
  languages: Language[];
  contact: PublicContact;
}
