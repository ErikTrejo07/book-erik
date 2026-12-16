import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

import { ProfileService } from '../../../profile/services/profile.service';

interface NavSection {
  id: string;
  label: string;
}

/** Debe coincidir con el breakpoint de escritorio de navbar.component.css. */
const DESKTOP_MIN_WIDTH = 992;
/** Altura del navbar (64px) + margen: una sección es la activa cuando su borde superior pasa este punto. */
const ACTIVE_SECTION_OFFSET = 96;

@Component({
  selector: 'shared-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  readonly sections: NavSection[] = [
    { id: 'seccion1', label: 'Inicio' },
    { id: 'seccion2', label: 'Acerca de mí' },
    { id: 'seccion3', label: 'Experiencia' },
    { id: 'seccion4', label: 'Proyectos' },
  ];

  readonly contactHref = `mailto:${this.profileService.profile.contact.email}`;
  /** Enlace temporal: pendiente de una versión actualizada del CV sin teléfono. */
  readonly cvHref = 'assets/CV_Erik_Trejo_2024.pdf';

  currentSection = 'seccion1';
  isMenuOpen = false;

  @ViewChild('menuToggle', { static: true })
  private menuToggle!: ElementRef<HTMLButtonElement>;

  constructor(private readonly profileService: ProfileService) {}

  @HostListener('window:scroll')
  onScroll(): void {
    let current = this.sections[0].id;
    for (const section of this.sections) {
      const element = document.getElementById(section.id);
      if (element && element.getBoundingClientRect().top <= ACTIVE_SECTION_OFFSET) {
        current = section.id;
      }
    }
    this.currentSection = current;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
      this.menuToggle.nativeElement.focus();
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.isMenuOpen && window.innerWidth >= DESKTOP_MIN_WIDTH) {
      this.isMenuOpen = false;
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    this.isMenuOpen = false;
  }

}
