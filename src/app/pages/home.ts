import { Component } from '@angular/core';
import { AboutUs } from '../sections/about-us/about-us';
import { ContactUs } from '../sections/contact-us/contact-us';
import { HeroSlider } from '../sections/hero-slider/hero-slider';
import { ProductGrid } from '../sections/product-grid/product-grid';
import { WhyChoose } from '../sections/why-choose/why-choose';

/** The ids are the scroll targets used by NAV_ITEMS in core/site.ts. */
@Component({
  selector: 'app-home-page',
  imports: [HeroSlider, AboutUs, ProductGrid, WhyChoose, ContactUs],
  template: `
    <app-hero-slider />
    <app-about-us id="about-us" />
    <app-product-grid id="products" />
    <app-why-choose id="why-choose" />
    <app-contact-us id="contact-us" />
  `,
  styles: `[id] { display: block; scroll-margin-top: var(--header-h); }`,
})
export class HomePage {}
