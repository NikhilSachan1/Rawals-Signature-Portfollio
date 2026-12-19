import { Component } from '@angular/core';
import { Fssai } from '../../shared/fssai/fssai';
import { ContactInfo } from '../contact-info/contact-info';

@Component({
  selector: 'app-contact-us',
  imports: [ContactInfo, Fssai],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {}
