import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionScroller } from '../../core/section-scroller';
import { NAV_ITEMS, SITE, whatsappLink } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly scroller = inject(SectionScroller);
  protected readonly site = SITE;
  protected readonly items = NAV_ITEMS;
  protected readonly whatsapp = whatsappLink();
  protected readonly year = new Date().getFullYear();
}
