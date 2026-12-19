import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'F2Y Spices | Bulk Red Chilli Supplier in Indore',
    data: {
      description:
        'Bulk supplier of red chilli, turmeric, coriander and lahsun chutney, sourced directly from farms. For wholesalers, spice brands, restaurants and distributors. Indore, India.',
    },
    loadComponent: () => import('./pages/home').then((m) => m.HomePage),
  },
  {
    path: 'contact',
    title: 'Request a Bulk Quote | F2Y Spices',
    data: { description: 'Ask for bulk rates on red chilli, turmeric, coriander or lahsun chutney by WhatsApp, phone or email. +91 92320 84970.' },
    loadComponent: () => import('./pages/contact').then((m) => m.ContactPage),
  },
  // Any other address opens the home page.
  { path: '**', redirectTo: '' },
];
