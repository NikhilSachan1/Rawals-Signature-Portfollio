import { Component } from '@angular/core';
import { SITE } from '../../core/site';
import { Fssai } from '../../shared/fssai/fssai';

@Component({
  selector: 'app-footer',
  imports: [Fssai],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
