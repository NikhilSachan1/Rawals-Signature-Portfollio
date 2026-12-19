export type ProductId = 'red-chilli' | 'turmeric' | 'coriander' | 'garlic-chutney';

export interface Product {
  /** Also used in the quote link: /contact?product=<id> */
  id: ProductId;
  name: string;
  summary: string;
  forms: string;
  /** Round bowl image in public/images. */
  bowl: string;
  bowlAlt: string;
}

/** The first product is the main one and comes first. */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'red-chilli',
    name: 'Premium Red Chilli',
    summary: 'Our main product. Sun-dried, cleaned and sorted by colour and heat, for rich colour and bold flavour.',
    forms: 'Whole, powder',
    bowl: 'bowl-chilli-whole',
    bowlAlt: 'Bowl of whole dried red chillies',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    summary: 'Golden turmeric with a warm, earthy aroma.',
    forms: 'Whole fingers, powder',
    bowl: 'bowl-turmeric',
    bowlAlt: 'Bowl of turmeric powder',
  },
  {
    id: 'coriander',
    name: 'Coriander',
    summary: 'Clean, sieved coriander with a fresh, citrusy aroma.',
    forms: 'Whole seed, powder',
    bowl: 'bowl-coriander',
    bowlAlt: 'Bowl of whole coriander seeds',
  },
  {
    id: 'garlic-chutney',
    name: 'Lahsun Chutney',
    summary: 'A Rajasthani speciality with bold garlic flavour.',
    forms: 'Ready to serve',
    bowl: 'bowl-garlic-chutney',
    bowlAlt: 'Bowl of lahsun chutney',
  },
];
