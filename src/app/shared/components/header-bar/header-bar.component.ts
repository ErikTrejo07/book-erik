import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { ProjectsViewStateService } from 'src/app/projects/services/projects-view-state.service';

/** Barra superior clara del detalle de proyecto (sustituye la barra oscura con «✕»). */
@Component({
  selector: 'shared-header-bar',
  templateUrl: './header-bar.component.html',
  styleUrls: ['./header-bar.component.css'],
})
export class HeaderBarComponent {

  constructor(
    private readonly router: Router,
    private readonly viewState: ProjectsViewStateService,
  ) {}

  /** Inicio: no debe saltar a Proyectos. */
  goHome(): void {
    this.viewState.returnToProjects = false;
  }

  /** Vuelve a la sección Proyectos conservando el filtro seleccionado. */
  backToProjects(): void {
    this.viewState.returnToProjects = true;
    this.router.navigate(['/projects/home']);
  }

}
