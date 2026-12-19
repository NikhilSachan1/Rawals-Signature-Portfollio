import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Fades an element in when it scrolls into view. Content stays visible without JavaScript. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.classList.add('reveal');
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          element.classList.add('is-visible');
          observer.disconnect();
        },
        { threshold: 0.1 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
