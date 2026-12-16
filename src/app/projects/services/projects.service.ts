import { Injectable } from '@angular/core';

import { Project } from '../interfaces/project.interface';
import { CaseStudy } from '../interfaces/case-study.interface';
import { PROJECTS } from '../data/projects.data';
import { FEATURED_PROJECT_IDS } from '../data/featured-projects';
import { CASE_STUDIES } from '../data/case-studies.data';

/** Año más reciente del proyecto ("2021 - 2022" → 2022). */
const endYear = (project: Project): number =>
  Math.max(0, ...(project.year.match(/\d{4}/g) ?? []).map(Number));

@Injectable({ providedIn: 'root' })
export class ProjectsService {

  public readonly projects: Project[] = PROJECTS;

  /** Destacados en el orden configurado; los ids inexistentes se ignoran. */
  public readonly featuredProjects: Project[] = FEATURED_PROJECT_IDS
    .map(id => PROJECTS.find(project => project.id === id))
    .filter((project): project is Project => !!project);

  /** Resto, sin destacados, del más reciente al más antiguo (filter crea copia: no muta los datos). */
  public readonly otherProjects: Project[] = PROJECTS
    .filter(project => !FEATURED_PROJECT_IDS.includes(project.id))
    .sort((a, b) => endYear(b) - endYear(a) || b.id - a.id);

  /** Orden de presentación compartido (filtro «Todos» y navegación entre detalles). */
  public readonly orderedProjects: Project[] = [...this.featuredProjects, ...this.otherProjects];

  getProjectById(id: number): Project | undefined {
    return this.projects.find(project => project.id === id);
  }

  getCaseStudy(projectId: number): CaseStudy | undefined {
    return CASE_STUDIES.find(caseStudy => caseStudy.projectId === projectId);
  }

  /** Proyectos anterior y siguiente según el orden de presentación. */
  getAdjacent(id: number): { previous?: Project; next?: Project } {
    const index = this.orderedProjects.findIndex(project => project.id === id);
    if (index < 0) {
      return {};
    }
    return {
      previous: this.orderedProjects[index - 1],
      next: this.orderedProjects[index + 1],
    };
  }

}
