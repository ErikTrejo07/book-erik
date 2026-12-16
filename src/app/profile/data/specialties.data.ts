import { SpecialtyGroup } from '../interfaces/specialty.interface';

// Inventario aprobado (24) para «Acerca de mí». No sustituye al inventario original
// de 34 habilidades del CV (skills.data.ts), que se conserva sin cambios.
// «Entrevistas con usuarios» se excluye a propósito: en el Cotizador las realizó el perfil UX Research.
export const SPECIALTY_GROUPS: SpecialtyGroup[] = [
  {
    number: '01',
    title: 'Investigación y descubrimiento',
    items: [
      { label: 'User Research', source: 'Experiencia GFT 2025 («Research») · Curso de user research (Platzi 2023)' },
      { label: 'Card Sorting', source: 'Registrado: Cardsorting' },
      { label: 'Benchmarking', source: 'Caso de estudio Cotizador de Seguros de Auto (confirmado por Erik)' },
      { label: 'Análisis heurístico', source: 'Registrado: Análisis Heurístico' },
      { label: 'Análisis de datos', source: 'Registrado: Análisis de datos' },
      { label: 'Proto-personas', source: 'Registrado: Persona' },
    ],
  },
  {
    number: '02',
    title: 'Estrategia y definición de producto',
    items: [
      { label: 'Design Thinking', source: 'Registrado: Design Thinking' },
      { label: 'Problem Framing', source: 'Problemáticas documentadas en proyectos · Actinver («requerimientos complejos en flujos claros»)' },
      { label: 'Priorización de oportunidades', source: 'Caso de estudio Cotizador de Seguros de Auto (confirmado por Erik)' },
      { label: 'Arquitectura de información', source: 'Registrado: Cardsorting · Experiencia GFT 2025 («arquitectura»)' },
      { label: 'User Flows', source: 'Experiencia TCS/BBVA y Actinver · Proyectos de flujos de contratación y ventas' },
      { label: 'Journey Mapping', source: 'Registrado: Journey Map' },
    ],
  },
  {
    number: '03',
    title: 'Diseño y validación de experiencias',
    items: [
      { label: 'Interaction Design', source: 'Registrado: Interaction Design' },
      { label: 'Visual Design', source: 'Registrado: Visual Design' },
      { label: 'Wireframing', source: 'Registrado: Wireframing' },
      { label: 'Prototyping', source: 'Registrado: Prototyping' },
      { label: 'Usability Testing', source: 'Registrado: Usability Testing' },
      { label: 'Sistemas de diseño', source: 'Experiencia MAPFRE, Santander, Actinver (UI Kit) y GFT 2025' },
    ],
  },
  {
    number: '04',
    title: 'Tecnología y desarrollo',
    items: [
      { label: 'Figma', source: 'Registrado: Figma' },
      { label: 'HTML5 / CSS3', source: 'Registrado: HTML 5 · CSS 3' },
      { label: 'JavaScript', source: 'Registrado: JavaScript' },
      { label: 'Angular', source: 'Registrado: Angular' },
      { label: '.NET / ASPX', source: 'Registrado: .NET · ASPX' },
      { label: 'MySQL', source: 'Registrado: MySQL' },
    ],
  },
];
