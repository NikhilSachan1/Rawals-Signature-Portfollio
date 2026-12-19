import { Component } from '@angular/core';
import { SITE } from '../../core/site';

/** FSSAI logo with the licence number. --fssai sets the logo height. */
@Component({
  selector: 'app-fssai',
  template: `
    <img src="fssai.webp" alt="FSSAI" width="450" height="221" loading="lazy" />
    <span>Lic. No. <strong>{{ number }}</strong></span>
  `,
  styles: `
    :host { display: inline-flex; align-items: center; gap: 14px; color: var(--ink); }
    img { width: auto; height: var(--fssai, 30px); }
    strong { font-weight: 700; letter-spacing: .02em; white-space: nowrap; }
  `,
})
export class Fssai {
  protected readonly number = SITE.fssai;
}
