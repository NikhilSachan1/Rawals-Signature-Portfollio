import { Component, input } from '@angular/core';
import { ContactInfo } from '../sections/contact-info/contact-info';
import { EnquiryForm } from '../sections/enquiry-form/enquiry-form';
import { PageBanner } from '../shared/page-banner/page-banner';

@Component({
  selector: 'app-contact-page',
  imports: [PageBanner, ContactInfo, EnquiryForm],
  template: `
    <app-page-banner photo="chilli-sacks" heading="Request a quote" text="Tell us what you need and where it should go. We usually reply within a few hours." />
    <div class="container section">
      <app-enquiry-form [product]="product()" />
      <app-contact-info />
    </div>
  `,
  styles: `
    .container { display: grid; grid-template-columns: 1.7fr 1fr; align-items: start; gap: 48px clamp(32px, 5vw, 72px); }
    @media (max-width: 960px) { .container { grid-template-columns: minmax(0, 1fr); } }
  `,
})
export class ContactPage {
  /** Bound from the ?product= query parameter. */
  readonly product = input<string>();
}
