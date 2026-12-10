export interface AttractionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  isPlaceholderImage: boolean;
  placeholderDetails: {
    price: string;
    duration: string;
    notes: string;
  };
  enquiryTopic: 'General' | 'Group' | 'School Trip' | 'Birthday' | 'Picnic';
  spanClass?: string;
}

export interface PricingCardItem {
  id: string;
  title: string;
  priceLabel: string;
  unitLabel: string;
  summary: string;
  includedPlaceholder: string[];
  enquiryType: 'General' | 'Group' | 'School Trip' | 'Birthday' | 'Picnic';
  featured?: boolean;
}

export interface GroupPackageItem {
  id: string;
  title: string;
  audience: string;
  priceLabel: string;
  highlights: string[];
  enquiryType: 'Group' | 'School Trip' | 'Birthday' | 'Picnic';
}

export interface ReviewItem {
  id: string;
  category: string;
  quote: string;
  reviewerName: string;
  sourceLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  src: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export const SITE_CONFIG = {
  brand: {
    name: 'EOD Subhash Park',
    shortTagline: 'A green escape in Civil Lines, Agra',
    // TODO: Replace with your live custom domain once deployed
    siteUrlPlaceholder: 'https://eodsubhashpark.example',
  },
  contact: {
    addressLine: 'Panchkuian, Civil Lines, Agra, Uttar Pradesh 282003',
    addressShort: 'Panchkuian, Civil Lines, Agra',
    phoneDisplay: '+91 99101 75472',
    phoneHref: 'tel:+919910175472',
    whatsappNumber: '919910175472',
    // TODO: Replace with verified Google Maps place link and Google Reviews URL
    googleMapsPlaceUrl:
      'https://www.google.com/maps/search/?api=1&query=EOD+Subhash+Park+Panchkuian+Civil+Lines+Agra+282003',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=EOD+Subhash+Park+Panchkuian+Civil+Lines+Agra+282003',
    instagramUrl: 'https://www.instagram.com/eod_subhashpark',
    instagramHandle: '@eod_subhashpark',
  },
  hours: {
    daysLabel: 'Monday to Sunday',
    displayLabel: '11:00 AM – 8:00 PM',
    openHour24: 11,
    openMinute: 0,
    closeHour24: 20,
    closeMinute: 0,
    timezone: 'Asia/Kolkata',
    // TODO: Confirm seasonal timings with the park
    seasonalNote: 'Confirm seasonal timings with the park',
    weeklyTable: [
      { day: 'Monday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Tuesday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Wednesday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Thursday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Friday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Saturday', hours: '11:00 AM – 8:00 PM' },
      { day: 'Sunday', hours: '11:00 AM – 8:00 PM' },
    ],
  },
  rating: {
    score: 4.4,
    reviewCount: 554,
    scoreLabel: '4.4 Google Rating',
    countLabel: '554 Reviews',
  },
  integrations: {
    // TODO: Paste your Google Apps Script Web App URL to save enquiries to Google Sheets
    enquiryWebhookUrl: '',
  },
  gameRewards: {
    // Owner flag (default OFF): Set enabled to true and customize note when adding a real park reward
    enabled: false,
    title: 'Park Reward',
    description: 'TODO: Add verified in-park offer details here when enabled.',
  },
  hero: {
    eyebrow: 'Panchkuian, Civil Lines · Agra',
    headlineLead: 'Slow down.',
    headlineItalic: 'Play outside.',
    subtext:
      'A refreshed green retreat right in the heart of Agra — with calm boating on the water, shaded gardens, an active children’s play area, and reasonably priced bites for unhurried family afternoons.',
    heroImage: '/src/assets/images/hero_subhash_park_lake_1796901412148.jpg',
    heroImageAlt: 'Sunlit green lawns and boating pond at EOD Subhash Park (illustrative photo)',
    heroImageIsPlaceholder: true,
  },
  parkIntro: {
    eyebrow: '01 · The Park',
    title: 'A quiet breath of green in the middle of the city',
    lead: 'Visitors come to EOD Subhash Park for something surprisingly rare in town: spotless pathways, dense greenery, and a spring-like calm after a recent makeover.',
    paragraphs: [
      'Whether you arrive with kids eager for the swings and slides, friends looking for a paddle out on the water, or elders seeking an easy shaded bench, the park feels unhurried and thoughtfully kept.',
      'Inside the grounds, families appreciate well-maintained lawns, tidy seating corners, and a food area known for good options at reasonable prices — making it easy to spend a relaxed afternoon outdoors.',
    ],
    themes: [
      {
        title: 'Freshly Refreshed Grounds',
        detail: 'Well-managed pathways and renewed landscaping noted by recent visitors.',
      },
      {
        title: 'Impressive Cleanliness',
        detail: 'Consistently praised for tidy lawns, clean seating, and peaceful upkeep.',
      },
      {
        title: 'Spring-Like Greenery',
        detail: 'Mature shade trees and garden borders create a refreshing city escape.',
      },
      {
        title: 'Family-First Atmosphere',
        detail: 'Boating, a children’s play area, and reasonable food options in one place.',
      },
    ],
  },
  attractions: [
    {
      id: 'boating',
      title: 'Boating Inside the Park',
      subtitle: 'On the water',
      description:
        'A visitor favourite — glide across calm water right inside the park grounds for an unhurried change of pace with family or friends.',
      image: '/src/assets/images/attraction_park_boating_1796901411080.jpg',
      imageAlt: 'Pedal boats resting on calm green water (illustrative photo)',
      isPlaceholderImage: true,
      placeholderDetails: {
        price: '₹XX per ride (Confirm with park)',
        duration: 'XX mins per session (Confirm with park)',
        notes: 'Ticket counter available inside · Confirm boat types, weight limits & rules at counter',
      },
      enquiryTopic: 'General',
      spanClass: 'md:col-span-7',
    },
    {
      id: 'play-area',
      title: 'Children’s Play Area',
      subtitle: 'For young explorers',
      description:
        'A dedicated outdoor zone where kids can climb, swing, and burn energy amidst fresh air and soft greenery while parents relax nearby.',
      image: '/src/assets/images/attraction_play_area_1796901413238.jpg',
      imageAlt: 'Colorful outdoor swings and slides shaded by trees (illustrative photo)',
      isPlaceholderImage: true,
      placeholderDetails: {
        price: 'Included / Separate ticket — Confirm with park',
        duration: 'Open during park hours (11:00 AM – 8:00 PM)',
        notes: 'Children should be accompanied by an adult · Confirm age recommendations with park',
      },
      enquiryTopic: 'Birthday',
      spanClass: 'md:col-span-5',
    },
    {
      id: 'gardens',
      title: 'Gardens & Shaded Walks',
      subtitle: 'Green lawns',
      description:
        'Clean, well-tended pathways lined with vibrant blooms and canopy shade — ideal for unhurried conversation, photos, and quiet moments.',
      image: '/src/assets/images/attraction_gardens_greenery_1796901412539.jpg',
      imageAlt: 'Stone garden pathway bordered by marigold flowers and shade trees (illustrative photo)',
      isPlaceholderImage: true,
      placeholderDetails: {
        price: 'Park entry ticket — ₹XX (Confirm with park)',
        duration: 'Open 11:00 AM – 8:00 PM daily',
        notes: 'Please stay on walkways and help keep flower beds undisturbed',
      },
      enquiryTopic: 'Picnic',
      spanClass: 'md:col-span-5',
    },
    {
      id: 'food-corner',
      title: 'Food Corner',
      subtitle: 'Refreshments',
      description:
        'Good food options right inside the park at prices visitors note are quite reasonable compared to other city spots.',
      image: '/src/assets/images/attraction_food_corner_1796901415272.jpg',
      imageAlt: 'Outdoor park refreshment kiosk and wooden picnic tables (illustrative photo)',
      isPlaceholderImage: true,
      placeholderDetails: {
        price: 'Menu items priced individually · Confirm current menu with park',
        duration: 'Available during park hours (Confirm kitchen timings)',
        notes: 'Use nearby bins for wrappers and cups to keep the lawns spotless',
      },
      enquiryTopic: 'Group',
      spanClass: 'md:col-span-7',
    },
  ] as AttractionItem[],
  pricing: [
    {
      id: 'entry',
      title: 'Park Entry Ticket',
      priceLabel: '₹XX',
      unitLabel: 'per person · Confirm with park',
      summary: 'Access to the landscaped gardens, walking paths, and general park grounds.',
      includedPlaceholder: [
        'Full-day access within 11:00 AM – 8:00 PM (confirm re-entry policy)',
        'Gardens, shaded benches & lawns',
        'Ticket counter located at entrance (confirm child age exemptions)',
      ],
      enquiryType: 'General',
    },
    {
      id: 'boating',
      title: 'Boating Session',
      priceLabel: '₹XX',
      unitLabel: 'per boat / rider · Confirm with park',
      summary: 'Calm boating experience inside the park pond — priced separately at the park counter.',
      includedPlaceholder: [
        'Timed boating round (duration to be confirmed with park)',
        'Seating capacity varies by boat (confirm at counter)',
        'Subject to weather and maintenance schedules',
      ],
      enquiryType: 'General',
      featured: true,
    },
    {
      id: 'group-school',
      title: 'School & Group Visits',
      priceLabel: 'Custom',
      unitLabel: 'group quote · Confirm with park',
      summary: 'Coordinated daytime slots for school outings, student groups, and large family gatherings.',
      includedPlaceholder: [
        'Group entry coordination (confirm minimum headcount)',
        'Optional boating or refreshment arrangements (placeholder)',
        'Dedicated entry timing check with park staff',
      ],
      enquiryType: 'School Trip',
    },
    {
      id: 'birthday-picnic',
      title: 'Birthdays & Picnics',
      priceLabel: 'Custom',
      unitLabel: 'enquiry only · Confirm with park',
      summary: 'Plan an outdoor birthday celebration or family picnic surrounded by greenery.',
      includedPlaceholder: [
        'Lawn space & seating inquiry (confirm availability & rules)',
        'Food & refreshment coordination (confirm outside food policy)',
        'Play area & boating add-on enquiries',
      ],
      enquiryType: 'Birthday',
    },
  ] as PricingCardItem[],
  groupPackages: [
    {
      id: 'school-outing',
      title: 'School Day Outing',
      audience: 'Schools & Student Groups',
      priceLabel: 'Rates on enquiry (Confirm with park)',
      highlights: [
        'Weekday daytime arrival from 11:00 AM onward (confirm group slots)',
        'Open lawns for supervised outdoor time & play area access',
        'Optional group boating & refreshment enquiry (placeholder)',
      ],
      enquiryType: 'School Trip',
    },
    {
      id: 'birthday-lawn',
      title: 'Garden Birthday Gathering',
      audience: 'Kids & Family Celebrations',
      priceLabel: 'Custom setup (Confirm with park)',
      highlights: [
        'Close to the children’s play area & gardens (confirm reserved space)',
        'In-park food corner options or catering rules (confirm with park)',
        'Flexible afternoon or early evening timing',
      ],
      enquiryType: 'Birthday',
    },
    {
      id: 'family-picnic',
      title: 'Weekend Family Picnic',
      audience: 'Extended Families & Friends',
      priceLabel: 'Standard entry + extras (Confirm with park)',
      highlights: [
        'Shaded garden lawns and breezy afternoon seating',
        'Easy mix of boating, snacks, and unhurried conversation',
        'Call or WhatsApp ahead for larger groups (15+ people)',
      ],
      enquiryType: 'Picnic',
    },
  ] as GroupPackageItem[],
  visitorGuide: {
    gettingHere: {
      title: 'Getting Here',
      items: [
        {
          label: 'Address',
          value: 'Panchkuian, Civil Lines, Agra, Uttar Pradesh 282003',
        },
        {
          label: 'Nearest Landmark (Placeholder)',
          value: 'Panchkuian Crossing / Civil Lines area — confirm exact gate approach via map',
        },
        {
          label: 'Parking (Placeholder)',
          value: 'Confirm two-wheeler and four-wheeler parking availability & fees with the park',
        },
        {
          label: 'Getting Around',
          value: 'Auto-rickshaws, cabs, and local transport serve Panchkuian & Civil Lines regularly',
        },
      ],
    },
    rulesAndSafety: {
      title: 'Rules & Safety (Confirm with park)',
      items: [
        'Children should be accompanied and supervised by an adult in the play area and near water (confirm park guidelines).',
        'Please follow all staff instructions at the boating counter before boarding and while on the water (confirm with park).',
        'Outside food, plastic, or decoration policies for parties should be confirmed with the park in advance (placeholder).',
        'Pets, bicycles, or camera/drone rules are subject to park management policy (confirm with park).',
      ],
    },
    whatToBring: {
      title: 'What to Bring',
      items: [
        'Refillable water bottles (stay hydrated in warmer months)',
        'Sun caps, sunglasses, and sunscreen for afternoon visits',
        'Wet wipes or tissues for kids after the play area and snacks',
        'Small cash alongside UPI for ticket counters and quick refreshments',
      ],
    },
    goodToKnow: {
      title: 'Good to Know',
      items: [
        'Opening hours are 11:00 AM to 8:00 PM daily (confirm seasonal adjustments directly with the park).',
        'Entry and boating are ticketed at the park counters — confirm current rates before visiting.',
        'Late afternoon generally offers softer sunlight and cooler temperatures for walking and boating.',
        'For groups of 15 or more, message on WhatsApp beforehand so staff can guide you.',
      ],
    },
  },
  cleanParkPledge: {
    eyebrow: '08 · Keep It Beautiful',
    title: 'Leave it greener than you found it',
    subtitle:
      'Visitors love how clean and peaceful EOD Subhash Park feels today. Help keep the gardens, lawns, and water welcoming for the next family.',
    cards: [
      {
        id: 'bins',
        title: 'Use the bins',
        description: 'Drop cups, plates, and tissues in the park bins dotted along the walkways.',
      },
      {
        id: 'carry-out',
        title: 'Carry out your wrappers',
        description: 'Keep a small pouch for snack wrappers if a bin is a few steps away.',
      },
      {
        id: 'respect-plants',
        title: 'Respect the plants',
        description: 'Admire the flower beds from the stone paths and leave blooms for everyone to enjoy.',
      },
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      category: 'Cleanliness & Atmosphere',
      quote:
        'A very nice and well-maintained park. The cleanliness is impressive, and the greenery and spring-like atmosphere make it a pleasant place to spend time. The park is well managed, with a peaceful and refreshing environment.',
      reviewerName: 'Google Reviewer', // TODO: Add verified reviewer name or keep anonymous
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-2',
      category: 'Family & Food',
      quote:
        'The food options are also good, and the prices are quite reasonable compared to other places. Overall, it is a clean, beautiful, and family-friendly place that is worth visiting.',
      reviewerName: 'Google Reviewer', // TODO: Add verified reviewer name or keep anonymous
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-3',
      category: 'Kids & Greenery',
      quote:
        'This park is a fantastic place to visit and spend some relaxing moments. The greenery, cleanliness, and the children’s play area are all excellent.',
      reviewerName: 'Google Reviewer', // TODO: Add verified reviewer name or keep anonymous
      sourceLabel: 'Google Review',
    },
    {
      id: 'rev-4',
      category: 'Boating',
      quote: 'Plus point is they have Boating available inside the park !',
      reviewerName: 'Google Reviewer', // TODO: Add verified reviewer name or keep anonymous
      sourceLabel: 'Google Review',
    },
  ] as ReviewItem[],
  gallery: [
    {
      id: 'gal-1',
      title: 'Afternoon Boating Pond',
      caption: 'Calm water & boats inside the park · Illustrative photo (replace with park photo)',
      aspect: 'landscape',
      src: '/src/assets/images/hero_subhash_park_lake_1796901412148.jpg',
      isPlaceholder: true,
    },
    {
      id: 'gal-2',
      title: 'Children’s Play Zone',
      caption: 'Swings and slides shaded by trees · Illustrative photo (replace with park photo)',
      aspect: 'square',
      src: '/src/assets/images/attraction_play_area_1796901413238.jpg',
      isPlaceholder: true,
    },
    {
      id: 'gal-3',
      title: 'Pedal Boats at the Jetty',
      caption: 'Ready for a relaxed family round · Illustrative photo (replace with park photo)',
      aspect: 'landscape',
      src: '/src/assets/images/attraction_park_boating_1796901411080.jpg',
      isPlaceholder: true,
    },
    {
      id: 'gal-4',
      title: 'Garden Walkways',
      caption: 'Seasonal flowers and stone paths · Illustrative photo (replace with park photo)',
      aspect: 'portrait',
      src: '/src/assets/images/attraction_gardens_greenery_1796901412539.jpg',
      isPlaceholder: true,
    },
    {
      id: 'gal-5',
      title: 'Park Refreshment Corner',
      caption: 'Light snacks & cool drinks · Illustrative photo (replace with park photo)',
      aspect: 'landscape',
      src: '/src/assets/images/attraction_food_corner_1796901415272.jpg',
      isPlaceholder: true,
    },
    {
      id: 'gal-6',
      title: 'Evening Lawn Glow',
      caption: 'Photo slot ready — add your real sunset photo of EOD Subhash Park in site.ts',
      aspect: 'square',
      src: '',
      isPlaceholder: true,
    },
  ] as GalleryItem[],
  faqs: [
    {
      id: 'faq-timings',
      question: 'What are the opening hours of EOD Subhash Park?',
      answer:
        'The park is open Monday to Sunday from 11:00 AM to 8:00 PM. Please confirm any seasonal or public holiday timing updates directly with the park on +91 99101 75472.',
    },
    {
      id: 'faq-tickets',
      question: 'What are the entry ticket prices?',
      answer:
        'Entry is ticketed at the park counter (Placeholder: ₹XX per person — please confirm current adult and child rates directly with the park before your visit).',
      isPlaceholder: true,
    },
    {
      id: 'faq-boating',
      question: 'Is boating available inside the park and how much does it cost?',
      answer:
        'Yes, boating is available inside the park. Boating ticket prices, ride durations, and boat availability are handled at the counter (Placeholder: ₹XX — confirm with the park).',
      isPlaceholder: true,
    },
    {
      id: 'faq-play-area',
      question: 'Is there a children’s play area?',
      answer:
        'Yes, EOD Subhash Park has an outdoor children’s play area with swings and slides surrounded by greenery. Please supervise young children at all times.',
    },
    {
      id: 'faq-food',
      question: 'Are food and drinks available inside?',
      answer:
        'Yes, visitors note good food options inside the park at reasonable prices. Confirm exact menu items and counter timings at the park.',
    },
    {
      id: 'faq-parking',
      question: 'Is parking available near Panchkuian, Civil Lines?',
      answer:
        'Placeholder: Two-wheeler and four-wheeler parking arrangements and charges should be confirmed directly with the park before arriving.',
      isPlaceholder: true,
    },
    {
      id: 'faq-groups',
      question: 'Can we book for school trips, birthdays, or family picnics?',
      answer:
        'Yes — use our enquiry form or WhatsApp button to share your preferred date and group size so the park team can confirm availability, space rules, and group pricing.',
    },
    {
      id: 'faq-rules',
      question: 'What park rules should visitors keep in mind?',
      answer:
        'Placeholder: Keep the park clean using bins, accompany children in the play area, follow staff guidance during boating, and confirm outside food or camera rules directly with the park.',
      isPlaceholder: true,
    },
    {
      id: 'faq-cancellations',
      question: 'What is the cancellation or reschedule policy for group enquiries?',
      answer:
        'Placeholder: Group booking confirmation, advance deposits (if any), and weather or reschedule terms should be confirmed directly with the park at the time of booking.',
      isPlaceholder: true,
    },
    {
      id: 'faq-contact',
      question: 'How can I contact EOD Subhash Park quickly?',
      answer:
        'You can call or WhatsApp +91 99101 75472, or visit Panchkuian, Civil Lines, Agra, Uttar Pradesh 282003 between 11:00 AM and 8:00 PM.',
    },
  ] as FaqItem[],
};
