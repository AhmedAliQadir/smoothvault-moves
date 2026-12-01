/**
 * Service pages (/services/<slug>/). Copy is built only from claims already on the live site
 * and the client-approved launch playbook: no prices, accreditations, guarantees or capabilities
 * the client hasn't stated. Flag anything new in docs/CLIENT_ACTION_REQUIRED.md before adding it.
 *
 * `quoteService` must match an <option> in the home page quote form.
 */
export const services = [
  {
    slug: 'home-removals',
    name: 'Home removals',
    quoteService: 'Home removals',
    image: 'home-removals',
    imageAlt: 'Removal man carrying a box out of a hallway stacked with packed boxes',
    title: 'Home Removals in England, Scotland & Wales | Smooth Vault Moves',
    description:
      'Family-run home removals for flats, terraces and family homes. Packed, loaded, strapped and unloaded room by room, fully insured. Ask for a free quote.',
    h1: 'Home removals',
    lead: 'Flats, terraces and family homes, packed, loaded and moved with care by a family-run team.',
    intro: [
      'Moving house is easier when one team looks after the whole day. We load your belongings in order, blanket-wrap and strap them for the journey, then unload room by room at the other end so you can settle in quickly.',
      'Every home move is quoted on its own, based on how much you are moving, how far, and any extras such as packing or storage, so you know the price before you book.',
    ],
    whoFor: [
      'Flats, maisonettes and terraced houses',
      'Family homes with a full load of furniture',
      'Local moves and moves between cities',
      'Anyone whose completion dates don’t line up and needs storage in between',
    ],
    includes: [
      'Padded blankets and protective covers for furniture',
      'Every load strapped and secured in the vehicle',
      'Beds, wardrobes and tables taken apart and rebuilt on request',
      'Unloading room by room at your new home',
      'Goods in transit and public liability insurance on every job',
    ],
    faqs: [
      {
        q: 'How much does a home removal cost?',
        a: 'Every move is quoted individually, based on how much you’re moving, how far, and any extras such as packing or storage. Send us the details and we’ll give you a clear price before you book.',
      },
      {
        q: 'Will you take furniture apart and put it back together?',
        a: 'Yes. Our team can dismantle beds, wardrobes and tables before the move and rebuild them in your new home. Mention it when you ask for a quote.',
      },
      {
        q: 'Do you offer a survey before quoting?',
        a: 'Yes. If your move needs one, we can book a free video or in-person survey so the quote reflects what you’re actually moving.',
      },
      {
        q: 'What if I need to cancel?',
        a: 'Cancel 7 or more days before your move and it’s free. We return your deposit in full. Full details are in our booking terms.',
      },
    ],
    related: ['packing-service', 'secure-storage', 'long-distance-removals'],
  },
  {
    slug: 'office-removals',
    name: 'Office moves',
    quoteService: 'Office moves',
    image: 'office-moves',
    imageAlt: 'Office relocation with crates on dollies and wrapped chairs',
    title: 'Office Removals & Business Relocations | Smooth Vault Moves',
    description:
      'Office moves planned around your hours: desks, IT and files relocated with as little downtime as possible. Fully insured, family-run. Request a quote.',
    h1: 'Office moves',
    lead: 'Desks, IT and files relocated with as little downtime for your business as possible.',
    intro: [
      'An office move is planned around your working hours so your team can get back to work quickly. We agree the order things leave and arrive, so each desk, cabinet and box ends up in the right place.',
      'Tell us about the size of the office, any access or parking restrictions at either end, and when you need to be up and running. We’ll ask the right questions and price the move for what it actually involves.',
    ],
    whoFor: [
      'Small offices and studios moving to new premises',
      'Businesses moving within a city or between cities',
      'Teams that need to keep downtime to a minimum',
      'Businesses that need to store furniture or files during the move',
    ],
    includes: [
      'A move planned around your hours',
      'Desks and office furniture taken apart and rebuilt on request',
      'Files, equipment and furniture wrapped, loaded and strapped securely',
      'Secure storage if your new premises aren’t ready yet',
      'Goods in transit and public liability insurance on every job',
    ],
    faqs: [
      {
        q: 'Can you move us outside office hours?',
        a: 'Tell us when you need the move to happen and we’ll plan it around your hours wherever we can. We’ll confirm the timing in your quote.',
      },
      {
        q: 'How is an office move priced?',
        a: 'Every move is quoted on its own, based on the amount of furniture and equipment, the distance, access at both ends and any extras such as packing or storage.',
      },
      {
        q: 'Do you need to see the office first?',
        a: 'For most office moves a free video or in-person survey helps us quote accurately. We’ll suggest one if it’s needed.',
      },
    ],
    related: ['packing-service', 'secure-storage', 'man-and-van'],
  },
  {
    slug: 'packing-service',
    name: 'Packing service',
    quoteService: 'Packing service',
    image: 'packing',
    imageAlt: 'Plates being wrapped in packing paper beside a lined box',
    title: 'Professional Packing Service for House Moves | Smooth Vault Moves',
    description:
      'Let our team pack for you with proper materials, fragile items wrapped one by one, or get boxes, tape and paper to pack yourself. Materials priced up front.',
    h1: 'Packing service',
    lead: 'Professional packing with proper materials, and fragile items wrapped one by one.',
    intro: [
      'Packing is often the most time-consuming part of a move. Our team can pack your whole home, just the kitchen and fragile items, or supply the boxes, tape and paper so you can pack yourself.',
      'Materials are added to your quote, so you know the cost before you book.',
    ],
    whoFor: [
      'Busy households who would rather not pack themselves',
      'Homes with lots of fragile items: glassware, china, pictures and mirrors',
      'People who want to pack themselves but need the right materials',
      'Office moves where files and equipment need packing in order',
    ],
    includes: [
      'Boxes, tape and packing paper supplied',
      'Fragile items wrapped one by one',
      'Full or partial packing: you choose the rooms',
      'Packing combined with your removal and storage if you need it',
    ],
    faqs: [
      {
        q: 'Do you supply packing materials?',
        a: 'Yes. We can pack everything for you, or supply boxes, tape and paper so you can pack yourself. Materials are added to your quote, so you know the cost before you book.',
      },
      {
        q: 'Can you pack just part of my home?',
        a: 'Yes. Many customers ask us to pack only the kitchen and fragile items and do the rest themselves. Tell us what you need when you ask for a quote.',
      },
    ],
    related: ['home-removals', 'specialist-items', 'secure-storage'],
  },
  {
    slug: 'secure-storage',
    name: 'Secure storage',
    quoteService: 'Secure storage',
    image: 'storage',
    imageAlt: 'Wooden storage containers in a clean, secure warehouse',
    title: 'Secure Storage Between Moves | Smooth Vault Moves',
    description:
      'Our own secure on-site storage, short or long term: between moves, when completion dates don’t line up, or during building work. Ask for a storage quote.',
    h1: 'Secure storage',
    lead: 'Our own secure on-site storage, for a few days or longer, between moves or during building work.',
    intro: [
      'When completion dates don’t line up, or you’re renovating, we keep your belongings safe in our own secure storage until your new home is ready. We collect, store and deliver, so you deal with one team from start to finish.',
      'Storage can be booked on its own or combined with your removal and packing. We’ll price it for the amount you need to store and for how long.',
    ],
    whoFor: [
      'Buyers and renters whose moving dates don’t line up',
      'Homeowners during renovation or building work',
      'Businesses that need to store furniture or files during a move',
      'Anyone downsizing who needs time to decide what to keep',
    ],
    includes: [
      'Our own secure on-site storage',
      'Short-term or long-term storage',
      'Collection and delivery by the same team',
      'Belongings wrapped and protected before they go into storage',
    ],
    faqs: [
      {
        q: 'How long can I store my belongings?',
        a: 'Storage can be short or long term: a few days between moves, or longer during building work. Tell us how long you expect to need it and we’ll include it in your quote.',
      },
      {
        q: 'Can I combine storage with my removal?',
        a: 'Yes. We can collect your belongings, store them, then deliver them to your new home when it’s ready.',
      },
    ],
    related: ['home-removals', 'office-removals', 'packing-service'],
  },
  {
    slug: 'man-and-van',
    name: 'Man and van',
    quoteService: 'Man and van',
    image: 'man-and-van',
    imageAlt: 'Van with rear doors open being loaded on a residential street',
    title: 'Man and Van for Small Moves & Single Items | Smooth Vault Moves',
    description:
      'One van and a crew for smaller loads, single items and student moves, often available the same day. Fully insured. Message us on WhatsApp for a quote.',
    h1: 'Man and van',
    lead: 'One van, one crew, for smaller loads, single items and student moves, often available the same day.',
    intro: [
      'Not every move needs a full removal team. Our man and van service is for smaller jobs: a studio flat, a student move, a few pieces of furniture or a single item you’ve bought.',
      'We often have same-day or next-day availability. Send us a WhatsApp with what needs moving and where, and we’ll tell you what we can do.',
    ],
    whoFor: [
      'Studio flats and small moves',
      'Student moves at the start and end of term',
      'Single items: a sofa, a wardrobe, a marketplace purchase',
      'Urgent and short-notice jobs',
    ],
    includes: [
      'One van and a crew sized for the job',
      'Furniture wrapped and strapped for the journey',
      'Same-day availability in many areas',
      'Goods in transit and public liability insurance on every job',
    ],
    faqs: [
      {
        q: 'Can you move me at short notice?',
        a: 'Often, yes. We have same-day availability in many areas. Message us on WhatsApp and we’ll tell you what we can do.',
      },
      {
        q: 'Is a man and van right for my move?',
        a: 'It suits smaller loads and single items. If you’re moving a whole house, our home removals service is usually a better fit. Tell us what you’re moving and we’ll suggest the right option.',
      },
    ],
    related: ['home-removals', 'specialist-items', 'long-distance-removals'],
  },
  {
    slug: 'long-distance-removals',
    name: 'Long-distance moves',
    quoteService: 'Long-distance move',
    image: 'long-distance',
    imageAlt: 'Removal lorry on an open road through green hills',
    title: 'Long-Distance Removals Across Great Britain | Smooth Vault Moves',
    description:
      'Moves between cities and right across England, Scotland and Wales, in one run. Packed, strapped and fully insured, with storage if your dates don’t line up.',
    h1: 'Long-distance moves',
    lead: 'Moves between cities and right across England, Scotland and Wales.',
    intro: [
      'A long-distance move takes more planning than a local one: when to load, when to arrive, and what happens if keys aren’t ready on the day. We plan the move with you and take your belongings across England, Scotland and Wales in one run.',
      'If your new home isn’t ready when you arrive, we can hold your belongings in our secure storage and deliver them when it is.',
    ],
    whoFor: [
      'Moves between cities, such as London to Manchester or Birmingham to Glasgow',
      'Moves between England, Scotland and Wales',
      'Families relocating for work or to be closer to relatives',
      'Anyone who needs storage between leaving one home and moving into the next',
    ],
    includes: [
      'One team from collection to delivery',
      'Furniture blanket-wrapped and every load strapped and secured',
      'Furniture taken apart and rebuilt on request',
      'Secure storage if your dates don’t line up',
      'Goods in transit and public liability insurance on every job',
    ],
    faqs: [
      {
        q: 'Do you move between England and Scotland?',
        a: 'Yes. We cover England, Scotland and Wales, for local moves and long-distance ones.',
      },
      {
        q: 'What happens if my new home isn’t ready when I arrive?',
        a: 'We can keep your belongings in our secure storage and deliver them when your new home is ready. Mention it when you ask for a quote.',
      },
    ],
    related: ['home-removals', 'secure-storage', 'packing-service'],
  },
  {
    slug: 'house-clearance',
    name: 'House clearance',
    quoteService: 'House clearance',
    image: 'house-clearance',
    imageAlt: 'Partly cleared living room with an armchair being carried out',
    title: 'House Clearance Service | Smooth Vault Moves',
    description:
      'Full or partial house clearances, handled respectfully and left clean and tidy, ready for the next chapter. Family-run and fully insured. Request a quote.',
    h1: 'House clearance',
    lead: 'Full or partial clearances, handled respectfully and left clean and tidy.',
    intro: [
      'Clearing a home can be a difficult job, whether it follows a bereavement, a move into care, or the end of a tenancy. Our team handles it respectfully and leaves the property cleared, swept and ready for the next chapter.',
      'Tell us what needs clearing, whether anything needs to be kept, moved or stored, and any access details. We’ll price the job for what it involves.',
    ],
    whoFor: [
      'Families clearing a relative’s home',
      'Landlords and tenants at the end of a tenancy',
      'Homeowners clearing a loft, garage or spare room',
      'Anyone who needs some items moved or stored and the rest cleared',
    ],
    includes: [
      'Full or partial clearances',
      'Items you want to keep moved to another address or into storage',
      'Property left clean and tidy',
    ],
    faqs: [
      {
        q: 'Can you move some items and clear the rest?',
        a: 'Yes. Tell us what you’d like to keep and we can move it to another address or into our secure storage as part of the same job.',
      },
    ],
    related: ['secure-storage', 'man-and-van', 'home-removals'],
  },
  {
    slug: 'specialist-items',
    name: 'Specialist items',
    quoteService: 'Specialist items',
    image: 'specialist',
    imageAlt: 'Two movers wheeling a blanket-wrapped piano through a doorway',
    title: 'Piano, Antique & Artwork Removals | Smooth Vault Moves',
    description:
      'Pianos, antiques, artwork and anything else that needs extra care, wrapped and moved by a family-run, fully insured team. Ask for a specialist quote.',
    h1: 'Specialist items',
    lead: 'Pianos, antiques, artwork and anything else that needs extra care.',
    intro: [
      'Some items need more than a blanket and a strap. Pianos, antiques, artwork, mirrors and other awkward or valuable pieces are planned for individually, wrapped properly and moved with care.',
      'Tell us what the item is, roughly how big and heavy it is, and about access at both ends, including stairs, narrow doorways and parking. We may suggest a survey before quoting.',
    ],
    whoFor: [
      'Upright pianos and other heavy instruments',
      'Antique furniture and family heirlooms',
      'Framed artwork, mirrors and glass',
      'Awkward items that need planning to get through doors and stairwells',
    ],
    includes: [
      'Items planned for individually',
      'Padded blankets and protective covers',
      'Loads strapped and secured for the journey',
      'Goods in transit and public liability insurance on every job',
    ],
    faqs: [
      {
        q: 'Can you move a piano?',
        a: 'Yes, pianos are one of the specialist items we move. Tell us the type of piano and the access at both ends so we can plan the move and quote accurately.',
      },
    ],
    related: ['home-removals', 'packing-service', 'man-and-van'],
  },
]
