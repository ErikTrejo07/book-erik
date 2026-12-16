import { Component, ElementRef, Input, QueryList, ViewChild, ViewChildren } from '@angular/core';

import { CaseMedia } from '../../interfaces/case-study.interface';

/**
 * Galería de imágenes con visor ampliado accesible basado en <dialog> nativo:
 * aísla el contenido de fondo, se cierra con Escape, permite recorrer con flechas
 * y devuelve el foco a la miniatura que lo abrió. Sin dependencias.
 */
@Component({
  selector: 'projects-media-gallery',
  templateUrl: './media-gallery.component.html',
  styleUrls: ['./media-gallery.component.css'],
})
export class MediaGalleryComponent {

  @Input() media: CaseMedia[] = [];
  @Input() layout: 'grid' | 'wide' | 'pair' | 'feature' = 'grid';
  /** Nombre del conjunto, para el título accesible del visor. */
  @Input() label = 'Imágenes del proyecto';

  @ViewChild('viewer') private viewer!: ElementRef<HTMLDialogElement>;
  @ViewChildren('thumb') private thumbs!: QueryList<ElementRef<HTMLButtonElement>>;

  current = 0;

  get active(): CaseMedia | undefined {
    return this.media[this.current];
  }

  /** Diagramas y flujos se muestran a tamaño real (desplazables) para que sean legibles. */
  get actualSize(): boolean {
    return this.active?.kind === 'diagram' || this.active?.kind === 'flow';
  }

  open(index: number): void {
    this.current = index;
    const dialog = this.viewer.nativeElement;
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  close(): void {
    this.viewer.nativeElement.close();
  }

  /** Evento `close` del dialog (botón, Escape o clic en el fondo): devuelve el foco. */
  onClosed(): void {
    this.thumbs.get(this.current)?.nativeElement.focus();
  }

  step(delta: number): void {
    const total = this.media.length;
    this.current = (this.current + delta + total) % total;
  }

  onKeydown(event: KeyboardEvent): void {
    if (this.media.length < 2) {
      return;
    }
    if (event.key === 'ArrowRight') {
      this.step(1);
      event.preventDefault();
    } else if (event.key === 'ArrowLeft') {
      this.step(-1);
      event.preventDefault();
    }
  }

  /** Clic fuera del contenido (sobre el fondo del dialog) cierra el visor. */
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.viewer.nativeElement) {
      this.close();
    }
  }

}
