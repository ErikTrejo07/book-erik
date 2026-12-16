import { Profile } from '../interfaces/profile.interface';

// Fuente: contenido actual del sitio + CV_Erik_Trejo_V21.
// El teléfono no se incluye: no está autorizado para mostrarse públicamente.
export const PROFILE: Profile = {
  name: 'Erik Trejo',
  fullName: 'Erik Yael Trejo Barriga',
  title: 'Product Designer',
  roles: ['Product Designer', 'Frontend Developer'],
  headline: 'Diseño y desarrollo productos digitales claros y útiles, conectando experiencia de usuario, tecnología y creatividad.',
  keyFacts: ['14+ años de experiencia', 'Banca y seguros', 'México'],

  intro: [
    'Me gusta aportar una perspectiva más técnica y un enfoque creativo en la solución de problemas, para crear productos y experiencias que a las personas les guste usar.',
    'La perseverancia, el gusto por la innovación y la atención al detalle me definen. Mi formación en informática y mi experiencia como diseñador me convierten en alguien competente en todos los aspectos del proceso de diseño.',
  ],

  summary: {
    lead: 'Soy Product Designer y llevo más de 14 años en la industria del diseño.',
    paragraphs: [
      'Tengo una licenciatura en ciencias de la informática en el IPN y una maestría en Inteligencia Artificial en la Universidad Internacional de la Rioja. Además de cursos de diseño y usabilidad, algunos impartidos por el TEC de Monterrey.',
      'Actualmente estoy más enfocado en el diseño y experiencia del cliente, realizo actividades de investigación, análisis y diseño para diferentes dispositivos.',
    ],
  },

  location: 'México, CDMX',

  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'A2' },
  ],

  contact: {
    email: 'erik.trejob@gmail.com',
    linkedin: {
      label: 'erik-trejo-b87a82106',
      url: 'https://www.linkedin.com/in/erik-trejo-b87a82106/',
    },
  },
};
