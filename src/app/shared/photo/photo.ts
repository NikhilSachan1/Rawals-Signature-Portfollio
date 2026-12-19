import { Component, input } from '@angular/core';

/** Responsive photo from public/images. Fills its parent, so the parent sets the shape. */
@Component({
  selector: 'app-photo',
  template: `<img
    [attr.sizes]="sizes()"
    [attr.srcset]="'images/' + name() + '-800.webp 800w, images/' + name() + '-1600.webp 1600w'"
    [attr.loading]="priority() ? 'eager' : 'lazy'"
    [attr.fetchpriority]="priority() ? 'high' : null"
    [style.object-position]="position()"
    [src]="'images/' + name() + '-800.webp'"
    [alt]="alt()"
  />`,
  styles: `
    :host { display: block; overflow: hidden; }
    img { width: 100%; height: 100%; object-fit: cover; }
  `,
})
export class Photo {
  readonly name = input.required<string>();
  readonly alt = input('');
  readonly sizes = input('100vw');
  readonly position = input('center');
  readonly priority = input(false);
}
