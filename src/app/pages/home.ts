import { Component } from '@angular/core';
import { AboutUs } from '../sections/about-us/about-us';
import { ContactUs } from '../sections/contact-us/contact-us';
import { HeroSlider } from '../sections/hero-slider/hero-slider';
import { ProductGrid } from '../sections/product-grid/product-grid';
import { WhyChoose } from '../sections/why-choose/why-choose';
import { Fssai } from '../shared/fssai/fssai';

/** The ids are the scroll targets used by NAV_ITEMS in core/site.ts. */
@Component({
  selector: 'app-home-page',
  imports: [HeroSlider, AboutUs, ProductGrid, WhyChoose, ContactUs, Fssai],
  template: `
    <app-hero-slider />
    <app-fssai class="strip" />
    <app-product-grid id="products" />
    <app-why-choose id="why-choose" />
    <app-about-us id="about-us" />
    <app-contact-us id="contact-us" />
  `,
  styles: `
    [id] { display: block; scroll-margin-top: var(--header-h); }
    .strip { --fssai: 38px; display: flex; justify-content: center; padding: 15px 20px; border-bottom: 1px solid var(--line); background: #fff; font-size: 1.1875rem; }
  `,
})
export class HomePage {}
