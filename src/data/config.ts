export const RESTAURANT_CONFIG = {
  name: 'Ember & Oak',
  tagline: 'Indian & wood-fired grill kitchen',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+91XXXXXXXXXX',
  whatsappNumber: '91XXXXXXXXXX',
  email: 'hello@emberandoak.example',
  address: {
    line1: '[Street Address Placeholder]',
    line2: '[Neighbourhood, City — PIN Code]',
    full: '[Street Address Placeholder], [Neighbourhood, City — PIN Code]',
  },
  googleMapsUrl: 'https://maps.google.com/?q=Ember+and+Oak+Restaurant',
  hours: {
    display: '11:00 AM – 11:00 PM daily',
    shortDisplay: '11 AM – 11 PM daily',
    openHour: 11,
    closeHour: 23,
  },
  currency: '₹',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    x: 'https://x.com',
  },
  placeholders: {
    foundedYear: '[Year Founded]',
    chefName: '[Head Chef Name]',
    capacityNote: '[Total Seating Capacity]',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Menu', to: '/menu' },
  { label: 'Our Story', to: '/story' },
  { label: 'Spaces', to: '/spaces' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
] as const;
