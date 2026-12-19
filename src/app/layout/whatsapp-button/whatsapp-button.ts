import { Component } from '@angular/core';
import { whatsappLink } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon],
  template: `<a [href]="link" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><app-icon name="whatsapp" /></a>`,
  styles: `
    a { position: fixed; right: 20px; bottom: 20px; z-index: 40; display: grid; place-items: center; width: 60px; height: 60px; border-radius: 50%; background: var(--wa); color: #fff; --icon: 34px; box-shadow: 0 8px 24px rgb(0 0 0 / .28); transition: background-color .2s; }
    a:hover { background: #086236; }
  `,
})
export class WhatsappButton {
  protected readonly link = whatsappLink();
}
