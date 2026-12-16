import { Injectable } from '@angular/core';

import { PROFILE } from '../data/profile.data';
import { EXPERIENCE } from '../data/experience.data';
import { CERTIFICATIONS, EDUCATION } from '../data/education.data';
import { SKILL_GROUPS } from '../data/skills.data';
import { SPECIALTY_GROUPS } from '../data/specialties.data';

/** Punto único de acceso al contenido del perfil (mismo patrón que ProjectsService). */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  readonly profile = PROFILE;
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
  readonly skillGroups = SKILL_GROUPS;
  /** Selección curada para el portafolio (ver specialties.data.ts). */
  readonly specialtyGroups = SPECIALTY_GROUPS;
}
