/**
 * Business facts used by every generated page and by the JSON-LD.
 * Only facts already published on the live site (or confirmed by the client) belong here.
 * Anything marked TODO in docs/CLIENT_ACTION_REQUIRED.md stays out until the client confirms it.
 */
export const ORIGIN = 'https://smoothvaultmoves.co.uk'

export const business = {
  name: 'Smooth Vault Moves',
  legalName: 'Smooth Vault Moves Ltd',
  slogan: 'Moving made easy. From door to door.',
  description:
    'Family-run removals and secure storage covering England, Scotland and Wales: home and office moves, packing, man and van, long-distance moves, house clearance and specialist items.',
  phoneDisplay: '07824 101373',
  phoneE164: '+447824101373',
  whatsapp: '447824101373',
  email: 'hello@smoothvaultmoves.co.uk',
  hoursText: 'Mon–Fri, 9am–6pm',
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  nations: ['England', 'Scotland', 'Wales'],
  // Cities named on the live site. Teams/coverage in each must be confirmed by the client
  // before location pages are published (docs/CLIENT_ACTION_REQUIRED.md).
  cities: ['London', 'Birmingham', 'Manchester', 'Sheffield', 'Nottingham', 'Glasgow', 'Edinburgh'],
  // Official profile URLs (Google Business Profile, Trustpilot, Facebook...). Add only verified, live profiles.
  sameAs: [],
  logo: `${ORIGIN}/brand/icon-512.png`,
  image: `${ORIGIN}/og-image.png`,
}

export const waLink = (text) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
