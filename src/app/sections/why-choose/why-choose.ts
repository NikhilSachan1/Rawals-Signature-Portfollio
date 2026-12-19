import { Component } from '@angular/core';
import { Icon, IconName } from '../../shared/icon/icon';

@Component({
  selector: 'app-why-choose',
  imports: [Icon],
  templateUrl: './why-choose.html',
  styleUrl: './why-choose.css',
})
export class WhyChoose {
  protected readonly reasons: { icon: IconName; title: string; text: string }[] = [
    { icon: 'check', title: 'Quality You Can Value', text: 'We focus on offering products selected with care and attention to quality at every stage.' },
    { icon: 'rupee', title: 'Affordable Price', text: 'Enjoy value-driven pricing designed to meet the needs of individual customers and businesses.' },
    { icon: 'chat', title: 'Customer-Focused Service', text: 'We believe in clear communication, convenient ordering and building lasting customer relationships.' },
    { icon: 'pot', title: 'Real Taste. Authentic Flavour', text: 'Enjoy the familiar taste and aromatic richness that turn everyday meals into memorable experiences.' },
  ];
}
