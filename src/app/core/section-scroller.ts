import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/** Opens the home page and scrolls to one of its sections. The URL stays clean, with no #hash. */
@Injectable({ providedIn: 'root' })
export class SectionScroller {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  async go(sectionId: string): Promise<void> {
    await this.router.navigateByUrl('/');
    // Wait until the router has reset the scroll position of the new page.
    setTimeout(() => this.document.getElementById(sectionId)?.scrollIntoView(), 80);
  }
}
