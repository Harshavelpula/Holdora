/**
 * Central site settings. Replace the empty strings with verified details.
 * Links are only rendered when a value is set, so the site never shows broken links.
 */
export const site = {
  name: 'HOLDORA',
  tagline: 'Wear Your Identity.',
  finalStatement: 'HOLDORA — Wear Your Identity. Create Your Style.',
  description:
    'HOLDORA transforms ordinary ID card holders into stylish, creative and innovative everyday accessories through modern product design and 3D printing technology.',
  url: '', // e.g. https://www.holdora.com — used for social share links (falls back to current page)
  contact: {
    phone: '', // e.g. +91 00000 00000
    email: '', // e.g. hello@example.com
    instagram: '', // full URL, e.g. https://instagram.com/yourhandle
    whatsapp: '', // digits with country code, e.g. 911234567890
  },
};

export const contactLinks = {
  tel: site.contact.phone ? `tel:${site.contact.phone.replace(/\s+/g, '')}` : '',
  mailto: site.contact.email ? `mailto:${site.contact.email}` : '',
  whatsapp: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}` : '',
  instagram: site.contact.instagram,
};
