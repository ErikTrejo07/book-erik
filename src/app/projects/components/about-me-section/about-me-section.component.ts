import { Component } from '@angular/core';

import { ProfileService } from '../../../profile/services/profile.service';

/** Logotipos disponibles en assets, por institución (nombre tal como está en education.data.ts). */
const INSTITUTION_LOGOS: Record<string, string> = {
  'IPN - UPIICSA': 'assets/IPN.png',
  'Universidad Internacional de la Rioja': 'assets/UNIR.png',
};

/** Logotipos de cursos y certificaciones, por emisor (tal como está en education.data.ts). */
const ISSUER_LOGOS: Record<string, string> = {
  'Tec de Monterrey': 'assets/TEC-Monterrey.png',
  'Scrumstudy': 'assets/SCRUMStudy.png',
  'Platzi': 'assets/Platzy.png',
  'Digibee Academy': 'assets/Digibee-academy.png',
  'Adobe': 'assets/ADOBE.png',
  'Coursera': 'assets/Cursera.png',
};

/** Banderas de apoyo visual, por idioma (tal como está en profile.data.ts). */
const LANGUAGE_FLAGS: Record<string, string> = {
  'Español': 'assets/Español.png',
  'Inglés': 'assets/Ingles.png',
};

@Component({
  selector: 'projects-about-me-section',
  templateUrl: './about-me-section.component.html',
  styleUrls: ['./about-me-section.component.css'],
})
export class AboutMeSectionComponent {

  readonly profile = this.profileService.profile;
  readonly certifications = this.profileService.certifications.map(item => ({
    ...item,
    logo: ISSUER_LOGOS[item.issuer] as string | undefined,
  }));

  readonly languages = this.profile.languages.map(language => ({
    ...language,
    flag: LANGUAGE_FLAGS[language.name] as string | undefined,
  }));
  readonly specialties = this.profileService.specialtyGroups;

  readonly education = this.profileService.education.map(item => ({
    ...item,
    logo: INSTITUTION_LOGOS[item.institution] as string | undefined,
  }));

  constructor(private readonly profileService: ProfileService) {}

}
