import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { CaseBlock, CaseItem, CaseMedia, CasePhase, CaseStudy, EvidenceKind } from '../../interfaces/case-study.interface';
import { Project } from '../../interfaces/project.interface';
import { ProjectsViewStateService } from '../../services/projects-view-state.service';
import { ProjectsService } from '../../services/projects.service';

/** Elementos ya resueltos para la plantilla (sin referencias a campos del proyecto). */
type ResolvedItem =
  | { type: 'text'; title?: string; paragraphs: string[] }
  | { type: 'list'; title?: string; items: string[]; style: 'bullets' | 'groups' | 'steps' }
  | { type: 'media'; title?: string; layout: 'grid' | 'wide' | 'pair' | 'feature'; caption?: string; media: CaseMedia[] }
  | { type: 'evidence'; kind: EvidenceKind; label: string; title: string; paragraphs?: string[]; items?: string[]; note?: string }
  | { type: 'scores'; title: string; note: string; items: { label: string; value: number }[] };

interface BlockView {
  id: string;
  number: string;
  phaseLabel: string;
  title: string;
  items: ResolvedItem[];
  contribution?: CaseBlock['contribution'];
  methods?: string[];
  deliverables?: string[];
}

const PHASE_LABELS: Record<CasePhase, string> = {
  context: 'Contexto y definición del reto',
  research: 'Investigación y descubrimiento',
  strategy: 'Estrategia e ideación',
  design: 'Diseño, prototipado y validación',
  delivery: 'Solución, entrega y aprendizajes',
};
const PHASE_ORDER: CasePhase[] = ['context', 'research', 'strategy', 'design', 'delivery'];

const normalize = (value: string): string => value.trim().toLowerCase();

@Component({
  selector: 'app-project-page',
  templateUrl: './project-page.component.html',
  styleUrls: ['./project-page.component.css'],
})
export class ProjectPageComponent implements OnInit, OnDestroy {

  project?: Project;
  caseStudy?: CaseStudy;
  blocks: BlockView[] = [];
  previous?: Project;
  next?: Project;
  /** true cuando el id no corresponde a ningún proyecto. */
  notFound = false;

  @ViewChild('pageTitle') private pageTitle?: ElementRef<HTMLHeadingElement>;

  private readonly originalTitle = this.title.getTitle();
  private subscription?: Subscription;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly projectsService: ProjectsService,
    private readonly viewState: ProjectsViewStateService,
    private readonly title: Title,
    private readonly meta: Meta,
  ) {}

  /** El punto de contacto solo se muestra si difiere del canal. */
  get showDevice(): boolean {
    const p = this.project;
    return !!p?.device && (!p.channel || normalize(p.device) !== normalize(p.channel));
  }

  get showOutcomes(): boolean {
    const outcomes = this.caseStudy?.outcomes;
    return !!outcomes?.published && outcomes.items.length > 0;
  }

  ngOnInit(): void {
    // Suscripción (no snapshot): al navegar entre proyectos el componente se reutiliza
    this.subscription = this.route.paramMap.subscribe(params => this.load(Number(params.get('id'))));
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.title.setTitle(this.originalTitle);
    this.meta.removeTag('name="description"');
  }

  backToProjects(): void {
    this.viewState.returnToProjects = true;
    this.router.navigate(['/projects/home']);
  }

  scrollToBlock(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private load(id: number): void {
    this.project = this.projectsService.getProjectById(id);
    this.notFound = !this.project;
    // Cualquier regreso a Inicio desde un detalle (incluido «Atrás») vuelve a Proyectos
    this.viewState.returnToProjects = true;
    window.scrollTo(0, 0);

    if (!this.project) {
      this.caseStudy = undefined;
      this.blocks = [];
      this.previous = this.next = undefined;
      this.title.setTitle('Proyecto no encontrado | Erik Trejo');
      return;
    }

    this.caseStudy = this.projectsService.getCaseStudy(id);
    this.blocks = this.buildBlocks(this.project, this.caseStudy);
    ({ previous: this.previous, next: this.next } = this.projectsService.getAdjacent(id));

    this.title.setTitle(`${this.project.name} · ${this.project.customer} | Erik Trejo`);
    this.meta.updateTag({ name: 'description', content: this.project.shortDescription });

    // Al cambiar de proyecto, el foco va al título para lectores de pantalla
    setTimeout(() => this.pageTitle?.nativeElement.focus({ preventScroll: true }));
  }

  /** Bloques del caso de estudio, o plantilla sencilla generada desde los datos del proyecto. */
  private buildBlocks(project: Project, caseStudy?: CaseStudy): BlockView[] {
    const source: CaseBlock[] = caseStudy ? caseStudy.blocks : this.simpleTemplate(project);

    return [...source]
      .sort((a, b) => PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase))
      .map(block => ({ block, items: this.resolveItems(block.items, project) }))
      .filter(({ block, items }) => items.length || block.contribution?.mine?.length || block.contribution?.team?.length)
      .map(({ block, items }, index) => ({
        id: `bloque-${block.phase}`,
        number: String(index + 1).padStart(2, '0'),
        phaseLabel: PHASE_LABELS[block.phase],
        title: block.title ?? PHASE_LABELS[block.phase],
        items,
        contribution: block.contribution,
        methods: block.methods,
        deliverables: block.deliverables,
      }));
  }

  /** Proyectos sin caso de estudio: contexto (descripción, problemática, públicos) + solución. */
  private simpleTemplate(project: Project): CaseBlock[] {
    const solutionItems: CaseItem[] = [];
    project.solutions.forEach(solution => {
      if (solution.description) {
        solutionItems.push({ type: 'text', title: solution.title, paragraphs: [solution.description] });
      }
      if (solution.images.length) {
        solutionItems.push({
          type: 'media',
          title: solution.description ? undefined : solution.title,
          layout: 'grid',
          media: solution.images.map((src, i, all) => ({
            src,
            kind: 'screen',
            alt: `${project.name}, ${solution.title}: imagen ${i + 1} de ${all.length}`,
          })),
        });
      }
    });

    return [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      { phase: 'delivery', title: 'Solución', items: solutionItems },
    ];
  }

  /** Sustituye las referencias a campos del proyecto y descarta elementos vacíos. */
  private resolveItems(items: CaseItem[], project: Project): ResolvedItem[] {
    const resolved: ResolvedItem[] = [];
    for (const item of items) {
      switch (item.type) {
        case 'projectText': {
          const paragraphs = item.paragraphs
            ? item.paragraphs.map(i => project.description[i]).filter((p): p is string => !!p)
            : project.description;
          if (paragraphs.length) resolved.push({ type: 'text', paragraphs });
          break;
        }
        case 'projectList': {
          const values = project[item.field] ?? [];
          if (values.length) resolved.push({ type: 'list', title: item.title, items: values, style: item.style ?? 'bullets' });
          break;
        }
        case 'list':
          if (item.items.length) resolved.push({ ...item, style: item.style ?? 'bullets' });
          break;
        case 'text':
          if (item.paragraphs.length) resolved.push(item);
          break;
        case 'media':
          if (item.media.length) resolved.push(item);
          break;
        case 'evidence':
          if (item.paragraphs?.length || item.items?.length) resolved.push(item);
          break;
        case 'scores':
          if (item.items.length) resolved.push(item);
          break;
      }
    }
    return resolved;
  }

}
