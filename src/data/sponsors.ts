// Paid sponsor slots. Add a sponsor by filling an entry below, remove it when the month ends.
// Slots without an entry show "Your brand here". Never list a sponsor before they have paid.
export interface Sponsor {
  name: string;
  /** One short line, about 60 characters. */
  tagline: string;
  /** Where the slot links to. Rendered with rel="sponsored". */
  url: string;
  /** Optional small badge, for example "Open source". */
  badge?: string;
  /** Optional path of a square logo in /public/sponsors/. Falls back to the first letter of the name. */
  logo?: string;
}

/** How many regular slots the panel shows next to the top spot. */
export const sponsorSlotCount = 5;

/** The one wide top spot. Leave null while it is open. */
export const topSponsor: Sponsor | null = {
  name: 'NaukriWire',
  badge: 'Sarkari jobs',
  tagline: 'Latest government job vacancies, admit cards, results and answer keys, with last dates and official links.',
  url: 'https://naukriwire.in',
  logo: '/sponsors/naukriwire.png',
};
/** Regular slots in order. Leave empty while they are open. */
export const sponsors: Sponsor[] = [];
