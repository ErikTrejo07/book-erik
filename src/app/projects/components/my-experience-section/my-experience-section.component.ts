import { Component } from '@angular/core';

import { ExperienceHighlight } from '../../../profile/interfaces/experience.interface';
import { ProfileService } from '../../../profile/services/profile.service';
import { formatPeriod } from '../../../profile/utils/period';
import { ProjectsService } from '../../services/projects.service';

/**
 * Empresa en experience.data.ts (id) → nombre exacto de `company` en projects.data.ts.
 * Atribución estricta: solo se muestran herramientas de proyectos de esa empresa.
 * Peacock no tiene proyectos: usa las tecnologías documentadas en su experiencia.
 */
const PROJECT_COMPANY: Record<string, string> = {
  gft: 'GFT',
  tcs: 'TATA Consultancy Services',
  getronics: 'Getronics',
};

const yearOf = (highlight: ExperienceHighlight): number => parseInt(highlight.year ?? '0', 10);

@Component({
  selector: 'projects-my-experience-section',
  templateUrl: './my-experience-section.component.html',
  styleUrls: ['./my-experience-section.component.css']
})
export class MyExperienceSectionComponent {

  /** Vista de presentación: ordena y deriva sin mutar los datos originales. */
  readonly experience = this.profileService.experience.map(job => {
    const projectCompany = PROJECT_COMPANY[job.id];

    return {
      ...job,
      period: formatPeriod(job.start, job.end),
      isCurrent: !job.end,
      // La frase se omite cuando solo repite el puesto (Peacock, GFT, TCS)
      showHeadline: !job.headline.startsWith(job.role),
      // Clientes del más reciente al más antiguo (sort sobre una copia)
      clients: job.highlights.filter(h => h.client).slice().sort((a, b) => yearOf(b) - yearOf(a)),
      notes: job.highlights.filter(h => !h.client),
      toolsLabel: job.technologies ? 'Tecnologías' : 'Herramientas',
      tools: job.technologies ?? (projectCompany ? this.toolsFor(projectCompany) : []),
    };
  });

  constructor(
    private readonly profileService: ProfileService,
    private readonly projectsService: ProjectsService,
  ) {}

  /** Herramientas registradas en los proyectos de una empresa, de la más usada a la menos usada. */
  private toolsFor(company: string): string[] {
    const counts = new Map<string, number>();
    this.projectsService.projects
      .filter(project => project.company === company)
      .forEach(project => project.tools.forEach(tool => counts.set(tool, (counts.get(tool) ?? 0) + 1)));

    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([tool]) => tool);
  }

}
