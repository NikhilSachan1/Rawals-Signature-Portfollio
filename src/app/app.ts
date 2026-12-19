import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { FloatingButtons } from './layout/floating-buttons/floating-buttons';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, FloatingButtons],
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  /** The contact page lists both channels itself, so the floating buttons are hidden there. */
  protected readonly showButtons = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => !event.urlAfterRedirects.startsWith('/contact')),
    ),
    { initialValue: false },
  );
}
