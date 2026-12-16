/**
 * Plantilla de casos de estudio. Todo es opcional y modular: la página de detalle
 * solo muestra los bloques y elementos que tienen contenido.
 */

/** Los cinco bloques aprobados (orden fijo; la numeración visible es correlativa). */
export type CasePhase = 'context' | 'research' | 'strategy' | 'design' | 'delivery';

export interface CaseMedia {
  src: string;
  /** Texto alternativo descriptivo (obligatorio). */
  alt: string;
  /** Dimensiones reales: evitan saltos de diseño al cargar. */
  width?: number;
  height?: number;
  /** Diagramas y flujos se abren a tamaño real (con desplazamiento) en el visor. */
  kind: 'screen' | 'diagram' | 'flow' | 'photo';
  caption?: string;
  /** Descripción textual larga para diagramas y flujos. */
  description?: string;
}

/** Tipo de evidencia: se muestra siempre como etiqueta visible. */
export type EvidenceKind = 'real' | 'synthetic' | 'heuristic' | 'expected';

export type CaseItem =
  | { type: 'text'; title?: string; paragraphs: string[] }
  | { type: 'list'; title?: string; items: string[]; style?: 'bullets' | 'groups' | 'steps' }
  | { type: 'media'; title?: string; layout: 'grid' | 'wide' | 'pair' | 'feature'; caption?: string; media: CaseMedia[] }
  /** Actividad o resultado con su tipo de evidencia (usuarios reales, sintéticos, impacto esperado…). */
  | { type: 'evidence'; kind: EvidenceKind; label: string; title: string; paragraphs?: string[]; items?: string[]; note?: string }
  /** Valoraciones con su nota metodológica obligatoria (p. ej. evaluación heurística). */
  | { type: 'scores'; title: string; note: string; items: { label: string; value: number }[] }
  /** Reutiliza `project.description` sin duplicarlo; `paragraphs` = índices a mostrar (por defecto, todos). */
  | { type: 'projectText'; paragraphs?: number[] }
  /** Reutiliza `project.problems` o `project.targets` sin duplicarlos. */
  | { type: 'projectList'; field: 'problems' | 'targets'; title?: string; style?: 'bullets' | 'groups' };

export interface CaseBlock {
  phase: CasePhase;
  /** Título visible; puede usar el término del documento original («Empatizar y definir»…). */
  title?: string;
  items: CaseItem[];
  /** Separación de autoría dentro del bloque (opcional). */
  contribution?: { mine?: string[]; team?: string[] };
  methods?: string[];
  deliverables?: string[];
  /** Documentación interna de recursos pendientes. NO se muestra en la interfaz. */
  pendingAssets?: string[];
}

/** Metodología de referencia del equipo: nunca se presenta como trabajo personal. */
export interface CaseMethodology {
  /** Título visible (por defecto «Metodología de referencia del equipo»). */
  title?: string;
  source: string;
  note: string;
  phases: { name: string; duration?: string; note?: string }[];
}

export interface CaseStudy {
  projectId: number;
  /** Rol en el proyecto (respaldado por la experiencia registrada). */
  role?: string;
  /** Mi participación personal en el proyecto. */
  contribution?: string[];
  methodology?: CaseMethodology;
  /** Portada del encabezado del caso (carga prioritaria). */
  cover?: CaseMedia;
  /** Equipo y responsabilidades por rol; `mine` marca el rol propio. */
  team?: { role: string; responsibilities: string[]; mine?: boolean }[];
  blocks: CaseBlock[];
  /**
   * Logros: solo se muestran con `published: true`. Mientras no estén autorizados,
   * no se guardan cifras aquí (el código se publica junto con el sitio).
   */
  outcomes?: { published: boolean; items: string[] };
  /** `false` oculta la etiqueta «Caso de estudio» (entradas que solo aportan portada y contenido). */
  caseStudyLabel?: boolean;
}
