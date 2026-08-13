export const CATEGORIES = [
  { slug: 'city-tour-jakarta', label: 'City Tour Jakarta' },
  { slug: 'wisata-alam', label: 'Wisata Alam & Outdoor' },
  { slug: 'kuliner-budaya', label: 'Kuliner & Budaya' },
  { slug: 'family-rekreasi', label: 'Family & Rekreasi' },
  { slug: 'religi', label: 'Religi & Heritage' },
  { slug: 'private-romantic', label: 'Private & Romantic' },
  { slug: 'corporate-group', label: 'Corporate & Group' },
  { slug: 'sewa-armada', label: 'Sewa Armada Saja' },
  { slug: 'airport-transfer', label: 'Airport & Antar-Jemput' },
];

export function categoryLabel(slug) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
