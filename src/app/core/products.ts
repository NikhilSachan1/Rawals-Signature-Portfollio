export type ProductId = 'red-chilli' | 'turmeric' | 'coriander' | 'garlic-chutney';

export interface Product {
  /** Also used in the quote link: /contact?product=<id> */
  id: ProductId;
  name: string;
  localName: string;
  summary: string;
  forms: string;
  packing: string;
  /** Round bowl image in public/images. */
  bowl: string;
  bowlAlt: string;
}

const SACKS = '25 kg or 50 kg sacks, or custom';

/** The first product is the main one and comes first. */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'red-chilli',
    name: 'Red Chilli',
    localName: 'Lal Mirchi',
    summary: 'Our main product. Sun-dried, cleaned and sorted by colour and heat, for rich colour and bold flavour.',
    forms: 'Whole, powder',
    packing: SACKS,
    bowl: 'bowl-chilli-whole',
    bowlAlt: 'Bowl of whole dried red chillies',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    localName: 'Haldi',
    summary: 'Golden haldi with a warm, earthy aroma.',
    forms: 'Whole fingers, powder',
    packing: SACKS,
    bowl: 'bowl-turmeric',
    bowlAlt: 'Bowl of turmeric powder',
  },
  {
    id: 'coriander',
    name: 'Coriander',
    localName: 'Dhania',
    summary: 'Clean, sieved dhania with a fresh, citrusy aroma.',
    forms: 'Whole seed, powder',
    packing: SACKS,
    bowl: 'bowl-coriander',
    bowlAlt: 'Bowl of whole coriander seeds',
  },
  {
    id: 'garlic-chutney',
    name: 'Garlic Chutney',
    localName: 'Marwadi Lahsun Chutney',
    summary: 'A Rajasthani speciality with bold garlic flavour.',
    forms: 'Ready to serve',
    packing: 'Agreed with you for each order',
    bowl: 'bowl-garlic-chutney',
    bowlAlt: 'Bowl of red garlic chutney',
  },
];
