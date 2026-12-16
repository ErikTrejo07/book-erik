import { Component, Input } from '@angular/core';

import { Project } from '../../interfaces/project.interface';

const normalize = (value: string): string => value.trim().toLowerCase();

@Component({
  selector: 'projects-card',
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.css'],
})
export class ProjectCardComponent {

  @Input()
  public project!: Project;

  /** Variante destacada: misma tarjeta, más jerarquía visual. */
  @Input()
  public featured = false;

  /** Muestra la etiqueta «Destacado» (se omite cuando la vista ya es «Destacados»). */
  @Input()
  public badge = false;

  /** El punto de contacto (`device`) solo se muestra si aporta algo distinto al canal. */
  get showDevice(): boolean {
    const { channel, device } = this.project;
    return !!device && (!channel || normalize(device) !== normalize(channel));
  }

}
