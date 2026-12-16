export interface ProjectSolution {
  title: string;
  description?: string;
  images: string[];
}

/** Enlace externo de un proyecto (documento, sitio publicado, presentación…). */
export interface ProjectLink {
  label: string;
  url: string;
}

/** Imagen de la galería del proceso de diseño. */
export interface ProjectImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface Project {
  id: number;
  name: string;
  company: string;
  customer: string;
  year: string;
  channel?: string;

  shortDescription: string;
  description: string[];

  coverImage: string;
  device: string;
  tools: string[];

  problems: string[];
  targets: string[];

  solutions: ProjectSolution[];

  // Opcionales para el rediseño. Todavía no se muestran en la interfaz;
  // cuando se usen, cada bloque debe renderizarse solo si tiene datos.
  /** Enlace al prototipo navegable de Figma. */
  figmaPrototypeUrl?: string;
  /** Enlace al archivo de diseño de Figma. */
  figmaFileUrl?: string;
  /** Otros recursos externos. */
  links?: ProjectLink[];
  /** Imágenes del proceso de diseño (investigación, wireframes, etc.). */
  processGallery?: ProjectImage[];
}
