import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS, ProductId } from '../../core/products';
import { SectionScroller } from '../../core/section-scroller';
import { Icon } from '../../shared/icon/icon';

const SLIDE_MS = 6000;
const SWIPE_PX = 45;

/** Big word behind the bowl and background photo of each slide. Colours are in the CSS. */
const STAGE: Record<ProductId, { word: string; texture: string }> = {
  'red-chilli': { word: 'Chilli', texture: 'chilli-texture' },
  turmeric: { word: 'Haldi', texture: 'turmeric-fingers' },
  coriander: { word: 'Dhania', texture: 'coriander' },
  'garlic-chutney': { word: 'Lahsun', texture: 'garlic-chutney' },
};

@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink, Icon],
  templateUrl: './hero-slider.html',
  styleUrl: './hero-slider.css',
  host: {
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
  },
})
export class HeroSlider {
  protected readonly scroller = inject(SectionScroller);
  protected readonly slides = PRODUCTS.map((product) => ({ ...product, ...STAGE[product.id] }));

  protected readonly current = signal(0);
  protected readonly stopped = signal(false);
  protected readonly focused = signal(false);
  /** The other slides load their images after the first one is on screen. */
  protected readonly ready = signal(false);
  private readonly running = computed(() => !this.stopped() && !this.focused());

  private timer?: ReturnType<typeof setInterval>;
  private touchStartX = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
    afterNextRender(() => {
      this.ready.set(true);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.stopped.set(true);
      this.restart();
    });
  }

  protected go(index: number): void {
    this.current.set((index + this.slides.length) % this.slides.length);
    this.restart();
  }

  protected touchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].clientX;
  }

  protected touchEnd(event: TouchEvent): void {
    const moved = event.changedTouches[0].clientX - this.touchStartX;
    if (Math.abs(moved) > SWIPE_PX) this.go(this.current() + (moved < 0 ? 1 : -1));
  }

  private restart(): void {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (this.running() && !document.hidden) this.current.update((i) => (i + 1) % this.slides.length);
    }, SLIDE_MS);
  }
}
