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
export const topSponsor: Sponsor | null = null;
/** Regular slots in order. Use null to keep a slot open between two sponsors. */
export const sponsors: (Sponsor | null)[] = [
  null,
  null,
  {
    name: 'NaukriWire',
    tagline: 'Government job vacancies, admit cards and results.',
    url: 'https://naukriwire.in',
    logo: '/sponsors/naukriwire.png',
  },
];
