import { Component } from '@angular/core';
import { ContactInfo } from '../contact-info/contact-info';

@Component({
  selector: 'app-contact-us',
  imports: [ContactInfo],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {}
