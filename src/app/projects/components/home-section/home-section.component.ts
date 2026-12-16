import { Component } from '@angular/core';

import { ProfileService } from '../../../profile/services/profile.service';

@Component({
  selector: 'projects-home-section',
  templateUrl: './home-section.component.html',
  styleUrls: ['./home-section.component.css'],
})
export class HomeSectionComponent {

  readonly profile = this.profileService.profile;

  constructor(private readonly profileService: ProfileService) {}

  scrollToSection(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

}
