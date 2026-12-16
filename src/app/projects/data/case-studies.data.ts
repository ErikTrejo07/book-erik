import { CaseStudy } from '../interfaces/case-study.interface';

/**
 * Casos de estudio completos, enlazados por id con projects.data.ts.
 * Los proyectos sin caso de estudio usan la plantilla sencilla generada a partir de sus datos.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    // Cuenta Única N2 Exprés — TCS para Scotiabank (2020).
    // Fuentes: documento del caso (Erik), «Proceso de trabajo UX&D» de TCS y experience.data.ts.
    projectId: 14,
    role: 'User Experience Designer',
    cover: {
      src: './assets/img-n2-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Cuenta Única Ágil (Cuenta Digital) de Scotiabank en una laptop y un teléfono: en la laptop, el inicio del proceso con la solicitud del RFC; en el teléfono, la verificación del número de celular.',
    },
    contribution: [
      'Investigación y análisis',
      'Benchmarking',
      'Elaboración de userflows',
      'Iteraciones de diseño',
      'Diseño de propuestas de solución',
      'Wireframes, maquetas y definición de look & feel',
      'Usability Testing',
    ],
    methodology: {
      source: 'Proceso de trabajo UX&D · Tata Consultancy Services (2018–2019)',
      note: 'Se utilizó como referencia y se adaptó a las necesidades del proyecto; no se aplicaron de forma estricta todas sus etapas.',
      phases: [
        { name: 'Comprender', duration: '1 a 2 semanas' },
        { name: 'Idear', duration: '2 a 4 semanas' },
        { name: 'Testing', duration: '2 a 3 semanas' },
        { name: 'Maquetar', duration: '2 a 3 semanas', note: 'A cargo del equipo de maquetadores de TCS (HTML + CSS3), según el documento de proceso.' },
      ],
    },
    blocks: [
      {
        phase: 'context',
        title: 'Empatizar y definir',
        items: [
          // Solo el primer párrafo: el segundo contiene una cifra aún no autorizada.
          { type: 'projectText', paragraphs: [0] },
          { type: 'projectList', field: 'problems', title: '¿Por qué existe este proyecto?' },
          {
            type: 'text',
            title: '¿Para quién diseñamos?',
            paragraphs: [
              'Cualquier cliente de Scotiabank puede abrir una cuenta N2, siempre y cuando no la haya contratado antes.',
              'Identificamos los siguientes grupos de clientes:',
            ],
          },
          { type: 'projectList', field: 'targets', style: 'groups' },
        ],
      },
      {
        phase: 'research',
        title: 'Flujo actual y pain points',
        items: [
          {
            type: 'media',
            title: 'Flujo actual',
            layout: 'grid',
            caption: 'Flujo de contratación de Cuenta Digital antes del rediseño.',
            media: [
              { src: './assets/img-n2-s01-01.png', width: 2880, height: 3566, kind: 'screen', alt: 'Flujo actual: formulario extenso de datos personales para contratar la Cuenta Digital.' },
              { src: './assets/img-n2-s01-02.png', width: 2880, height: 2112, kind: 'screen', alt: 'Flujo actual: verificación del número de celular con código.' },
              { src: './assets/img-n2-s01-03.png', width: 2880, height: 2460, kind: 'screen', alt: 'Flujo actual: captura de información personal.' },
              { src: './assets/img-n2-s01-04.png', width: 2880, height: 2116, kind: 'screen', alt: 'Flujo actual: verificación del correo electrónico con código.' },
            ],
          },
          {
            type: 'list',
            title: 'Pain points',
            items: [
              'Hay muchos datos en cada pantalla, ya que es una mala práctica tener formularios muy grandes; en responsive se hace muy grande la pantalla.',
              'Se desperdicia 40% de pantalla con ilustraciones y márgenes.',
            ],
          },
        ],
        pendingAssets: ['Benchmarking (exportación ≥ 2400 px)'],
      },
      {
        phase: 'strategy',
        title: 'Idear',
        items: [
          {
            type: 'list',
            title: 'Userflow: procesos identificados en el flujo',
            style: 'steps',
            items: ['Identificación de cliente', 'Autenticación', 'Validación con RENAPO', 'Actualización de datos', 'Confirmación', 'Éxito'],
          },
          {
            type: 'media',
            layout: 'wide',
            media: [{
              src: './assets/img-n2-userflow-optimizado.png', width: 3916, height: 1484, kind: 'flow',
              alt: 'Diagrama del userflow de Cuenta Única N2 Exprés: pantallas del proceso conectadas de izquierda a derecha, con puntos de decisión, desde la identificación del cliente, la autenticación y la validación con RENAPO hasta la confirmación y el éxito.',
            }],
          },
        ],
      },
      {
        phase: 'design',
        title: 'Iteraciones y validación',
        items: [
          { type: 'list', title: 'Actividades', items: ['Iteraciones de diseño', 'Usability Testing'] },
        ],
        pendingAssets: ['Iteraciones: flujo 1 (≥ 3000 px)', 'Iteraciones: flujo 2 (≥ 3000 px)'],
      },
      {
        phase: 'delivery',
        title: 'Entrega',
        items: [
          {
            type: 'media',
            title: 'Solución final',
            layout: 'grid',
            caption: 'Flujo exprés para clientes existentes (versión de escritorio).',
            media: [
              { src: './assets/img-n2-s02-01.png', width: 1440, height: 1024, kind: 'screen', alt: 'Solución final: inicio del proceso con la solicitud del RFC.' },
              { src: './assets/img-n2-s02-02.png', width: 1440, height: 1024, kind: 'screen', alt: 'Solución final: ingreso del código enviado al celular.' },
              { src: './assets/img-n2-s02-03.png', width: 1440, height: 1080, kind: 'screen', alt: 'Solución final: revisión de datos y autorizaciones antes de terminar.' },
              { src: './assets/img-n2-s02-04.png', width: 1440, height: 1024, kind: 'screen', alt: 'Solución final: confirmación de la Cuenta Digital lista para usarse.' },
            ],
          },
        ],
        pendingAssets: ['Pantallas móviles finales (≥ 750 px de ancho)', 'Lámina de comportamiento responsive (≥ 2400 px)'],
      },
    ],
    // Pendiente de autorización (tiempo de apertura y reducción de clics): sin cifras hasta confirmar.
    outcomes: { published: false, items: [] },
  },
  {
    // Cotizador de Seguros de Auto — GFT (2025). PoC para MAPFRE → asset reutilizable.
    // Fuentes: «Cotizador de seguros_v1.pdf» (GFT, Design Studio) y confirmaciones de Erik (28-nov-2026).
    projectId: 17,
    role: 'Product Designer / Product Strategist',
    cover: {
      src: './assets/Cotizador-portada.png', width: 1280, height: 826, kind: 'photo',
      alt: 'Cotizador de seguros de auto con la marca neutral MO.insurance.gft en una laptop y un teléfono, mostrando la selección de planes.',
    },
    contribution: [
      'Apoyo en entrevistas con usuarios',
      'Benchmarking',
      'Evaluación heurística (10 heurísticas de Nielsen)',
      'Análisis y priorización de oportunidades',
      'Definición del problema y estrategia de producto',
      'Arquitectura de información',
      'Diseño de user flows',
      'Wireframes e iteraciones de diseño',
      'Decisiones estratégicas de UX',
      'Participación en la evaluación y evolución del producto',
    ],
    team: [
      {
        role: 'UX Research',
        responsibilities: [
          'Planeación y coordinación de la investigación',
          'Responsable principal de las entrevistas con usuarios',
          'Análisis de hallazgos y generación de insights',
        ],
      },
      {
        role: 'Product Designer / Product Strategist',
        mine: true,
        responsibilities: [
          'Apoyo en entrevistas; benchmarking y evaluación heurística',
          'Definición del problema y priorización de oportunidades',
          'Arquitectura de información, user flows, wireframes e iteraciones',
          'Equilibrio entre necesidades del usuario, objetivos del negocio y viabilidad técnica',
        ],
      },
      {
        role: 'UI Design',
        responsibilities: [
          'Diseño de la interfaz visual',
          'Lenguaje visual y branding neutral',
          'Consistencia visual y componentes de interfaz',
          'Evolución de la propuesta visual para su reutilización',
        ],
      },
    ],
    methodology: {
      title: 'Metodología del proyecto',
      source: 'Design Thinking',
      note: 'Se eligió porque permite equilibrar necesidades del usuario, objetivos de negocio y limitaciones tecnológicas (en este caso, el desarrollo sobre Appian).',
      phases: [
        { name: 'Empatizar', note: 'Análisis de la experiencia actual con datos cualitativos y cuantitativos.' },
        { name: 'Definir', note: 'Puntos de fricción y oportunidades a partir de evaluaciones heurísticas y benchmarking.' },
        { name: 'Idear', note: 'Exploración de flujos, estructura y componentes con un enfoque modular.' },
        { name: 'Prototipar', note: 'Wireframes y prototipos enfocados en claridad y reducción de pasos.' },
        { name: 'Evaluar', note: 'Iteración con base en hallazgos de usabilidad y viabilidad técnica.' },
      ],
    },
    blocks: [
      {
        phase: 'context',
        title: 'Del reto a la oportunidad',
        items: [
          { type: 'projectText' },
          {
            type: 'text',
            title: 'Objetivo',
            paragraphs: ['Diseñar y desarrollar un cotizador de seguros de auto modular, escalable y preconstruido, de fácil instalación, que optimice la experiencia del usuario, reduzca puntos de fricción en el flujo de cotización y venta, y pueda adaptarse a las necesidades específicas de cada aseguradora.'],
          },
          {
            type: 'text',
            title: 'Situación actual del cotizador',
            paragraphs: ['Las aseguradoras cuentan con procesos de cotización y venta de seguros de auto poco optimizados, con flujos largos, alta fricción y baja flexibilidad para adaptarse a distintos clientes o productos.'],
          },
          { type: 'projectList', field: 'problems', title: 'Retos principales' },
          {
            type: 'text',
            title: 'Problema a resolver',
            paragraphs: ['Cómo ofrecer una experiencia de cotización y venta de seguros de auto simple, eficiente y consistente, sin sacrificar la capacidad de adaptación a distintos clientes y modelos operativos, dentro del ecosistema tecnológico de Appian.'],
          },
          {
            type: 'list',
            title: 'Objetivos de negocio',
            items: [
              'Incrementar la eficiencia en la implementación de cotizadores mediante una solución preconstruida y de fácil instalación.',
              'Reducir tiempos y costos de desarrollo a través de un componente modular y reutilizable en distintos clientes.',
              'Estandarizar el proceso de cotización y venta sin perder flexibilidad para adaptarse a necesidades específicas.',
              'Facilitar la escalabilidad de la solución dentro del ecosistema tecnológico de Appian.',
            ],
          },
          {
            type: 'list',
            title: 'Objetivos de experiencia de usuario',
            items: [
              'Simplificar el flujo de cotización, reduciendo pasos innecesarios y puntos de fricción.',
              'Ofrecer una interfaz clara, limpia e intuitiva que genere confianza durante la cotización.',
              'Alinear el flujo con las expectativas y comportamientos reales de los usuarios.',
              'Mejorar la comprensión de la información y la toma de decisiones durante la cotización.',
              'Diseñar una experiencia consistente y adaptable a distintos clientes sin afectar la usabilidad.',
            ],
          },
        ],
        pendingAssets: ['Contexto y problemática (opcional)'],
      },
      {
        phase: 'research',
        title: 'Investigación y descubrimiento',
        items: [
          {
            type: 'evidence',
            kind: 'real',
            label: 'Investigación con usuarios reales',
            title: 'Investigación exploratoria',
            paragraphs: [
              'Entrevistas individuales no estructuradas con 8 participantes de entre 25 y 50 años, con distintos niveles de alfabetización digital y experiencias previas contratando seguros de auto.',
            ],
            note: 'Planeada y coordinada por UX Research, responsable principal de las entrevistas. Participé como apoyo.',
          },
          {
            type: 'text',
            title: 'Benchmarking',
            paragraphs: ['Realicé el benchmarking de soluciones de otras aseguradoras. Junto con la evaluación heurística, permitió identificar los principales puntos de fricción y oportunidades de mejora, considerando tanto la experiencia del usuario como las restricciones técnicas de Appian.'],
          },
          {
            type: 'media', layout: 'wide',
            caption: 'Benchmarking de soluciones de otras aseguradoras: fortalezas, debilidades y oportunidades.',
            media: [{
              src: './assets/Cotizador-benchmark.png', width: 1152, height: 1343, kind: 'diagram',
              alt: 'Lámina de benchmarking con capturas de cotizadores de dos aseguradoras y, para cada una, sus fortalezas, debilidades y oportunidades.',
            }],
          },
          {
            type: 'list',
            title: 'Proto-persona: Ana López',
            items: [
              'Proto-persona construida a partir de patrones obtenidos durante la investigación; no es una participante real.',
              '35 años, gerente de marketing en una empresa de tecnología, soltera; vive sola en la ciudad.',
              'Busca asegurar su patrimonio con un seguro automotriz completo que le brinde tranquilidad y seguridad ante cualquier imprevisto.',
              'Valora opciones de valor agregado: asistencia en carretera, reparaciones rápidas y fácil acceso a la atención al cliente.',
              'Pragmática y organizada: busca soluciones prácticas y eficientes que le permitan concentrarse en sus objetivos.',
            ],
          },
          {
            type: 'media', layout: 'wide',
            caption: 'Proto-persona ficticia, construida a partir de patrones de la investigación.',
            media: [{
              src: './assets/Cotizador-protopersona.png', width: 1671, height: 804, kind: 'diagram',
              alt: 'Ficha de la proto-persona ficticia Ana López: datos generales, antecedentes, metas, motivaciones, desafíos, habilidades tecnológicas y funcionalidades preferidas.',
            }],
          },
          {
            type: 'list',
            title: 'Aprendizajes clave',
            items: [
              'Los usuarios perciben el proceso de cotización de seguros de auto como complejo y poco transparente, lo que incrementa el abandono en etapas tempranas.',
              'La falta de claridad en la información y el exceso de pasos generan desconfianza y fricción durante la cotización.',
              'No existe un flujo estándar que funcione para todas las aseguradoras, pero sí patrones comunes que pueden resolverse mediante componentes modulares.',
              'Las restricciones técnicas de Appian no son una limitante si se consideran desde el inicio del proceso de diseño.',
              'La reutilización de componentes reduce el esfuerzo de diseño y desarrollo para nuevos clientes.',
            ],
          },
          {
            type: 'list',
            title: 'Implicaciones para el diseño y el negocio',
            items: [
              'Diseñar flujos simples, progresivos y centrados en la toma de decisiones del usuario.',
              'Priorizar interfaces limpias y consistentes que generen confianza desde el primer paso.',
              'Diseñar componentes configurables que permitan adaptaciones sin rediseños completos.',
              'Integrar desde el inicio la viabilidad técnica en Appian para acelerar la implementación.',
              'Aprovechar la tecnología para simplificar el flujo, reducir pasos innecesarios y minimizar errores en la captura de datos.',
            ],
          },
        ],
              },
      {
        phase: 'strategy',
        title: 'Definición y estrategia',
        items: [
          {
            type: 'list',
            title: 'Problemas prioritarios',
            items: [
              'Procesos de cotización largos y complejos que generan fricción y abandono.',
              'Interfaces poco claras que dificultan la comprensión de la información y afectan la confianza.',
              'Flujos rígidos y desarrollos a la medida que incrementan tiempos y costos de implementación para cada aseguradora.',
              'Falta de estandarización que impide reutilizar soluciones entre distintos clientes.',
              'Errores frecuentes en la captura de datos debido a procesos manuales y validaciones limitadas.',
            ],
          },
          {
            type: 'list',
            title: 'Oportunidades de impacto priorizadas',
            items: [
              'Simplificar el flujo de cotización mediante una experiencia más clara, guiada y centrada en el usuario.',
              'Diseñar un cotizador modular y configurable que pueda adaptarse a distintos clientes sin rediseños completos.',
              'Reducir errores y retrabajos mediante el uso inteligente de la tecnología y validaciones automatizadas.',
              'Acelerar la implementación gracias a una solución preconstruida sobre Appian.',
            ],
          },
          {
            type: 'text',
            title: 'Arquitectura y flujos',
            paragraphs: ['Se definieron los módulos principales, la arquitectura de información, los flujos de usuario y los elementos funcionales de la interfaz, con base en los hallazgos de la investigación previa.'],
          },
          {
            type: 'list',
            title: 'Flujo de cotización',
            style: 'steps',
            items: ['Buscador dinámico', 'Llenado de datos', 'Selección de seguro', 'Compra y confirmación'],
          },
          {
            type: 'media', layout: 'wide',
            caption: 'User flows de los cuatro pasos del cotizador.',
            media: [{
              src: './assets/Cotizador-userflows.png', width: 1152, height: 1144, kind: 'flow',
              alt: 'Diagramas de flujo del cotizador organizados en cuatro columnas: buscador dinámico, llenado de datos, selección de seguro y compra y confirmación.',
            }],
          },
          {
            type: 'list',
            title: 'Momentos críticos del usuario (análisis del flujo)',
            items: [
              'Captura de datos complementarios del titular y del vehículo: es el punto de mayor carga cognitiva, por lo que conviene reducir la captura manual y guiar el llenado.',
              'Proceso de pago: exige confianza, seguridad, claridad en los costos y validaciones; de él depende concretar la venta.',
              'Gestión de errores y recuperación: requiere mensajes claros y la posibilidad de corregir la información sin abandonar el flujo.',
            ],
          },
        ],
              },
      {
        phase: 'design',
        title: 'De la prueba de concepto al asset reutilizable',
        items: [
          {
            type: 'text',
            title: 'Evolución del producto',
            paragraphs: [
              'La primera solución se diseñó como prueba de concepto para MAPFRE, con su marca en los wireframes y en la primera iteración de la interfaz.',
              'Después evolucionó hacia un asset modular, configurable y reutilizable, con una identidad neutral (MO.insurance.gft) que permite adaptarlo a distintas aseguradoras durante demos y presentaciones comerciales.',
            ],
          },
          {
            type: 'media', layout: 'wide',
            caption: 'De la prueba de concepto con marca MAPFRE (izquierda) a la versión neutral y reutilizable (derecha).',
            media: [{
              src: './assets/Cotizador-evolucion.png', width: 701, height: 341, kind: 'screen',
              alt: 'Comparativa de la evolución del cotizador: a la izquierda, la selección de coberturas de la prueba de concepto con la marca MAPFRE; a la derecha, la selección de planes de la versión neutral con resumen del seguro.',
            }],
          },
          {
            type: 'media', layout: 'wide',
            caption: 'Wireframes del flujo de cotización.',
            media: [{
              src: './assets/Cotizador-wireframes.png', width: 1152, height: 1252, kind: 'diagram',
              alt: 'Wireframes del cotizador: página de inicio con buscador por placa o modelo y pantallas del flujo de cotización, planes y pago.',
            }],
          },
          {
            type: 'list',
            title: 'Decisiones estratégicas de UX/UI',
            items: [
              'Crear una marca específica para demos del sector asegurador, más neutra y profesional, para adaptar la solución a distintas aseguradoras.',
              'Usar una paleta limpia, fondos claros y una interfaz más ligera para mejorar la legibilidad y la percepción de confianza.',
              'Ajustar la estructura del flujo y de las pantallas para simplificar la experiencia y reducir la carga cognitiva.',
              'Integrar OCR y validación de identidad para automatizar la captura de información, reducir errores manuales y aumentar la certeza de autenticación.',
            ],
          },
          {
            type: 'text',
            title: 'Evaluación heurística',
            paragraphs: ['Evaluación de las 10 heurísticas de Nielsen sobre el cotizador diseñado, realizada por mí con base en mi criterio profesional. Los porcentajes expresan mi valoración del nivel de cumplimiento de cada heurística; no son métricas obtenidas de pruebas con usuarios.'],
          },
          {
            type: 'media', layout: 'wide',
            media: [{
              src: './assets/Cotizador-heuristicas-2.png', width: 1106, height: 562, kind: 'diagram',
              alt: 'Resumen de la evaluación heurística: barras con mi valoración del cumplimiento de cada una de las 10 heurísticas de Nielsen.',
              description: '1. Visibilidad del estado del sistema: 100 %. 2. Coincidencia entre el sistema y el mundo real: 100 %. 3. Control y libertad del usuario: 60 %. 4. Consistencia y estándares: 40 %. 5. Prevención de errores: 20 %. 6. Reconocimiento en lugar de recuerdo: 100 %. 7. Flexibilidad y eficiencia de uso: 80 %. 8. Diseño estético y minimalista: 80 %. 9. Ayuda a los usuarios a reconocer, diagnosticar y recuperarse de errores: 40 %. 10. Ayuda y documentación: 80 %.',
            }],
          },
          {
            type: 'media', layout: 'grid',
            media: [{
              src: './assets/Cotizador-heuristicas-1.png', width: 1152, height: 695, kind: 'diagram',
              caption: 'Matriz detallada: nivel de 1 a 5 y justificación de cada heurística. Ampliar para leer.',
              alt: 'Matriz de la evaluación heurística con las 10 heurísticas, su nivel de cumplimiento en una escala de 1 a 5 y la justificación de cada valoración.',
            }],
          },
          {
            type: 'list',
            title: 'Hallazgos de la evaluación heurística',
            items: [
              'Claridad del estado del sistema.',
              'Lenguaje y limpieza visual.',
              'Control y libertad del usuario.',
              'Prevención y recuperación de errores.',
              'Sobrecarga de información.',
              'Problemas de accesibilidad y contraste.',
              'Claridad de precios y coberturas.',
            ],
          },
          {
            type: 'evidence',
            kind: 'real',
            label: 'Evaluación con usuarios reales',
            title: 'Evaluación del prototipo',
            paragraphs: [
              'Se presentó un prototipo de alta fidelidad a un grupo de personas distinto del de las entrevistas y se les solicitaron tareas del flujo de cotización.',
              'Se recopilaron observaciones, comentarios y comportamientos para identificar problemas de accesibilidad, información y diseño.',
            ],
            note: 'Evaluación cualitativa: no se reportan porcentajes.',
          },
          {
            type: 'evidence',
            kind: 'synthetic',
            label: 'Evaluación con usuarios sintéticos (IA)',
            title: 'Segunda evaluación',
            paragraphs: ['Evaluación posterior con usuarios sintéticos impulsados por IA para analizar el flujo completo.'],
            items: [
              'Comprensión de formularios.',
              'Escaneo de documentos.',
              'Selección de planes.',
              'Percepción de confianza.',
            ],
            note: 'No sustituye pruebas con personas: el propio análisis recomienda realizar pruebas adicionales con usuarios finales reales.',
          },
          {
            type: 'list',
            title: 'Aprendizajes de las evaluaciones',
            items: [
              'Flujos más simples y progresivos facilitan la comprensión del proceso.',
              'Interfaces limpias y estructuradas generan mayor confianza durante la cotización.',
              'La modularidad permite realizar ajustes sin afectar la experiencia completa ni incrementar la complejidad técnica.',
              'La automatización de validaciones mejora la percepción de eficiencia del sistema.',
              'Considerar las limitaciones técnicas desde el inicio acelera la implementación y reduce retrabajos.',
            ],
          },
        ],
        pendingAssets: ['Iteraciones de diseño (marca MAPFRE, autorizadas)', 'Prototipos'],
      },
      {
        phase: 'delivery',
        title: 'Solución, impacto y aprendizajes',
        items: [
          {
            type: 'media', layout: 'feature', title: 'Solución final',
            caption: 'Interfaz final con la identidad neutral MO.insurance.gft, en escritorio y móvil.',
            media: [
              { src: './assets/Contizador-interfaz-final1.png', width: 1052, height: 883, kind: 'screen',
                caption: 'Pantalla de bienvenida.',
                alt: 'Pantalla de bienvenida en un monitor: «Asegura tu auto en 5 minutos», con la opción de escanear la tarjeta de circulación para cotizar.' },
              { src: './assets/Contizador-interfaz-final2.png', width: 1029, height: 931, kind: 'screen',
                caption: 'Experiencia móvil y captura de datos.',
                alt: 'Dos teléfonos con el cotizador: escaneo de documentos con la cámara y formulario de información personal con verificación de identidad.' },
              { src: './assets/Contizador-interfaz-final3.png', width: 1152, height: 785, kind: 'screen',
                caption: 'Selección y comparación de planes.',
                alt: 'Tableta con la pantalla «Elige tu plan seguro»: comparación de los planes Básico, Estándar y Premium con sus coberturas y el resumen del seguro.' },
            ],
          },
          {
            type: 'evidence',
            kind: 'expected',
            label: 'Impacto esperado · no medido',
            title: 'Impacto esperado para el negocio',
            items: [
              'Reducción en tiempos y costos de implementación gracias a una solución preconstruida y reutilizable.',
              'Mayor eficiencia operativa mediante la automatización de procesos y validaciones.',
              'Capacidad de escalar la solución a distintos clientes sin rediseños ni desarrollos complejos.',
              'Potencial incremento en las tasas de conversión al reducir la fricción en el flujo de cotización.',
            ],
            note: 'No se cuenta con métricas reales de conversión, costos ni abandono.',
          },
          {
            type: 'evidence',
            kind: 'expected',
            label: 'Beneficios potenciales',
            title: 'Beneficios potenciales para el usuario',
            items: [
              'Proceso de cotización más simple, claro y rápido.',
              'Menor esfuerzo cognitivo y reducción de errores en la captura de información.',
              'Mayor confianza gracias a una interfaz limpia y estructurada.',
              'Experiencia consistente y guiada, alineada a las expectativas del usuario.',
            ],
          },
          {
            type: 'list',
            title: '¿Qué se mejoraría?',
            items: [
              'Incluir pruebas con usuarios finales en etapas más tempranas para validar supuestos antes de definir el flujo final.',
              'Profundizar en métricas de conversión y abandono para medir el impacto de las mejoras con mayor precisión.',
              'Explorar mayor personalización del flujo según perfiles de usuario y tipo de aseguradora.',
              'Continuar optimizando la automatización para cubrir más escenarios y reducir pasos manuales.',
            ],
          },
          {
            type: 'list',
            title: 'Roadmap de evolución',
            items: [
              'Corto plazo: iteraciones de usabilidad basadas en pruebas con usuarios reales y optimización visual y de copy.',
              'Mediano plazo: personalización por tipo de cliente o producto e integración con sistemas internos y externos (pricing, validación, CRM).',
              'Largo plazo: evolución hacia una plataforma multiproducto y escalamiento como estándar reutilizable dentro del portafolio de la consultoría.',
            ],
          },
        ],
      },
    ],
    // Evaluación con usuarios sintéticos: el porcentaje de éxito (~88 %) queda pendiente de la cifra exacta y su fuente.
    outcomes: { published: false, items: [] },
  },
  {
    // Sistema OCRA — GFT para AMIS (2022). Reingeniería del sistema de control de robos y recuperación de vehículos.
    // Fuentes: projects.data.ts (id 15), láminas del proyecto y confirmaciones de Erik (28-nov-2026).
    projectId: 15,
    role: 'Product Designer',
    cover: {
      src: './assets/img-ocra-portada.png', width: 1536, height: 1024, kind: 'photo',
      alt: 'Sistema OCRA de AMIS en una laptop y un teléfono: el dashboard con vehículos robados y recuperados en la laptop y el inicio de sesión en el teléfono.',
    },
    contribution: [
      'Liderazgo del diseño de toda la aplicación',
      'Arquitectura de información',
      'Definición de userflows',
      'Diseño y documentación del sistema de diseño basado en Atomic Design',
      'Diseño de interfaces web y adaptación responsiva',
      'Sesiones de trabajo con usuarios de AMIS y OCRA',
    ],
    blocks: [
      {
        phase: 'context',
        title: 'Contexto y definición del reto',
        items: [
          // Solo el primer párrafo: los demás contienen afirmaciones que no se publican.
          { type: 'projectText', paragraphs: [0] },
          {
            type: 'text',
            paragraphs: [
              'OCRA es el sistema con el que se registra y da seguimiento a los robos y la recuperación de vehículos. El proyecto consistió en su reingeniería: una nueva aplicación web, adaptable a distintos dispositivos, que sustituyera al sistema anterior.',
            ],
          },
          { type: 'projectList', field: 'problems', title: '¿Por qué existe este proyecto?' },
          {
            type: 'text',
            title: '¿Para quién diseñamos?',
            paragraphs: ['La plataforma debía dar servicio a perfiles con necesidades distintas dentro del mismo sistema:'],
          },
          { type: 'projectList', field: 'targets', style: 'groups' },
          {
            type: 'text',
            title: 'Oportunidad: la licitación',
            paragraphs: [
              'Para participar en el proyecto, GFT concursó en una licitación junto con otras 10 consultoras. Presentamos una prueba de concepto con un prototipo que mostraba funcionalidades que complementaban los requerimientos solicitados por el cliente, y ganamos la licitación.',
            ],
          },
        ],
      },
      {
        phase: 'research',
        title: 'Investigación y descubrimiento',
        items: [
          {
            type: 'text',
            title: 'Sesiones de trabajo con usuarios',
            paragraphs: [
              'Se realizaron sesiones de trabajo con usuarios de AMIS y OCRA para comprender sus necesidades, identificar problemáticas en los procesos existentes y definir los requerimientos de la nueva plataforma. Estas sesiones también permitieron revisar y validar propuestas de diseño, incorporando la retroalimentación de los usuarios durante la evolución de la solución.',
              'Más que una etapa aislada, las sesiones acompañaron el proyecto de forma transversal: sirvieron para investigar, para definir los requerimientos y para revisar las propuestas de diseño.',
            ],
          },
          {
            type: 'list',
            title: 'Objetivos de las sesiones',
            style: 'steps',
            items: [
              'Identificar problemas y necesidades de los usuarios.',
              'Definir requerimientos funcionales y operativos.',
              'Revisar y validar propuestas de diseño con la retroalimentación de los participantes.',
            ],
          },
        ],
      },
      {
        phase: 'strategy',
        title: 'Arquitectura e ideación',
        items: [
          {
            type: 'text',
            title: 'Arquitectura de información',
            paragraphs: [
              'Diseñé la arquitectura de información para organizar el contenido y las funcionalidades del sistema. El diagrama parte del inicio de sesión y del Home, y agrupa las funcionalidades en secciones: Lotes, Consultas (Robo o A/C, Localización, Recuperación e Histórico), Administración, Reportes, Búsqueda individual y Notificaciones, además de accesos para dar de alta reportes de robo o A/C, localización y recuperación.',
              'Para cada sección se definieron sus pantallas y acciones (alta, consulta, modificación, cancelación, descarga o impresión) y su profundidad en la navegación, de uno a cuatro niveles.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Arquitectura de la información: vista general. Ampliar para recorrer el detalle.',
            media: [{
              src: './assets/img-ocra-arquitectura.png', width: 1024, height: 417, kind: 'diagram',
              alt: 'Diagrama de arquitectura de la información de OCRA: del inicio de sesión al Home y de ahí a las secciones Lotes, Consultas, Administración, Reportes, Búsqueda individual y Notificaciones, con sus pantallas y acciones en hasta cuatro niveles de profundidad.',
            }],
          },
          {
            type: 'text',
            title: 'Organización funcional',
            paragraphs: ['En las pantallas finales, la navegación principal de la solución se organiza en cinco módulos:'],
          },
          {
            type: 'list',
            style: 'groups',
            items: ['Dashboard', 'Robos A/C', 'Localización', 'Recuperación', 'Reportes'],
          },
          {
            type: 'text',
            title: 'Userflows',
            paragraphs: [
              'Definí los userflows de los procesos principales para representar los recorridos de los usuarios, sus puntos de decisión y las pantallas involucradas en cada paso.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Userflow: vista general de los recorridos.',
            media: [{
              src: './assets/img-ocra-userflow.png', width: 1024, height: 475, kind: 'flow',
              alt: 'Vista general del userflow de OCRA: recorridos divididos en tres secciones, con pantallas, puntos de decisión y conexiones entre pasos.',
            }],
          },
        ],
      },
      {
        phase: 'design',
        title: 'Diseño de producto',
        items: [
          {
            type: 'text',
            title: 'Sistema de diseño basado en Atomic Design',
            paragraphs: [
              'Diseñé y documenté un sistema de diseño basado en los principios de Atomic Design: de los fundamentos visuales a los componentes reutilizables y, con ellos, a las pantallas completas.',
              'Su propósito fue mantener la coherencia del diseño en toda la aplicación y estandarizar las interfaces: las mismas reglas y componentes sirven tanto para la versión web como para su adaptación responsiva.',
            ],
          },
          {
            type: 'list',
            title: 'Fundamentos y componentes',
            items: [
              'Paleta de colores: color de marca, colores de apoyo y escala de grises.',
              'Tipografías: estilos regular y bold con tamaños e interlineados definidos.',
              'Espaciados: escala de 0.5x a 6x.',
              'Elevaciones: small, medium, large y extra large.',
              'Iconografía.',
              'Componentes reutilizables: botones en estado principal, secundario y deshabilitado; campos de texto con sus estados, incluido el de error; chips y casillas de verificación.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Sistema de diseño: fundamentos, componentes y su aplicación en web y móvil.',
            media: [{
              src: './assets/img-ocra-design-system.png', width: 1024, height: 496, kind: 'diagram',
              alt: 'Lámina del sistema de diseño de OCRA: colores, tipografías, espaciados, elevaciones e iconos; componentes como botones, campos de texto, chips y casillas; y su aplicación en una pantalla web y una móvil.',
            }],
          },
          {
            type: 'text',
            title: 'Interfaces web responsivas',
            paragraphs: [
              'OCRA es una sola aplicación web adaptable a distintos dispositivos, no dos aplicaciones independientes. Diseñé las interfaces web y su adaptación responsiva con el mismo sistema de diseño, para conservar las funciones principales en pantallas pequeñas.',
            ],
          },
          {
            type: 'media',
            layout: 'grid',
            caption: 'Adaptación responsiva: inicio de sesión, dashboard y alta de localización.',
            media: [
              { src: './assets/img-ocra-mobile-01.png', width: 504, height: 886, kind: 'screen', alt: 'Versión responsiva: inicio de sesión con usuario de OCRA y contraseña.' },
              { src: './assets/img-ocra-mobile-02.png', width: 540, height: 922, kind: 'screen', alt: 'Versión responsiva: dashboard con buscador, lista de vehículos recuperados y gráfica de robados y recuperados.' },
              { src: './assets/img-ocra-mobile-04.png', width: 504, height: 886, kind: 'screen', alt: 'Versión responsiva: alta de localización, paso de datos del vehículo.' },
              { src: './assets/img-ocra-mobile-03.png', width: 504, height: 886, kind: 'screen', alt: 'Versión responsiva: alta de localización, paso de datos adicionales con la revisión de componentes del vehículo.' },
            ],
          },
        ],
      },
      {
        phase: 'delivery',
        title: 'Implementación y resultados',
        items: [
          {
            type: 'text',
            title: 'Solución implementada',
            paragraphs: [
              'La solución se implementó y se utilizó. Mi responsabilidad principal fue el diseño: la arquitectura, los flujos, el sistema de diseño y las interfaces que sirvieron de base para la implementación.',
              'Las interfaces web reúnen los módulos principales: el dashboard con el resumen de vehículos robados y recuperados, accesos directos para crear reportes y el registro de altas y modificaciones; el alta de robo o abuso de confianza en pasos, y la consulta de reportes con filtros.',
            ],
          },
          {
            type: 'media',
            layout: 'feature',
            caption: 'Interfaces web finales.',
            media: [
              { src: './assets/img-ocra-web-01.png', width: 5120, height: 4864, kind: 'screen', alt: 'Dashboard de OCRA: vehículos robados y recuperados, gráfica por semana, botones para crear reportes y tabla de altas y modificaciones.' },
              { src: './assets/img-ocra-web-02.png', width: 2560, height: 2424, kind: 'screen', alt: 'Alta de robo o abuso de confianza, paso de datos del vehículo, con el resumen de la póliza a la izquierda.' },
              { src: './assets/img-ocra-web-03.png', width: 1920, height: 1818, kind: 'screen', alt: 'Alta de robo o abuso de confianza, paso de ubicación del suceso con búsqueda de dirección en el mapa.' },
              { src: './assets/img-ocra-web-04.png', width: 1280, height: 1212, kind: 'screen', alt: 'Consulta de robos o abusos de confianza con filtros por carpeta de investigación, placa, estatus, país, estado y fecha.' },
            ],
          },
        ],
      },
    ],
    outcomes: {
      published: true,
      items: [
        'Ganamos la licitación concursando con 10 consultoras importantes.',
        'Alta de reportes de robo más fácil y sencilla.',
        'Lideré el diseño de toda la aplicación.',
        'Mejora del rendimiento y de la respuesta de la aplicación.',
        'Mejora y automatización de procesos mediante la conexión con otros sistemas.',
      ],
    },
  },
  {
    // Ventas digitales — GFT para Santander (2023). Caso centrado en el incremento de línea de crédito.
    // Fuentes: projects.data.ts (id 16), capturas del flujo y confirmaciones de Erik (28-nov-2026).
    // El correo de la captura 3 y de la portada se sustituyó por un dato ficticio (usuario@ejemplo.com).
    projectId: 16,
    role: 'Product Designer',
    cover: {
      src: './assets/img-santander-portada-01.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Cuatro teléfonos con el flujo de incremento de línea de crédito de Santander: la oferta, el monto y sus beneficios, la confirmación y la solicitud enviada.',
    },
    contribution: [
      'Investigación',
      'Identificación de necesidades y definición de requerimientos',
      'Diseño y definición del flujo de la experiencia',
      'Diseño de interfaces',
      'Validación de la propuesta con usuarios',
    ],
    blocks: [
      {
        phase: 'context',
        title: 'Contexto y oportunidad',
        items: [
          // Solo el primer párrafo: los demás describen un alcance y resultados que no se publican en este caso.
          { type: 'projectText', paragraphs: [0] },
          {
            type: 'text',
            paragraphs: [
              'En GFT participé en un conjunto de iniciativas digitales de contratación y servicios financieros para Santander: contratación de tarjetas de crédito, contratación de seguros e incremento de línea de crédito.',
              'Este caso se centra en el incremento de línea de crédito, la experiencia de la que se conserva evidencia visual. La oportunidad era que el cliente pudiera solicitar el incremento desde su teléfono, desde que recibe la oferta hasta que confirma la solicitud.',
            ],
          },
        ],
      },
      {
        phase: 'research',
        title: 'Investigación y definición',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Participé en la investigación, en la identificación de las necesidades y en la definición de los requerimientos de la experiencia.',
              'Esas definiciones fueron la base para construir el flujo: qué información necesitaba el cliente para decidir, qué datos debía confirmar antes de enviar la solicitud y cómo cerrar el proceso.',
            ],
          },
        ],
      },
      {
        phase: 'design',
        title: 'Diseño de la experiencia',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Diseñé y definí el flujo y sus interfaces. Para el canal móvil se hizo un facelift del diseño con los nuevos componentes del sistema de diseño, y se reacomodaron el contenido y la jerarquía de la información para optimizar el flujo.',
            ],
          },
          {
            type: 'list',
            title: 'Recorrido en cuatro etapas',
            style: 'steps',
            items: [
              'Oferta de incremento: se presenta como oferta destacada, con una acción directa para iniciar la solicitud.',
              'Monto y beneficios: el monto del incremento ocupa el lugar principal, acompañado de sus beneficios y de la línea de crédito actual, antes de decidir.',
              'Confirmación y condiciones: un resumen con la tarjeta, la línea actual y el incremento asignado, el correo en el que se recibirá la información (editable) y la aceptación de los términos y condiciones antes de continuar.',
              'Solicitud enviada: un mensaje de confirmación con el resumen de la operación, su fecha, hora y referencia, y el aviso de que el comprobante llegará por correo electrónico.',
            ],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-santander01-s01-01.jpg', width: 367, height: 755, kind: 'screen', caption: '1 · Oferta de incremento',
                alt: 'Pantalla «Ofertas para ti» con la oferta destacada «Incrementa tu línea de crédito» y el botón «La quiero», seguida de otras ofertas en carrusel.' },
              { src: './assets/img-santander01-s01-02.jpg', width: 367, height: 755, kind: 'screen', caption: '2 · Monto y beneficios',
                alt: 'Pantalla del incremento de línea de crédito con el monto de 40,000 pesos, dos beneficios, la línea de crédito actual y el botón «Me interesa».' },
              { src: './assets/img-santander01-s01-03.jpg', width: 367, height: 755, kind: 'screen', caption: '3 · Confirmación y condiciones',
                alt: 'Pantalla de confirmación con la tarjeta y la línea de crédito con incremento, el desglose del incremento asignado, el correo de contacto editable, la aceptación de términos y condiciones y el botón «Continuar».' },
              { src: './assets/img-santander01-s01-04.jpg', width: 367, height: 755, kind: 'screen', caption: '4 · Solicitud enviada',
                alt: 'Pantalla «¡Tu solicitud ha sido enviada!» con la línea de crédito con incremento, el desglose de la operación, fecha, hora, referencia y el aviso del comprobante por correo electrónico.' },
            ],
          },
        ],
      },
      {
        phase: 'delivery',
        title: 'Validación y resultado',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Participé en la validación de la propuesta con usuarios.',
              'El resultado es una experiencia móvil que acompaña al cliente desde la oferta de incremento hasta la confirmación de la solicitud, en cuatro etapas: conocer la oferta, revisar el monto y sus beneficios, confirmar los datos y las condiciones, y recibir la confirmación del envío.',
            ],
          },
        ],
      },
    ],
  },
  {
    // Módulo OTP Transversal — TCS para Scotiabank (2020).
    // Fuentes: projects.data.ts (id 13), láminas del proyecto y confirmaciones de Erik (02-dic-2026).
    // Datos de las pantallas de Scotiabank: ficticios (confirmado por Erik).
    projectId: 13,
    role: 'Product Designer',
    cover: {
      src: './assets/img-otp-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Módulo OTP Transversal de Scotiabank en una laptop y dos teléfonos: selección del medio para validar la identidad e ingreso del código enviado.',
    },
    contribution: [
      'Lideré la definición funcional y el diseño de la solución',
      'Análisis de las experiencias existentes y sus inconsistencias',
      'Definición de las reglas funcionales de verificación y autenticación',
      'Diseño de flujos, wireframes y prototipos',
      'Implementación del diseño final en los distintos productos y canales, asegurando que se respetaran las reglas funcionales y de diseño',
    ],
    blocks: [
      {
        phase: 'context',
        title: 'Contexto y reto',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Scotiabank utilizaba códigos OTP para verificar datos de contacto y autenticar la identidad de sus clientes. Sin embargo, la experiencia variaba entre productos y canales digitales.',
              'El reto consistió en definir y diseñar una solución transversal que permitiera homologar la experiencia, establecer reglas funcionales comunes y facilitar su implementación en diferentes productos y canales.',
            ],
          },
        ],
      },
      {
        phase: 'research',
        title: 'Análisis y descubrimiento',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Analicé las experiencias OTP existentes en los productos de Scotiabank. El primer paso fue distinguir los dos usos del código, porque cada uno responde a una necesidad distinta:',
            ],
          },
          {
            type: 'list',
            items: [
              'Verificación: comprobar que un medio de contacto pertenece a la persona que lo proporciona.',
              'Autenticación: validar la identidad de un cliente existente mediante un medio de contacto registrado.',
            ],
          },
          {
            type: 'text',
            paragraphs: [
              'Al comparar los productos (N2, TDC, Cross Sales, Canales Digitales y CoDi), cada uno tenía sus propias reglas de formato, vigencia, reintentos, reenvíos y acciones ante el error.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Verificación y autenticación, reglas por producto y pain points.',
            media: [{
              src: './assets/img-otp-painpoints.png', width: 2640, height: 3071, kind: 'diagram',
              alt: 'Lámina de análisis: definiciones de verificación y autenticación OTP, tabla comparativa de reglas por producto (tipo, datos, formato, longitud, vigencia, reintentos, reenvíos y acciones) y pain points.',
            }],
          },
          {
            type: 'list',
            title: 'Problemas identificados',
            items: [
              'Cada producto tenía elementos diferentes.',
              'No existían reglas de negocio estándar.',
              'Las pantallas contenían demasiado texto.',
              'Los elementos no podían reutilizarse.',
              'Las soluciones no cumplían adecuadamente las reglas de UX.',
            ],
          },
          {
            type: 'media',
            layout: 'grid',
            title: 'Experiencias anteriores',
            media: [
              { src: './assets/img-otp-s01-01.jpg', width: 418, height: 880, kind: 'screen', alt: 'Experiencia anterior: registro en ScotiaMóvil con el código recibido por SMS, paso 3 de 5.' },
              { src: './assets/img-otp-s01-02.jpg', width: 505, height: 898, kind: 'screen', alt: 'Experiencia anterior de e-Llave: notificación del SMS con el código de activación y campo de 10 dígitos, con instrucciones extensas.' },
              { src: './assets/img-otp-s01-03.jpg', width: 505, height: 898, kind: 'screen', alt: 'Experiencia anterior de e-Llave: ilustración, texto largo con el celular y el correo enmascarados y campo del código de activación.' },
              { src: './assets/img-otp-s01-04.jpg', width: 438, height: 928, kind: 'screen', alt: 'Experiencia anterior en la solicitud de tarjeta de crédito: verificación del número de celular con un diseño y encabezado propios.' },
            ],
          },
          {
            type: 'text',
            title: 'Benchmark',
            paragraphs: [
              'Revisé cómo resuelven la verificación por código servicios como Liverpool, Beat, Uber, DHL, Mercado Libre, Afore Citibanamex y TikTok, además de referencias conceptuales. De ahí salieron los puntos relevantes para la solución:',
            ],
          },
          {
            type: 'list',
            items: [
              'Contenido simple y concreto, con elementos simples.',
              'Tiempo de reenvío visible.',
              'Un input para cada dígito del código.',
              'Código enmascarado; número telefónico enmascarado cuando es autenticación.',
              'En verificación, mostrar el dato completo.',
              'Predicción del código leyéndolo del mensaje de texto, y el código en la primera línea de la notificación.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            media: [{
              src: './assets/img-otp-benchmark-anonimizado.png', width: 2048, height: 1231, kind: 'diagram',
              alt: 'Benchmark de experiencias OTP en siete aplicaciones, con referencias productivas y conceptuales.',
            }],
          },
        ],
      },
      {
        phase: 'strategy',
        title: 'Definición funcional',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Definí las reglas funcionales comunes para que todos los productos y canales se comportaran igual:',
            ],
          },
          {
            type: 'list',
            items: [
              'Código OTP de seis dígitos.',
              'Reenvío del código cada 120 segundos.',
              'Reinicio de los intentos de envío y de error después de una autenticación correcta.',
              'Enmascaramiento del celular (10 posiciones, 6 asteriscos) y del correo electrónico (primera letra y 4 asteriscos).',
              'Omisión de la pantalla de selección de canal cuando solo existe una opción.',
              'En TDC no se pregunta el canal: el envío siempre es por SMS.',
              'Para e-Llave, el código puede tener diez posiciones y utilizar un input continuo.',
              'En verificación, el número celular aparece precargado y es editable.',
            ],
          },
          {
            type: 'text',
            title: 'Flujos de verificación y autenticación',
            paragraphs: [
              'En verificación, si la persona no es cliente, el código se envía por SMS y correo a los datos proporcionados; si es cliente y quiere actualizar sus datos, el código se envía al dato modificado y, al confirmarse, se actualiza y continúa el flujo del producto.',
              'En autenticación, se identifica al cliente, este elige el canal (SMS o correo) y se envía un código de seis dígitos. Si lo recibe dentro de los 2 minutos y es correcto, se valida su identidad y continúa al flujo del producto.',
            ],
          },
          {
            type: 'list',
            title: 'Reenvío, cambio de canal y bloqueo',
            items: [
              'Primer reenvío por canal: se envía un nuevo código.',
              'Segundo reenvío: se ofrece cambiar al canal secundario.',
              'Tercer reenvío: se bloquea el canal.',
              'Al tercer intento con un código incorrecto, se bloquea la cuenta o ScotiaWeb.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Flujos de verificación de datos y de autenticación. Ampliar para recorrer el detalle.',
            media: [{
              src: './assets/img-otp-flujo.png', width: 6169, height: 3360, kind: 'flow',
              alt: 'Diagrama de flujo: verificación de datos según si la persona es cliente, y autenticación con elección de canal, envío del código, reenvíos por canal, cambio de canal y bloqueos.',
            }],
          },
        ],
      },
      {
        phase: 'design',
        title: 'Diseño de la solución',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Diseñé un patrón reutilizable para todos los productos y canales: la misma estructura de pantalla, con los mismos elementos y comportamientos, adaptada a móvil y escritorio.',
            ],
          },
          {
            type: 'list',
            title: 'Estructura de la pantalla',
            items: [
              'Mensaje con la instrucción y el dato enmascarado.',
              'Imagen de apoyo.',
              'Input para el código, un campo por dígito.',
              'Contador y reenvío del código.',
              'Cambio de canal, para recibir el código por otro medio.',
              'Llamada a la acción.',
            ],
          },
          {
            type: 'text',
            paragraphs: [
              'El stepper de cada producto quedó fuera del módulo OTP, para que el patrón pudiera insertarse en cualquier flujo.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Wireframes del patrón en escritorio y móvil.',
            media: [{
              src: './assets/img-otp-wireframes.png', width: 4340, height: 2637, kind: 'diagram',
              alt: 'Wireframes del módulo OTP en escritorio y móvil con sus elementos señalados: stepper, título, mensaje con dato enmascarado, imagen, input, reenvío y contador, cambio de canal y CTA; y la lista de características.',
            }],
          },
          {
            type: 'text',
            title: 'Verificación y autenticación',
            paragraphs: [
              'En verificación se pide el dato (celular o correo), se envía el código y, si el código vence, se puede reenviar o editar el dato. En autenticación, el cliente elige uno de sus medios registrados, que se muestran enmascarados, con un aviso para acudir a sucursal si sus datos no son correctos.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            media: [
              { src: './assets/img-otp-mobile-verificacion.png', width: 4340, height: 3360, kind: 'diagram',
                caption: 'Verificación: solicitud del dato, primer envío y código vencido, por celular y por correo.',
                alt: 'Lámina de verificación móvil por celular y por correo: pantalla para ingresar el dato, primer envío del código y código vencido con opciones para reenviar o editar el dato.' },
              { src: './assets/img-otp-mobile-autenticacion.png', width: 4340, height: 2032, kind: 'diagram',
                caption: 'Autenticación: selección del medio y primer envío del código, con anotaciones.',
                alt: 'Lámina de autenticación móvil: selección del medio para validar la identidad con datos enmascarados y pantalla del primer envío del código, con anotaciones sobre mensaje, input y tiempo de vencimiento.' },
            ],
          },
        ],
      },
      {
        phase: 'delivery',
        title: 'Implementación y resultados',
        items: [
          {
            type: 'text',
            paragraphs: [
              'Implementé el diseño final en los distintos productos y canales y fui responsable de asegurar que cada implementación respetara las reglas funcionales y los criterios de diseño establecidos.',
              'La solución se implementó y se utilizó. El diseño final documenta todos los estados de autenticación y verificación: envío por SMS o correo, código correcto, código vencido, primer y segundo código incorrecto, bloqueo por seguridad y cambio de número celular.',
            ],
          },
          {
            type: 'media',
            layout: 'wide',
            caption: 'Pantallas finales de autenticación y verificación con sus reglas. Ampliar para recorrer el detalle.',
            media: [{
              src: './assets/img-otp-reglas.png', width: 5502, height: 6206, kind: 'diagram',
              alt: 'Lámina de pantallas finales: autenticación por SMS y por correo y verificación por SMS, con los estados de código correcto, vencido, incorrecto y bloqueo, el cambio de número celular y las características generales, de autenticación y de verificación.',
            }],
          },
          {
            type: 'media',
            layout: 'feature',
            caption: 'Diseño final en escritorio y móvil.',
            media: [
              { src: './assets/img-otp-desktop.png', width: 1440, height: 1024, kind: 'screen', alt: 'Escritorio: ingreso del código enviado al celular enmascarado, con seis campos y el contador para reenviar.' },
              { src: './assets/img-otp-s02-01.jpg', width: 778, height: 1322, kind: 'screen', alt: 'Móvil: selección del medio para validar la identidad, por SMS o por correo electrónico, con los datos enmascarados.' },
              { src: './assets/img-otp-s02-02.jpg', width: 778, height: 1322, kind: 'screen', alt: 'Móvil: ingreso del código enviado por SMS, con el contador para reenviar.' },
              { src: './assets/img-otp-s02-03.jpg', width: 745, height: 1288, kind: 'screen', alt: 'Móvil: código vencido, con las opciones para reenviar el código o editar el teléfono.' },
            ],
          },
        ],
      },
    ],
  },
  {
    // A2CENSO: entrada mínima para mostrar la portada. Los bloques reproducen exactamente
    // la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 12,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-a2censo-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de A2CENSO, plataforma de financiación colaborativa de BVC Colombia: tres pantallas móviles del sitio con el inicio, una oferta de inversión y la sección de recursos.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto hicimos múltiples iteraciones después de cada test, hasta llegar a la solución final. Fue un proyecto 100% remoto. Colaboramos con el cliente que estaba en Colombia, con desarrolladores ubicados en la india y el equipo de diseño en México.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-a2censo-s01-01.png', kind: 'screen', alt: 'A2CENSO, Solución final: imagen 1 de 4' },
              { src: './assets/img-a2censo-s01-02.png', kind: 'screen', alt: 'A2CENSO, Solución final: imagen 2 de 4' },
              { src: './assets/img-a2censo-s01-03.png', kind: 'screen', alt: 'A2CENSO, Solución final: imagen 3 de 4' },
              { src: './assets/img-a2censo-s01-04.png', kind: 'screen', alt: 'A2CENSO, Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // App Bhappy: entrada mínima para mostrar la portada. Los bloques reproducen exactamente
    // la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 11,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-bhappy-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Portada de B-happy, experiencia móvil de bienestar, participación y reconocimiento: tres pantallas de la app con eventos, el animómetro y las recompensas.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto hicimos múltiples iteraciones después de cada test, hasta llegar a la solución final. Retomamos una propuesta de diseño que ya se había trabajado y se rediseñó para tener una mejor experiencia.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-bhappy-s01-01.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 1 de 8' },
              { src: './assets/img-bhappy-s01-02.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 2 de 8' },
              { src: './assets/img-bhappy-s01-03.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 3 de 8' },
              { src: './assets/img-bhappy-s01-04.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 4 de 8' },
              { src: './assets/img-bhappy-s01-05.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 5 de 8' },
              { src: './assets/img-bhappy-s01-06.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 6 de 8' },
              { src: './assets/img-bhappy-s01-07.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 7 de 8' },
              { src: './assets/img-bhappy-s01-08.png', kind: 'screen', alt: 'App Bhappy, Solución final: imagen 8 de 8' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Transporte Corporativo: entrada mínima para la portada y el rol. Los bloques reproducen
    // la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 10,
    caseStudyLabel: false,
    role: 'UX/UI Designer',
    contribution: ['Diseño de experiencia e interfaz móvil.'],
    cover: {
      src: './assets/img-app-transporte-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Portada de Transporte Corporativo, app móvil para la gestión y reserva de traslados corporativos: tres pantallas con la configuración de viajes, el inicio y el detalle de ruta.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto hicimos múltiples iteraciones después de cada test, hasta llegar a la solución final. Retomamos una propuesta de diseño que ya se había trabajado y se rediseñó para tener una mejor experiencia.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-app-transporte-s01-01.png', width: 516, height: 1010, kind: 'screen', alt: 'Selección de sede BBVA Bancomer: Torre BBVA Bancomer, Paseo de la Reforma 510, con el botón Continuar.' },
              { src: './assets/img-app-transporte-s01-02.png', width: 516, height: 1010, kind: 'screen', alt: 'Inicio de Transporte Corporativo: datos del viajero, próximo viaje con ruta y parada, y rutas frecuentes con horario y lugares disponibles para reservar.' },
              { src: './assets/img-app-transporte-s01-03.png', width: 516, height: 1010, kind: 'screen', alt: 'Detalle de ruta: mapa con el recorrido, parada, horarios de salida, regreso y llegada a la sede, y personas en lista de espera.' },
              { src: './assets/img-app-transporte-s01-04.png', width: 516, height: 1010, kind: 'screen', alt: 'Configuración de viajes: un viaje o viaje redondo, ida al trabajo o regreso a casa, y frecuencia por día de la semana.' },
            ],
          },
        ],
      },
    ],
  },
  {
    // SUC: entrada mínima para mostrar la portada. Los bloques reproducen exactamente
    // la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 9,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-suc-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Portada del Sistema Único de Controversias (SUC) de E-global, plataforma para la gestión, seguimiento y control de pólizas: pantallas de inicio de sesión, carga de archivos por póliza y listado de pólizas.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto diseñamos y desarrollamos un sistema único, en el cual se pueden dar servicios a los clientes de forma homologada y centralizada. Además de llevar a cabo la contabilidad de una forma automatizada.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-suc-s01-01.jpg', width: 592, height: 378, kind: 'screen', alt: 'Sistema Único de Controversias (SUC), Solución final: imagen 1 de 4' },
              { src: './assets/img-suc-s01-02.jpg', width: 592, height: 444, kind: 'screen', alt: 'Sistema Único de Controversias (SUC), Solución final: imagen 2 de 4' },
              { src: './assets/img-suc-s01-03.jpg', width: 592, height: 444, kind: 'screen', alt: 'Sistema Único de Controversias (SUC), Solución final: imagen 3 de 4' },
              { src: './assets/img-suc-s01-04.jpg', width: 592, height: 444, kind: 'screen', alt: 'Sistema Único de Controversias (SUC), Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // App TDC Empresarial: contenido aportado por Erik. Sin etiqueta «Caso de estudio».
    projectId: 8,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-tdc-empresarial-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Portada de TDC Empresarial de BBVA Bancomer, aplicación móvil para consultar y gestionar los gastos de viaje corporativos: pantallas de acceso, movimientos por categoría y resumen con saldo disponible.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto y reto',
        items: [
          {
            type: 'text',
            title: 'Contexto',
            paragraphs: [
              'BBVA Bancomer buscaba ofrecer una experiencia más sencilla para gestionar los gastos relacionados con viajes corporativos. El proyecto contemplaba una solución móvil que permitiera a los usuarios consultar información de sus viajes, administrar su tarjeta y dar seguimiento a sus gastos.',
            ],
          },
          {
            type: 'text',
            title: 'Reto',
            paragraphs: [
              'Diseñar una experiencia que integrara los principales procesos del viaje en una misma aplicación, facilitando tareas como la búsqueda de vuelos y hospedaje, la selección de una tarjeta de viaje y la comprobación de gastos.',
            ],
          },
        ],
      },
      {
        phase: 'research',
        title: 'Investigación y descubrimiento',
        items: [
          {
            type: 'text',
            title: 'Focus Group',
            paragraphs: [
              'A través de un focus group se obtuvo una visión general del proyecto, identificando objetivos y características clave para construir una experiencia de gestión de gastos más sencilla.',
              'Entre los atributos identificados se encontraban:',
            ],
          },
          {
            type: 'list',
            items: [
              'Conexión rápida y sencilla.',
              'Autoservicio y proceso punta a punta.',
              'Reserva y comprobación en línea.',
              'Notificaciones y alertas.',
              'Feedback.',
              'Calidad de la información.',
              'Conocimiento del cliente.',
              'Beneficios y analítica.',
            ],
          },
        ],
      },
      {
        phase: 'strategy',
        title: 'Arquitectura de información',
        items: [
          {
            type: 'text',
            title: 'Card Sorting',
            paragraphs: [
              'Realicé un ejercicio de Card Sorting para identificar cómo los usuarios esperaban organizar las funcionalidades y qué agrupaciones tenían mayor sentido dentro del producto.',
              'A partir de este ejercicio se definió una estructura basada en los principales procesos:',
            ],
          },
          {
            type: 'list',
            items: [
              'Reservar: registro de itinerarios, búsqueda de vuelos y hoteles, confirmación de reservas.',
              'Bitácora del viaje: check-in, cambios y seguimiento del viaje.',
              'Comprobar gastos: consulta de gastos, depósito de reembolsos y comprobación de consumos.',
              'Alertas: notificaciones relacionadas con el viaje.',
              'Feedback: comentarios y retroalimentación del usuario.',
            ],
          },
          {
            type: 'text',
            paragraphs: ['El objetivo fue establecer una navegación intuitiva y facilitar el acceso a las funcionalidades principales.'],
          },
        ],
      },
      {
        phase: 'design',
        title: 'Diseño de la solución',
        items: [
          {
            type: 'text',
            title: 'Wireframes y definición de interfaces',
            paragraphs: [
              'Con la arquitectura definida, desarrollé wireframes para establecer la distribución de la información y los elementos necesarios en cada pantalla.',
              'Se trabajaron cuatro procesos principales:',
            ],
          },
          {
            type: 'list',
            style: 'steps',
            items: [
              'Búsqueda de vuelos y hotel.',
              'Elección de vuelos y hotel.',
              'Elección de tarjeta de viaje.',
              'Comprobación de gastos.',
            ],
          },
          {
            type: 'text',
            paragraphs: ['Esta etapa permitió definir la estructura, jerarquía de información y componentes de la experiencia móvil antes de avanzar al prototipo.'],
          },
        ],
      },
      {
        // Los ids de bloque son por fase: la quinta etapa usa «delivery».
        phase: 'delivery',
        title: 'Prototipado y validación',
        items: [
          {
            type: 'text',
            title: 'Prototipos',
            paragraphs: [
              'Diseñé y prototipé las principales pantallas de la aplicación para representar los flujos y funcionalidades definidos durante las etapas anteriores.',
              'Los prototipos contemplaban:',
            ],
          },
          {
            type: 'list',
            items: [
              'Acceso a la aplicación.',
              'Consulta de información y saldo disponible.',
              'Visualización de movimientos y gastos.',
              'Seguimiento del presupuesto autorizado.',
              'Consulta de información de la tarjeta empresarial.',
            ],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-tdc-empresarial-s01-01.png', width: 516, height: 1010, kind: 'screen', alt: 'Bienvenida de TDC Empresarial: ilustración y mensaje «Esta es tu aplicación TDC Empresarial», con opción para omitir.' },
              { src: './assets/img-tdc-empresarial-s01-02.png', width: 516, height: 1010, kind: 'screen', alt: 'Acceso a TDC Empresarial con usuario y contraseña de Bmóvil.' },
              { src: './assets/img-tdc-empresarial-s01-03.png', width: 516, height: 1010, kind: 'screen', alt: 'Movimientos: saldo disponible y autorizado por categoría (transporte, hospedaje, alimentación y otros gastos) y lista de movimientos.' },
              { src: './assets/img-tdc-empresarial-s01-04.png', width: 516, height: 1010, kind: 'screen', alt: 'Resumen: disponible y monto autorizado, últimos movimientos y tarjeta TDC Empresarial.' },
            ],
          },
          {
            type: 'text',
            title: 'Validación con usuarios',
            paragraphs: [
              'Realicé pruebas del prototipo con usuarios reales de BBVA para obtener retroalimentación y evaluar la propuesta de experiencia e interfaz.',
              'Mi participación concluyó en esta etapa, con la entrega del prototipo como propuesta de solución.',
            ],
          },
        ],
      },
    ],
  },
  {
    // Distinción Patrimonial: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 7,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-distincion-patrimonial-portada.png', width: 1670, height: 942, kind: 'photo',
      alt: 'Portada de Distinción Patrimonial de BBVA Bancomer, experiencia diferenciada en la Banca Móvil para clientes de los segmentos Patrimonial, Privada y UHN: pantallas de mis cuentas, detalle de posición y contacto patrimonial.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto diseñamos una experiencia simple pero funcional, a apegada a los lineamientos de la organización en cuestión visual y brindando el servicio de consulta de saldos y atención directa.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-patrimonial-s01-01.png', kind: 'screen', alt: 'Distinción Patrimonial, Solución final: imagen 1 de 4' },
              { src: './assets/img-patrimonial-s01-02.png', kind: 'screen', alt: 'Distinción Patrimonial, Solución final: imagen 2 de 4' },
              { src: './assets/img-patrimonial-s01-03.png', kind: 'screen', alt: 'Distinción Patrimonial, Solución final: imagen 3 de 4' },
              { src: './assets/img-patrimonial-s01-04.png', kind: 'screen', alt: 'Distinción Patrimonial, Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Rediseño App Línea Bancomer: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 6,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-linea-bancomer-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de Rediseño App Línea Bancomer de BBVA Bancomer, experiencia móvil de atención y autoservicio para clientes: pantallas de recuperación de NIP, menú de inicio y seguimiento de la reposición de tarjeta.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Antes',
            paragraphs: ['Con el auge de las aplicaciones, BBVA Bancomer lanzó una app para que los clientes puedan tener el número oficial de su centro de atención a clientes y entrar a la llama identificados y autenticados. La idea era que pudieran entrar directamente al menú y no escucharlo en la llamada.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-linea-s01-01.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Antes: imagen 1 de 2' },
              { src: './assets/img-linea-s01-02.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Antes: imagen 2 de 2' },
            ],
          },
          {
            type: 'text',
            title: 'Primer rediseño 2015',
            paragraphs: ['En esta primera etapa, rediseñamos la app y agregamos una funcionalidad para ayudar a los clientes a localizar cajeros y sucursales cercanas; indicando su ubicación, horarios de atención, como llegar y si tiene mucha afluencia.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-linea-s02-01.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Primer rediseño 2015: imagen 1 de 4' },
              { src: './assets/img-linea-s02-02.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Primer rediseño 2015: imagen 2 de 4' },
              { src: './assets/img-linea-s02-03.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Primer rediseño 2015: imagen 3 de 4' },
              { src: './assets/img-linea-s02-04.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Primer rediseño 2015: imagen 4 de 4' },
            ],
          },
          {
            type: 'text',
            title: 'Segundo rediseño 2015 - 2016',
            paragraphs: ['En este proyecto hicimos múltiples iteraciones y con el tiempo fuimos agregando funcionalidades cada vez más innovadoras y la app línea Bancomer se fue convirtiendo en una app de ayuda para los clientes, aligerando la carga del call center.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-linea-s03-01.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Segundo rediseño 2015 - 2016: imagen 1 de 4' },
              { src: './assets/img-linea-s03-02.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Segundo rediseño 2015 - 2016: imagen 2 de 4' },
              { src: './assets/img-linea-s03-03.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Segundo rediseño 2015 - 2016: imagen 3 de 4' },
              { src: './assets/img-linea-s03-04.png', kind: 'screen', alt: 'Rediseño App Línea Bancomer, Segundo rediseño 2015 - 2016: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Sistema GUIA: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 5,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-guia-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de Sistema GUIA de BBVA Bancomer, plataforma para la gestión y seguimiento de expedientes de bienes inmuebles: pantallas de búsqueda avanzada, inicio con notificaciones y expediente documental.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'media',
            title: 'Antes',
            layout: 'grid',
            media: [
              { src: './assets/img-guia-s01-01.jpg', kind: 'screen', alt: 'Sistema GUIA, Antes: imagen 1 de 4' },
              { src: './assets/img-guia-s01-02.jpg', kind: 'screen', alt: 'Sistema GUIA, Antes: imagen 2 de 4' },
              { src: './assets/img-guia-s01-03.jpg', kind: 'screen', alt: 'Sistema GUIA, Antes: imagen 3 de 4' },
              { src: './assets/img-guia-s01-04.jpg', kind: 'screen', alt: 'Sistema GUIA, Antes: imagen 4 de 4' },
            ],
          },
          {
            type: 'media',
            title: 'Solución final',
            layout: 'grid',
            media: [
              { src: './assets/img-guia-s02-01.jpg', kind: 'screen', alt: 'Sistema GUIA, Solución final: imagen 1 de 4' },
              { src: './assets/img-guia-s02-02.jpg', kind: 'screen', alt: 'Sistema GUIA, Solución final: imagen 2 de 4' },
              { src: './assets/img-guia-s02-03.jpg', kind: 'screen', alt: 'Sistema GUIA, Solución final: imagen 3 de 4' },
              { src: './assets/img-guia-s02-04.jpg', kind: 'screen', alt: 'Sistema GUIA, Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Oneclic: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 4,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-oneclic-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de Oneclic de BBVA Bancomer, una experiencia ágil y segura para realizar operaciones en Móvil, Web y ATM: pantalla móvil de Efectivo inmediato, dashboard web con «Mis ofertas a un clic» y cajero automático.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final ATM',
            paragraphs: ['Para este canal diseñamos un menú dinámico, donde apareciera el botón de la oferta si el cliente tenía una sola oferta. Pero si el cliente tenía más de una oferta, el botón cambiara y llevara a otra pantalla con un carrusel de ofertas. Además de presentar la oferta después de cada retiro.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-oneclic-s01-01.jpg', kind: 'screen', alt: 'Oneclic, Solución final ATM: imagen 1 de 4' },
              { src: './assets/img-oneclic-s01-02.jpg', kind: 'screen', alt: 'Oneclic, Solución final ATM: imagen 2 de 4' },
              { src: './assets/img-oneclic-s01-03.jpg', kind: 'screen', alt: 'Oneclic, Solución final ATM: imagen 3 de 4' },
              { src: './assets/img-oneclic-s01-04.jpg', kind: 'screen', alt: 'Oneclic, Solución final ATM: imagen 4 de 4' },
            ],
          },
          {
            type: 'text',
            title: 'Solución final Móvil',
            paragraphs: ['Para este canal diseñamos un carrusel de botones dinámicos, directamente en el menú. De tal forma que pudieran aparecer uno o mas botones, según la cantidad de ofertas que tuviera cada cliente. Además de presentar otra oferta al final de cada contratación.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-oneclic-s02-01.png', kind: 'screen', alt: 'Oneclic, Solución final Móvil: imagen 1 de 4' },
              { src: './assets/img-oneclic-s02-02.png', kind: 'screen', alt: 'Oneclic, Solución final Móvil: imagen 2 de 4' },
              { src: './assets/img-oneclic-s02-03.png', kind: 'screen', alt: 'Oneclic, Solución final Móvil: imagen 3 de 4' },
              { src: './assets/img-oneclic-s02-04.png', kind: 'screen', alt: 'Oneclic, Solución final Móvil: imagen 4 de 4' },
            ],
          },
          {
            type: 'text',
            title: 'Solución final Web',
            paragraphs: ['Para este canal diseñamos un menú dinámico, donde apareciera el botón de la oferta si el cliente tenía una sola oferta. Pero si el cliente tenía más de una oferta, el botón cambiara y llevara a otra pantalla con un carrusel de ofertas. Además de presentar la oferta después de cada retiro.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-oneclic-s03-01.jpg', kind: 'screen', alt: 'Oneclic, Solución final Web: imagen 1 de 4' },
              { src: './assets/img-oneclic-s03-02.jpg', kind: 'screen', alt: 'Oneclic, Solución final Web: imagen 2 de 4' },
              { src: './assets/img-oneclic-s03-03.jpg', kind: 'screen', alt: 'Oneclic, Solución final Web: imagen 3 de 4' },
              { src: './assets/img-oneclic-s03-04.jpg', kind: 'screen', alt: 'Oneclic, Solución final Web: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Depósito de cheques: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 3,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-deposito-cheques-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de Depósito de cheques en ATMs de BBVA Bancomer, nueva funcionalidad en cajeros automáticos para depositar cheques: cajero con la opción Depósito de cheques, menú principal y pantalla para comprobar el importe del cheque.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto diseñamos una nueva experiencia simple y sencilla, que en solo 3 pasos un cliente podría cobrar uno o hasta 20 cheques.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-cheques-s01-01.jpg', kind: 'screen', alt: 'Depósito de cheques, Solución final: imagen 1 de 4' },
              { src: './assets/img-cheques-s01-02.jpg', kind: 'screen', alt: 'Depósito de cheques, Solución final: imagen 2 de 4' },
              { src: './assets/img-cheques-s01-03.jpg', kind: 'screen', alt: 'Depósito de cheques, Solución final: imagen 3 de 4' },
              { src: './assets/img-cheques-s01-04.jpg', kind: 'screen', alt: 'Depósito de cheques, Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Nueva imagen (ATM): entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 0,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-nueva-imagen-atm-portada.png', width: 1671, height: 941, kind: 'photo',
      alt: 'Portada de Nueva imagen ATM de BBVA Bancomer, rediseño de la experiencia en cajeros automáticos: cajero con la pantalla de selección del tipo de operación, pantalla de retiro y confirmación de operación exitosa.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'media',
            title: 'Antes',
            layout: 'grid',
            media: [
              { src: './assets/img-atm01-s01-01.jpg', kind: 'screen', alt: 'Nueva imagen, Antes: imagen 1 de 4' },
              { src: './assets/img-atm01-s01-02.jpg', kind: 'screen', alt: 'Nueva imagen, Antes: imagen 2 de 4' },
              { src: './assets/img-atm01-s01-03.jpg', kind: 'screen', alt: 'Nueva imagen, Antes: imagen 3 de 4' },
              { src: './assets/img-atm01-s01-04.jpg', kind: 'screen', alt: 'Nueva imagen, Antes: imagen 4 de 4' },
            ],
          },
          {
            type: 'text',
            title: 'Primer cambio de imagen - 2012 - 2013',
            paragraphs: ['En esta fase del proyecto reemplazamos los fondos azules por fondos blancos para agregarle sentido de simplicidad, además de cambiar los iconos, la paleta de colores y textos.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-atm01-s02-01.jpg', kind: 'screen', alt: 'Nueva imagen, Primer cambio de imagen - 2012 - 2013: imagen 1 de 4' },
              { src: './assets/img-atm01-s02-02.jpg', kind: 'screen', alt: 'Nueva imagen, Primer cambio de imagen - 2012 - 2013: imagen 2 de 4' },
              { src: './assets/img-atm01-s02-03.jpg', kind: 'screen', alt: 'Nueva imagen, Primer cambio de imagen - 2012 - 2013: imagen 3 de 4' },
              { src: './assets/img-atm01-s02-04.jpg', kind: 'screen', alt: 'Nueva imagen, Primer cambio de imagen - 2012 - 2013: imagen 4 de 4' },
            ],
          },
          {
            type: 'text',
            title: 'Segundo cambio de imagen - 2014',
            paragraphs: ['En esta segunda fase del proyecto reacomodamos la estructura de los elementos, haciendo un esfuerzo porque la pantalla se vea más limpia aún, además de integrar mejoras de usabilidad en cada flujo.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-atm01-s03-01.jpg', kind: 'screen', alt: 'Nueva imagen, Segundo cambio de imagen - 2014: imagen 1 de 4' },
              { src: './assets/img-atm01-s03-02.jpg', kind: 'screen', alt: 'Nueva imagen, Segundo cambio de imagen - 2014: imagen 2 de 4' },
              { src: './assets/img-atm01-s03-03.jpg', kind: 'screen', alt: 'Nueva imagen, Segundo cambio de imagen - 2014: imagen 3 de 4' },
              { src: './assets/img-atm01-s03-04.jpg', kind: 'screen', alt: 'Nueva imagen, Segundo cambio de imagen - 2014: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Sistema de turnos (Podio): entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 2,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-podio-portada.png', width: 1670, height: 941, kind: 'photo',
      alt: 'Portada de Sistema de turnos, podio de sucursales de BBVA Bancomer, para la gestión de turnos de atención a través de un podio de autoservicio: podio con la pantalla de bienvenida, selección de zona e impresión del turno.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto tuvimos que diseñar una nueva estructura de información, adaptándolo al formato vertical y generar nuevos componentes y animaciones.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-podio-s01-01.jpg', kind: 'screen', alt: 'Sistema de turnos, Solución final: imagen 1 de 4' },
              { src: './assets/img-podio-s01-02.jpg', kind: 'screen', alt: 'Sistema de turnos, Solución final: imagen 2 de 4' },
              { src: './assets/img-podio-s01-03.jpg', kind: 'screen', alt: 'Sistema de turnos, Solución final: imagen 3 de 4' },
              { src: './assets/img-podio-s01-04.jpg', kind: 'screen', alt: 'Sistema de turnos, Solución final: imagen 4 de 4' },
            ],
          },
        ],
      },
    ],
  },
  {
    // Comprobante digital: entrada mínima para mostrar la portada. Los bloques reproducen
    // exactamente la plantilla sencilla (Contexto + Solución) con los datos de projects.data.ts.
    projectId: 1,
    caseStudyLabel: false,
    cover: {
      src: './assets/img-atm02-portada.png', width: 1672, height: 941, kind: 'photo',
      alt: 'Portada de Comprobante digital de BBVA Bancomer, iniciativa paperless de comprobantes por SMS y correo electrónico: cajero con el comprobante enviado por SMS y pantallas para recibir comprobantes vía SMS y por correo.',
    },
    blocks: [
      {
        phase: 'context',
        title: 'Contexto',
        items: [
          { type: 'projectText' },
          { type: 'projectList', field: 'problems', title: 'Problemática' },
          { type: 'projectList', field: 'targets', title: '¿Para quién diseñamos?', style: 'groups' },
        ],
      },
      {
        phase: 'delivery',
        title: 'Solución',
        items: [
          {
            type: 'text',
            title: 'Solución final',
            paragraphs: ['En este proyecto tuvimos que detectar todos los posibles casos en los que un cliente se podría encontrar, ya que si no contaba con Alertas Bancomer, se tenía que ofertar la contratación y lo mismo si no contaba con notificaciones por correo. Sin mencionar que este proyecto aplicaba para todos los flujos que tenía el cajero en ese momento.'],
          },
          {
            type: 'media',
            layout: 'grid',
            media: [
              { src: './assets/img-atm02-s01-01.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 1 de 8' },
              { src: './assets/img-atm02-s01-02.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 2 de 8' },
              { src: './assets/img-atm02-s01-03.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 3 de 8' },
              { src: './assets/img-atm02-s01-04.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 4 de 8' },
              { src: './assets/img-atm02-s01-05.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 5 de 8' },
              { src: './assets/img-atm02-s01-06.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 6 de 8' },
              { src: './assets/img-atm02-s01-07.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 7 de 8' },
              { src: './assets/img-atm02-s01-08.jpg', kind: 'screen', alt: 'Comprobante digital, Solución final: imagen 8 de 8' },
            ],
          },
        ],
      },
    ],
  },
];
