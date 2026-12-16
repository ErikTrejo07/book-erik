import { Injectable } from '@angular/core';

import { Channel } from '../interfaces/channel.type';

/** Filtros de la sección Proyectos: «Destacados» más los canales existentes. */
export type ProjectFilter = 'Destacados' | Channel;

/**
 * Estado de la vista de Proyectos que sobrevive a la navegación al detalle y de vuelta
 * (singleton de la app; no altera rutas ni URL).
 */
@Injectable({ providedIn: 'root' })
export class ProjectsViewStateService {
  selected: ProjectFilter = 'Destacados';

  /** Al volver desde un detalle, la página de inicio se desplaza a la sección Proyectos. */
  returnToProjects = false;
}
