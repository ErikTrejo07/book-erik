import { AfterViewInit, Component } from '@angular/core';

import { Channel } from '../../interfaces/channel.type';
import { Project } from '../../interfaces/project.interface';
import { ProjectFilter, ProjectsViewStateService } from '../../services/projects-view-state.service';
import { ProjectsService } from '../../services/projects.service';

/** Canales posibles; solo se muestran los que tienen proyectos propios («Otros» hoy no). */
const CHANNEL_FILTERS: Channel[] = ['Móvil', 'Web', 'Autoservicio', 'Otros'];
/** Proyectos multicanal: aparecen en cualquier filtro de canal (regla existente). */
const MULTICHANNEL = 'Multicanal';

@Component({
  selector: 'projects-section',
  templateUrl: './projects-section.component.html',
  styleUrls: ['./projects-section.component.css'],
})
export class ProjectsSectionComponent implements AfterViewInit {

  readonly filters: ProjectFilter[];

  /** Resultado visible (se recalcula solo al cambiar de filtro). */
  featured: Project[] = [];
  rest: Project[] = [];

  private readonly featuredAll: Project[];
  private readonly restAll: Project[];

  constructor(
    projectsService: ProjectsService,
    private readonly state: ProjectsViewStateService,
  ) {
    const projects = projectsService.projects;

    // Orden compartido con la navegación del detalle (ProjectsService)
    this.featuredAll = projectsService.featuredProjects;
    this.restAll = projectsService.otherProjects;

    this.filters = [
      ...(this.featuredAll.length ? ['Destacados' as const] : []),
      'Todos',
      ...CHANNEL_FILTERS.filter(channel => projects.some(project => project.channel === channel)),
    ];
    if (!this.filters.includes(this.state.selected)) {
      this.state.selected = this.filters[0];
    }

    this.applyFilter();
  }

  ngAfterViewInit(): void {
    if (this.state.returnToProjects) {
      this.state.returnToProjects = false;
      // Sin animación: el usuario vuelve directamente a la sección
      setTimeout(() => document.getElementById('seccion4')?.scrollIntoView());
    }
  }

  get selected(): ProjectFilter {
    return this.state.selected;
  }

  /** En canales y «Todos», los destacados se marcan con su etiqueta; en «Destacados» sería redundante. */
  get showBadge(): boolean {
    return this.selected !== 'Destacados';
  }

  get visibleCount(): number {
    return this.featured.length + this.rest.length;
  }

  setFilter(filter: ProjectFilter): void {
    this.state.selected = filter;
    this.applyFilter();
  }

  trackById(_: number, project: Project): number {
    return project.id;
  }

  private applyFilter(): void {
    const selected = this.selected;

    if (selected === 'Destacados') {
      this.featured = this.featuredAll;
      this.rest = [];
      return;
    }

    const matches = (project: Project): boolean =>
      selected === 'Todos' || project.channel === selected || project.channel === MULTICHANNEL;

    this.featured = this.featuredAll.filter(matches);
    this.rest = this.restAll.filter(matches);
  }

}
