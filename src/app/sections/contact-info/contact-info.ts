import { Component, input } from '@angular/core';
import { SITE, whatsappLink } from '../../core/site';
import { Icon, IconName } from '../../shared/icon/icon';

@Component({
  selector: 'app-contact-info',
  imports: [Icon],
  templateUrl: './contact-info.html',
  styleUrl: './contact-info.css',
})
export class ContactInfo {
  readonly heading = input('Talk to us directly');

  protected readonly channels: { icon: IconName; label: string; value: string; href: string }[] = [
    { icon: 'whatsapp', label: 'WhatsApp', value: SITE.phone, href: whatsappLink() },
    { icon: 'phone', label: 'Phone', value: SITE.phone, href: SITE.phoneHref },
    { icon: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'instagram', label: 'Instagram', value: '@f2yspices', href: SITE.instagram },
    { icon: 'pin', label: 'Location', value: SITE.city, href: 'https://maps.google.com/?q=Indore,Madhya+Pradesh,India' },
  ];
}
