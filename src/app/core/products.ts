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
  /** Shows "Coming soon" on the card in place of the quote button. */
  comingSoon?: boolean;
}

/** The first product is the main one and comes first. */
export const PRODUCTS: readonly Product[] = [
  {
    id: 'red-chilli',
    name: 'Premium Red Chilli',
    summary:
      'Add a beautiful red colour and a delightful spicy kick to your meals. F2Y Red Chilli Powder is a versatile kitchen essential for curries, gravies, chutneys and traditional Indian recipes.',
    forms: 'Whole, powder',
    bowl: 'bowl-chilli-whole',
    bowlAlt: 'Bowl of whole dried red chillies',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    summary:
      'Give your everyday cooking a beautiful golden touch with F2Y Turmeric Powder. Its distinctive earthy flavour makes it an essential ingredient in dals, curries, vegetables and countless Indian preparations.',
    forms: 'Whole fingers, powder',
    bowl: 'bowl-turmeric',
    bowlAlt: 'Bowl of turmeric powder',
  },
  {
    id: 'coriander',
    name: 'Coriander',
    summary:
      'Enhance your favourite recipes with the warm, aromatic flavour of F2Y Coriander Powder. A versatile spice that blends beautifully into curries, vegetables, gravies and traditional homemade dishes.',
    forms: 'Whole seed, powder',
    bowl: 'bowl-coriander',
    bowlAlt: 'Bowl of whole coriander seeds',
  },
  {
    id: 'garlic-chutney',
    name: 'Lahsun Chutney',
    summary:
      'Bring a delicious depth of flavour to your kitchen with F2Y Garlic. A popular cooking ingredient that adds its signature taste and aroma to Indian curries, sauces, chutneys and everyday recipes.',
    forms: 'Ready to serve',
    bowl: 'bowl-garlic-chutney',
    bowlAlt: 'Bowl of lahsun chutney',
    comingSoon: true,
  },
];
