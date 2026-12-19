import { Location } from '@angular/common';
import { Component, afterNextRender, computed, inject, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { SectionScroller } from '../../core/section-scroller';
import { NAV_ITEMS, SITE } from '../../core/site';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
  host: {
    '[class.overlay]': 'overlay()',
    '(document:keydown.escape)': 'open.set(false)',
    '(window:scroll)': 'checkScroll()',
  },
})
export class Header {
  private readonly scroller = inject(SectionScroller);

  readonly skip = output<void>();
  protected readonly site = SITE;
  protected readonly items = NAV_ITEMS;
  /** Mobile menu. */
  protected readonly open = signal(false);

  private readonly scrolled = signal(false);
  private readonly path = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: inject(Location).path() },
  );
  /** Over the hero, at the top of the home page, the header is transparent. */
  protected readonly overlay = computed(() => ['', '/'].includes(this.path().split('?')[0]) && !this.scrolled() && !this.open());

  constructor() {
    afterNextRender(() => this.checkScroll());
  }

  protected checkScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  protected goTo(section: string): void {
    this.open.set(false);
    this.scroller.go(section);
  }
}
