import { Component } from '@angular/core';
import { SITE } from '../../core/site';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-about-us',
  imports: [Reveal],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  protected readonly tagline = SITE.tagline;
}
