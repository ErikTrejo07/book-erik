import { SkillGroup } from '../interfaces/skills.interface';

// Fuente: CV_Erik_Trejo_V21. Todavía no se muestran: la sección actual de
// habilidades (anillos con porcentaje) se conserva hasta el rediseño.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ux-methods',
    title: 'Métodos UX',
    items: [
      'Persona', 'Cardsorting', 'Análisis Heurístico', 'Storyboarding', 'Journey Map',
      'Usability Testing', 'Sketching', 'Wireframing', 'Prototyping', 'Vision Board',
      'Design Thinking', 'Análisis de datos',
    ],
  },
  {
    id: 'design-types',
    title: 'Tipos de diseño',
    items: [
      'Interaction Design', 'Visual Design', 'Data Visualization', 'Ilustración',
      'Video Edition', 'Image Edition', 'Conversational design',
    ],
  },
  {
    id: 'prototyping',
    title: 'Prototipado',
    items: ['HTML/CSS', 'Origami', 'Marvel', 'Invision', 'Figma'],
  },
  {
    id: 'development',
    title: 'Tecnologías de desarrollo',
    items: [
      'HTML 5', 'CSS 3', 'JavaScript', 'Bootstrap', 'Angular', 'Java', 'MySQL',
      '.NET', 'ASPX', 'Python',
    ],
  },
];
