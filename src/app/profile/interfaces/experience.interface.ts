export interface YearMonth {
  year: number;
  /** 1 = enero … 12 = diciembre */
  month: number;
}

/** Una responsabilidad o proyecto dentro de un empleo. */
export interface ExperienceHighlight {
  /** Cliente o proyecto; si existe se muestra en negrita antes del texto. */
  client?: string;
  /** Año o periodo del proyecto (dato del CV, aún no se muestra). */
  year?: string;
  /** Puesto en ese cliente (dato del CV, aún no se muestra). */
  role?: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  /** Puesto según el CV. */
  role: string;
  /** Frase en negrita bajo el nombre de la empresa. */
  headline: string;
  start: YearMonth;
  /** Sin valor = empleo actual. */
  end?: YearMonth;
  location: string;
  highlights: ExperienceHighlight[];
  technologies?: string[];
}
