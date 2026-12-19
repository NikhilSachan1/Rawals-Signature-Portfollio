import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Photo } from '../photo/photo';

/** Title area at the top of inner pages: breadcrumb and heading over a photo. */
@Component({
  selector: 'app-page-banner',
  imports: [Photo, RouterLink],
  template: `
    <div class="container">
      <div class="copy">
        <nav aria-label="Breadcrumb">
          <ol>
            <li><a routerLink="/">Home</a></li>
            <li aria-current="page">{{ heading() }}</li>
          </ol>
        </nav>
        <h1>{{ heading() }}</h1>
        <p>{{ text() }}</p>
      </div>
    </div>
    <app-photo [name]="photo()" [position]="position()" [priority]="true" sizes="100vw" />
  `,
  styles: `
    :host { position: relative; display: block; overflow: hidden; margin: 14px 20px 0; border-radius: var(--radius-lg); background: var(--deep); color: #fff; }
    app-photo { position: absolute; inset: 0; }
    app-photo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(52 8 11 / .94) 20%, rgb(52 8 11 / .7) 50%, rgb(52 8 11 / .12)); }
    .container { position: relative; z-index: 1; width: min(1240px, 100% - 60px); }
    .copy { max-width: 560px; padding-block: clamp(48px, 6.5vw, 92px); }
    ol { display: flex; flex-wrap: wrap; margin-bottom: 16px; font-size: 1rem; }
    li + li::before { content: '/'; margin-inline: 10px; }
    a { text-underline-offset: 4px; }
    h1 { color: #fff; }
    p { margin-top: 14px; font-size: 1.1875rem; }
    @media (max-width: 860px) { :host { margin: 10px 12px 0; } .container { width: calc(100% - 44px); } app-photo::after { background: rgb(52 8 11 / .78); } }
  `,
})
export class PageBanner {
  readonly photo = input.required<string>();
  readonly heading = input.required<string>();
  readonly text = input.required<string>();
  readonly position = input('center');
}
