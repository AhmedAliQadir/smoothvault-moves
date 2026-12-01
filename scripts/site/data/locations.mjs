/**
 * Location landing pages. ALL ARE DRAFTS (`published: false`) until the client confirms, for each city:
 *   1. that the business really serves it (and whether a crew is based there),
 *   2. the towns/areas actually covered (`areas`, currently empty),
 *   3. that the local notes below are accurate (each marked for fact-check).
 * Drafts are written to drafts/locations/ (never into site/), carry noindex and stay out of the sitemap.
 * To publish a city: fill `areas`, have the notes checked, set `published: true`, run `npm run site:build`.
 *
 * Wording rule: a location page describes a service area, never a staffed branch or office,
 * unless the client confirms a real base there (docs/LOCAL_SEO_STRATEGY.md).
 */
export const locations = [
  {
    slug: 'london',
    city: 'London',
    nation: 'England',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within London, into London, or out to anywhere in England, Scotland and Wales.',
    notes: [
      {
        h: 'Parking and loading',
        p: 'Many London streets are in controlled parking zones. If there is no off-street space at either address, a parking bay suspension is usually booked through the local borough council, often several working days ahead. We can tell you what space the vehicle needs. [FACT-CHECK]',
      },
      {
        h: 'Flats and lifts',
        p: 'If you live in a block with a lift or a managed loading area, ask the building manager whether it needs booking for moving day, and whether there are set hours for moves.',
      },
      {
        h: 'Moving out of London',
        p: 'For moves to other cities, a long-distance move in one run, or storage while you wait for keys, often works better than several trips.',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves do house removals in London?',
        a: 'Yes. We carry out home removals, office moves and man and van jobs in London, and long-distance moves from London to anywhere in England, Scotland and Wales. Message us with your postcodes for a quote.',
      },
    ],
  },
  {
    slug: 'birmingham',
    city: 'Birmingham',
    nation: 'England',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Birmingham and the West Midlands, or between Birmingham and anywhere in Great Britain.',
    notes: [
      {
        h: 'City-centre apartments',
        p: 'Apartment buildings in the city centre often have loading bays or lifts that must be booked with the building management. Check before moving day and tell us any time slots you’re given.',
      },
      {
        h: 'Student moves',
        p: 'Birmingham has several universities, so the start and end of term are busy. Our man and van service suits student moves; book early for those weeks. [FACT-CHECK: term dates]',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves do house removals in Birmingham?',
        a: 'Yes. We carry out home removals, office moves and man and van jobs in Birmingham, and long-distance moves to anywhere in England, Scotland and Wales. Message us with your postcodes for a quote.',
      },
    ],
  },
  {
    slug: 'manchester',
    city: 'Manchester',
    nation: 'England',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Manchester and Greater Manchester, or between Manchester and anywhere in Great Britain.',
    notes: [
      {
        h: 'City-centre flats',
        p: 'For city-centre flats, check with your building whether the lift or loading area needs booking, and whether moves are limited to certain hours.',
      },
      {
        h: 'Terraced streets',
        p: 'Narrow terraced streets can make parking a large vehicle difficult. Tell us about the street when you ask for a quote so we send the right vehicle.',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves do office removals in Manchester?',
        a: 'Yes. We plan office moves around your working hours to keep downtime low. Tell us about the office and the new premises for a quote.',
      },
    ],
  },
  {
    slug: 'sheffield',
    city: 'Sheffield',
    nation: 'England',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Sheffield and South Yorkshire, or between Sheffield and anywhere in Great Britain.',
    notes: [
      {
        h: 'Steep streets and access',
        p: 'Sheffield is a hilly city, and some streets are steep or narrow. Let us know about steps, slopes or a long carry from the road to the door so we can plan the crew and time needed.',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves cover Sheffield?',
        a: 'Yes. We carry out home removals, man and van jobs and long-distance moves for customers in Sheffield. Message us with your postcodes for a quote.',
      },
    ],
  },
  {
    slug: 'nottingham',
    city: 'Nottingham',
    nation: 'England',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Nottingham and Nottinghamshire, or between Nottingham and anywhere in Great Britain.',
    notes: [
      {
        h: 'Student moves',
        p: 'Nottingham has two universities, so the start and end of the academic year are busy for smaller moves. Our man and van service is designed for these jobs. [FACT-CHECK]',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves offer man and van in Nottingham?',
        a: 'Yes. Our man and van service covers smaller loads, single items and student moves, often with same-day availability. Message us on WhatsApp with the details.',
      },
    ],
  },
  {
    slug: 'glasgow',
    city: 'Glasgow',
    nation: 'Scotland',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Glasgow, across Scotland, or between Scotland and England or Wales.',
    notes: [
      {
        h: 'Tenement flats',
        p: 'Many Glasgow homes are tenement flats on shared stairs, often without a lift. Tell us which floor you are on at each end and about the close and stairwell, so we plan enough time and crew.',
      },
      {
        h: 'Low Emission Zone',
        p: 'Glasgow city centre has a Low Emission Zone. It affects which vehicles can enter, not your move booking, but it is worth knowing if you are hiring a van yourself. [FACT-CHECK]',
      },
      {
        h: 'Scottish date of entry',
        p: 'When you buy in Scotland, the date of entry is agreed in the missives. If it doesn’t match the date you leave your current home, our secure storage can bridge the gap. [FACT-CHECK]',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves move people from Glasgow to England?',
        a: 'Yes. We do long-distance moves between Scotland, England and Wales in one run, with storage if your dates don’t line up.',
      },
    ],
  },
  {
    slug: 'edinburgh',
    city: 'Edinburgh',
    nation: 'Scotland',
    published: false,
    areas: [],
    intro:
      'We carry out home removals, office moves, man and van jobs and storage for customers moving within Edinburgh and the Lothians, across Scotland, or between Scotland and England or Wales.',
    notes: [
      {
        h: 'Tenements and narrow streets',
        p: 'Old Town and New Town flats often have steep common stairs and limited parking outside. Tell us about stairs, floor level and parking at both addresses when you ask for a quote.',
      },
      {
        h: 'August',
        p: 'Streets in the city centre are much busier during the festivals in August. If you can, avoid moving in the centre during festival weeks, or tell us early so we can plan around it. [FACT-CHECK]',
      },
      {
        h: 'Low Emission Zone',
        p: 'Edinburgh city centre has a Low Emission Zone, which matters if you are hiring a vehicle yourself. [FACT-CHECK]',
      },
    ],
    faqs: [
      {
        q: 'Do Smooth Vault Moves do removals in Edinburgh?',
        a: 'Yes. We carry out home removals, office moves and man and van jobs in Edinburgh, and long-distance moves across Scotland, England and Wales.',
      },
    ],
  },
]
