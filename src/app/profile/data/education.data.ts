import { Certification, Education } from '../interfaces/education.interface';

// Fuente: CV_Erik_Trejo_V21 (sección "Formación académica").
export const EDUCATION: Education[] = [
  {
    institution: 'IPN - UPIICSA',
    degree: 'Lic. en ciencias de la informática',
    startYear: 2008,
    endYear: 2012,
  },
  {
    institution: 'Universidad Internacional de la Rioja',
    degree: 'Maestría en inteligencia artificial',
    startYear: 2021,
    endYear: 2022,
  },
];

export const CERTIFICATIONS: Certification[] = [
  { issuer: 'Tec de Monterrey', name: 'Curso de Usabilidad', year: 2015 },
  { issuer: 'Scrumstudy', name: 'Scrum Fundamentals Certified', year: 2017 },
  { issuer: 'Platzi', name: 'Curso de user research', year: 2023 },
  { issuer: 'Digibee Academy', name: 'Integration Developer Bootcamp', year: 2024 },
  { issuer: 'Adobe', name: 'Certificación oficial Adobe', year: 2025 },
  { issuer: 'Coursera', name: 'Curso de behavioral design', year: 2025 },
];
