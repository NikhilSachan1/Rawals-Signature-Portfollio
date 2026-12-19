import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappLink } from '../../core/site';
import { Icon } from '../../shared/icon/icon';
import { Photo } from '../../shared/photo/photo';
import { ContactInfo } from '../contact-info/contact-info';

@Component({
  selector: 'app-contact-us',
  imports: [RouterLink, Icon, Photo, ContactInfo],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {
  protected readonly whatsapp = whatsappLink();
}
