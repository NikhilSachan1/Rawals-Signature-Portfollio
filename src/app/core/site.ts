export const SITE = {
  name: 'F2Y Spices',
  url: 'https://www.f2yspices.com',
  tagline: 'Every Pinch Matters',
  phone: '+91 92320 84970',
  phoneHref: 'tel:+919232084970',
  whatsapp: '919232084970',
  email: 'F2yspices@gmail.com',
  instagram: 'https://www.instagram.com/f2yspices',
  city: 'Indore, Madhya Pradesh',
  fssai: '21426850005455',
} as const;

export type NavItem = { label: string; path: string; section?: never } | { label: string; section: string; path?: never };

/** "path" items are pages, "section" items scroll to a section of the home page. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', section: 'about-us' },
  { label: 'Products', section: 'products' },
  { label: 'Why Choose F2Y', section: 'why-choose' },
  { label: 'Contact Us', section: 'contact-us' },
];

export function whatsappLink(message = 'Hello F2Y, I would like to discuss a bulk order.'): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
