/** Especialidad curada para el portafolio, con la evidencia que la respalda. */
export interface Specialty {
  label: string;
  /** Respaldo: elemento registrado en skills.data.ts, experiencia o caso de estudio. */
  source: string;
}

export interface SpecialtyGroup {
  /** Numeración visible: "01" … "04". */
  number: string;
  title: string;
  items: Specialty[];
}
