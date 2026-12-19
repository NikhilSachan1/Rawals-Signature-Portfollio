import { Component } from '@angular/core';
import { SITE, whatsappLink } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

/** Instagram and WhatsApp buttons fixed to the bottom right corner. */
@Component({
  selector: 'app-floating-buttons',
  imports: [Icon],
  template: `
    <a class="instagram" [href]="instagram" target="_blank" rel="noopener" aria-label="Follow us on Instagram"><app-icon name="instagram" /></a>
    <a class="whatsapp" [href]="whatsapp" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><app-icon name="whatsapp" /></a>
  `,
  styles: `
    :host { position: fixed; right: 20px; bottom: 20px; z-index: 40; display: grid; gap: 12px; }
    a { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 50%; color: #fff; --icon: 34px; box-shadow: 0 8px 24px rgb(0 0 0 / .28); transition: filter .2s; }
    a:hover { filter: brightness(.88); }
    .whatsapp { background: var(--wa); }
    .instagram { --icon: 31px; background: linear-gradient(45deg, #d9571c, #d62976 50%, #962fbf); }
    @media (max-width: 560px) {
      :host { right: 14px; bottom: 14px; gap: 10px; }
      a { width: 52px; height: 52px; --icon: 29px; }
      .instagram { --icon: 27px; }
    }
  `,
})
export class FloatingButtons {
  protected readonly instagram = SITE.instagram;
  protected readonly whatsapp = whatsappLink();
}
