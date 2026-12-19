import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'F2Y Spices | Bulk Red Chilli & Spices Supplier in Indore',
    data: {
      description:
        'F2Y Spices supplies red chilli, turmeric and coriander in bulk from Indore, direct from farms. Ask for wholesale rates on WhatsApp.',
    },
    loadComponent: () => import('./pages/home').then((m) => m.HomePage),
  },
  {
    path: 'contact',
    title: 'Contact F2Y Spices | Wholesale Spice Rates, Indore',
    data: { description: 'Contact F2Y Spices in Indore for wholesale rates on red chilli, turmeric and coriander. Call or WhatsApp +91 92320 84970.' },
    loadComponent: () => import('./pages/contact').then((m) => m.ContactPage),
  },
  // Any other address opens the home page.
  { path: '**', redirectTo: '' },
];
