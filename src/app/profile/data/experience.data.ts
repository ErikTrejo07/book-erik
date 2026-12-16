import { Experience } from '../interfaces/experience.interface';

// Orden de presentación: del empleo más reciente al más antiguo.
// La sección de experiencia recorre este arreglo tal cual, sin reordenarlo.
// Textos de responsabilidades: los ya publicados en el sitio; los nuevos
// (Peacock, MAPFRE, Actinver, Herramientas internas B2B) provienen de CV_Erik_Trejo_V21.
export const EXPERIENCE: Experience[] = [
  {
    id: 'peacock',
    company: 'Peacock',
    role: 'Diseñador y desarrollador frontend',
    headline: 'Diseñador y desarrollador frontend.',
    start: { year: 2026, month: 4 },
    location: 'CDMX',
    highlights: [
      {
        description: 'Participación en el diseño e implementación de soluciones web para la gestión de siniestros de seguros, incluyendo el desarrollo del módulo de facturación, arquitectura de datos e interfaces de usuario.',
      },
    ],
    technologies: ['ASP.NET Web Forms', 'ASPX', 'C#', '.NET', 'JavaScript', 'MySQL'],
  },
  {
    id: 'gft',
    company: 'GFT',
    role: 'Product Designer',
    headline: 'Product Designer para múltiples clientes.',
    start: { year: 2021, month: 2 },
    end: { year: 2026, month: 2 },
    location: 'CDMX',
    highlights: [
      {
        client: 'BBVA y LAB', year: '2021', role: 'Product Designer',
        description: 'Diseño de solución para Bonificación de Cuota Anual, cuentas N2 y N4; wireframes, maquetas y Usability Testing.',
      },
      {
        client: 'AMIS', year: '2022', role: 'Product Designer Lead',
        description: 'Lideré el diseño para el sitio web de la plataforma de control de robos y recuperación de vehículos única en México del sector seguros.',
      },
      {
        client: 'Santander', year: '2023', role: 'Sr. Interaction Designer',
        description: 'Diseño de interfaces web y móvil de productos financieros; Wireframes, Maquetas, Prototipado y Usability Testing. Aplicando el sistema de diseño.',
      },
      {
        client: 'MAPFRE', year: '2024', role: 'Product Designer Sr.',
        description: 'Diseño de interfaz web para productos de seguros; Wireframes, Maquetas, Prototipado y Usability Testing. Diseño y aplicación de sistema de diseño. Entendimiento técnico de plataformas front end.',
      },
      {
        client: 'Actinver', year: '2025', role: 'Product Designer Sr.',
        description: 'Lideré el diseño integral de una plataforma de transacciones bancarias, transformando requerimientos complejos en flujos claros, prototipos validados y un UI Kit escalable.',
      },
      {
        client: 'Herramientas internas B2B', year: '2025', role: 'Product Designer Sr.',
        description: 'Participé en el diseño end to end de herramientas internas B2B, incluyendo un cotizador de seguro para autos y chatbots en n8n, para automatizar procesos y optimizar la operación. Research, arquitectura, wireframes, prototipado y sistemas de diseño.',
      },
    ],
  },
  {
    id: 'tcs',
    company: 'Tata Consultancy Services',
    role: 'UX Designer',
    headline: 'UX Designer para múltiples clientes.',
    start: { year: 2016, month: 12 },
    end: { year: 2021, month: 1 },
    location: 'CDMX',
    highlights: [
      {
        client: 'E-global', year: '2017', role: 'UX Designer y Developer front',
        description: 'Único responsable del diseño del sistema web, branding y colaboración en el desarrollo del front.',
      },
      {
        client: 'BBVA', year: '2018', role: 'User Experience Designer',
        description: 'Rediseño de flujos, optimizando el proceso de retiro y consulta en cajeros automáticos.',
      },
      {
        client: 'BVC Colombia', year: '2019', role: 'User Experience Lead',
        description: 'Lideré el diseño del sitio web para la experiencia de una plataforma de crowdfunding en un equipo de diseñadores.',
      },
      {
        client: 'Scotiabank', year: '2020', role: 'User Experience Designer',
        description: 'Diseño de propuestas de solución, wireframes, maquetas, look&feel y Usability Testing.',
      },
    ],
  },
  {
    id: 'getronics',
    company: 'Getronics México',
    role: 'UX Designer',
    headline: 'Analista en diseño, usabilidad y experiencia del cliente para BBVA.',
    start: { year: 2012, month: 6 },
    end: { year: 2016, month: 11 },
    location: 'CDMX',
    highlights: [
      { description: 'Diseño de interfaces (Web, Responsive, App móvil y ATM´s).' },
      { description: 'Desarrollo de animaciones en Flash (Animate) programados en actionscript 3 (AS3) para ATMs.' },
      { description: 'Participación en proyectos con metodología ágil (Scrum y Kanban).' },
    ],
  },
];
