export interface PropertySlide {
  src: string;
  srcSet: string;
}

export interface PropertyFloorPlan {
  label: string;
  src: string;
}

export interface PropertyItem {
  slug: string;
  aliases?: string[];
  categorySlug: 'ongoing' | 'upcoming' | 'completed';
  badge: string;
  isNewLaunch?: boolean;
  rooms: string;
  sqft: string;
  location: string;
  name: string;
  price: string;
  sublabel: string;
  scale: string;
  handover: string;
  rera?: string;
  /** Carpet area as registered with TG-RERA, e.g. '1,850 – 2,100 sq ft' (to be supplied by the client). */
  carpetArea?: string;
  /** RERA completion / possession date, e.g. 'Dec 2027' (to be supplied by the client). */
  reraCompletion?: string;
  overview: string;
  highlights: string[];
  mapUrl?: string;
  slides: PropertySlide[];
  floorPlans?: PropertyFloorPlan[];
}

const s = (path: string): PropertySlide => ({
  src: path,
  srcSet: `${path} 1200w`,
});

export const PROPERTIES_DATA: PropertyItem[] = [
  {
    slug: 'saanvi-altius',
    aliases: ['saanvi-altis-lts'],
    categorySlug: 'ongoing',
    badge: 'Ongoing · New Launch',
    isNewLaunch: true,
    rooms: '3 BHK · 88 homes',
    sqft: '2,440 – 2,800 sq ft',
    location: 'Kokapet, Hyderabad',
    name: 'Saanvi Altius',
    price: 'Kokapet',
    sublabel: 'Ongoing · New Launch · 88 homes',
    scale: '4,547 sq yds · 88 Gated 3 BHK Residences',
    handover: 'Ongoing · New Launch',
    rera: 'TG-RERA: P02400010511',
    overview:
      'Saanvi Altius is our flagship gated residential community in Kokapet, Hyderabad. Spread across 4,547 sq yds and rising 11 Floors, it offers 88 spacious East & West-facing 3 BHK luxury apartments (2,440 – 2,800 sq ft) designed by Design G Architects—complete with swimming pool, party lawn, covered deck, and rapid access to the Financial District & Neopolis.',
    highlights: [
      'TG-RERA: P02400010511',
      '2,440 – 2,800 sq ft 3 BHK',
      'Swimming Pool & Party Lawn',
      '100% Vaastu · East & West',
      'Kokapet Prime Corridor',
    ],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Saanvi+Altius+Kokapet+Hyderabad',
    slides: [
      s('/images/saanvi/projects/saanvi-altius/card-01.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-02.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-03.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-04.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-05.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-06.webp'),
    ],
  },
  {
    slug: 'saanvi-avigna-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 10 homes',
    sqft: '1,682 sq ft',
    location: 'Manchirevula, Narsingi',
    name: 'Saanvi Avigna Homes',
    price: 'Manchirevula',
    sublabel: 'Ongoing · 10 homes',
    scale: 'Standalone Boutique Enclave · 10 Exclusive 3 BHK Homes',
    handover: 'Ongoing',
    rera: 'TG-RERA: P02400010424',
    overview:
      'An exclusive low-density boutique residential enclave of just 10 spacious 3 BHK apartments across 5 floors (1,682 sq ft each) in Manchirevula, Narsingi. Designed by Udbhava Architects along a 50-ft approach road with East & West facing options, zero shared walls, and seamless connectivity to Financial District and Gachibowli.',
    highlights: [
      'TG-RERA: P02400010424',
      '10 Boutique 3 BHK Homes · 5 Floors',
      '50 ft Wide Road Approach',
      '100% Vaastu & Cross-Ventilation',
      'Solar Fencing & Power Backup',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-avigna-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-avigna-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Avigna — Typical Floor Plan', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-floor-plan.webp' },
      { label: 'Saanvi Avigna — Car Parking Layout', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-car-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-altrix-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 20 homes',
    sqft: '1,977 sq ft',
    location: 'Manchirevula, Narsingi',
    name: 'Saanvi Altrix Homes',
    price: 'Manchirevula',
    sublabel: 'Ongoing · 20 homes',
    scale: '1,311 sq yds · 20 Luxury 3 BHK Homes',
    handover: 'Ongoing',
    rera: 'TG-RERA: A Block P02400010399 · B Block P02400010435',
    overview:
      'Thoughtfully crafted 2-block boutique community on Osman Sagar Road, Manchirevula, featuring 20 spacious 1,977 sq ft 3 BHK residences (East & West facing). Equipped with gymnasium, multipurpose hall, Varmora vitrified flooring, and Grohe/Jaquar sanitaryware.',
    highlights: [
      'TG-RERA: A Block P02400010399 · B Block P02400010435',
      '20 Homes · 2 Homes/Floor/Block',
      'Gymnasium & Multipurpose Hall',
      'Udbhava Architects Design',
      'Minutes to Narsingi & ORR',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-altrix-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-altrix-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Altrix — Floor Plan (1,977 sq ft)', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-floor-plan.webp' },
      { label: 'Saanvi Altrix — Parking Plan', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-anvaya-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 15 homes',
    sqft: '1,881 – 2,400 sq ft',
    location: 'Kokapet, Narsingi',
    name: 'Saanvi Anvaya Homes',
    price: 'Kokapet',
    sublabel: 'Ongoing · 15 homes',
    scale: '15 Limited-Edition 3 BHK Residences in Kokapet',
    handover: 'Ongoing',
    rera: 'TG-RERA: P02400009258',
    overview:
      'A limited-edition boutique project of 15 luxury 3 BHK apartments (1,881, 2,360 & 2,400 sq ft) positioned at the junction of 60 ft and 40 ft wide roads in Kokapet. All units are East facing, with a Tot-Lot play zone and rapid access to Financial District.',
    highlights: [
      'TG-RERA: P02400009258',
      '1,881 – 2,400 sq ft 3 BHK',
      '60 ft & 40 ft Wide Corner Roads',
      '15 Exclusive Units',
      'Prime Kokapet Address',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-anvaya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-anvaya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Anvaya — Master Floor Plan', src: '/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-floor-plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-antalya-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · Nearing completion',
    rooms: '3 BHK · 20 homes',
    sqft: '2,540 – 2,556 sq ft',
    location: 'Kokapet, Narsingi',
    name: 'Saanvi Antalya Homes',
    price: 'Kokapet',
    sublabel: 'Ongoing · Nearing completion · 20 homes',
    scale: '2-Block Community · 20 Spacious 3 BHK Apartments',
    handover: 'Ongoing · Nearing completion',
    rera: 'TG-RERA: P02400007820 / P02400007869',
    overview:
      'Expansive 3 BHK luxury residences across Block A and Block B in Kokapet / Narsingi, offering generous 2,540 & 2,556 sq ft floor plans across 5 floors with 7-ft wide corridors, 6-ft wide balconies, and full security & power backup.',
    highlights: [
      'TG-RERA: P02400007820 / P02400007869',
      '2,540 & 2,556 sq ft 3 BHK',
      '6 ft Wide Balconies & 7 ft Corridors',
      '20 Residences · 5 Floors',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-antalya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-antalya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'East Facing — 2,540 sq ft Plan', src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-east-facing-2540-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-arena-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · Nearing handover',
    rooms: '3 BHK · 20 homes',
    sqft: '2,025 – 2,030 sq ft',
    location: 'Snehita Hills, Appa Junction',
    name: 'Saanvi Arena Homes',
    price: 'Appa Junction',
    sublabel: 'Ongoing · Nearing handover · 20 homes',
    scale: '2-Block Community · 20 East-Facing 3 BHK Homes',
    handover: 'Ongoing · Nearing handover',
    rera: 'TG-RERA: A Block P02400008864 · B Block P02400008820',
    overview:
      'Well-connected 3 BHK East-facing residences at Snehita Hills, Peeramcheru (Appa Junction), designed by Design G Architects. Located 10 minutes to Gachibowli Financial District and 15 minutes to Rajiv Gandhi International Airport.',
    highlights: [
      'TG-RERA: A Block P02400008864 · B Block P02400008820',
      '2,025 & 2,030 sq ft East Facing',
      'Design G Architects',
      '10 Min to Financial District',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-arena-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-arena-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'East Facing — 2,025 sq ft Plan', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2025-floor-plan-scaled.webp' },
      { label: 'East Facing — 2,030 sq ft Plan', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2030-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-the-niravana',
    categorySlug: 'upcoming',
    badge: 'Upcoming · Pre-launch',
    rooms: '',
    sqft: '',
    location: 'Bandlaguda Jagir, Gandipet',
    name: 'Saanvi Bandlaguda Enclave',
    price: 'Bandlaguda Jagir',
    sublabel: '',
    scale: 'Upcoming Residential Community in Bandlaguda Jagir',
    handover: 'Upcoming · Pre-launch',
    rera: 'TG-RERA: P02400010797',
    overview:
      'Upcoming boutique residential development in Bandlaguda Jagir, Gandipet corridor, with swift access to ORR and Financial District. Project details will be shared soon.',
    highlights: [
      'TG-RERA: P02400010797',
      'Upcoming Launch · Bandlaguda',
      'Seamless ORR & Gandipet Access',
    ],
    slides: [],
  },
  {
    slug: 'saanvi-manchirevula-upcoming',
    categorySlug: 'upcoming',
    badge: 'Upcoming · Pre-launch',
    rooms: '',
    sqft: '',
    location: 'Manchirevula, West Hyderabad',
    name: 'Saanvi Manchirevula Residences',
    price: 'Manchirevula',
    sublabel: '',
    scale: 'Upcoming Boutique Community along Manchirevula Corridor',
    handover: 'Upcoming · Pre-launch',
    rera: 'HMDA & TG-RERA Under Filing',
    overview:
      'Following the success of Saanvi Avigna and Saanvi Altrix in Manchirevula, our upcoming enclave brings Vaastu-compliant 3 BHK residences with modern clubhouse conveniences minutes from Kokapet, Narsingi, and ORR Exit 2.',
    highlights: [
      'HMDA & TG-RERA Under Filing',
      'Upcoming · Manchirevula Belt',
      '100% Vaastu Compliant',
      'High-Growth Narsingi Corridor',
    ],
    slides: [],
  },
  {
    slug: 'saanvi-aurora-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Sep 2025',
    rooms: '2 & 3 BHK · 15 homes',
    sqft: '1,308 – 1,663 sq ft',
    location: 'Manchirevula, Narsingi',
    name: 'Saanvi Aurora Homes',
    price: 'Manchirevula',
    sublabel: 'Delivered Sep 2025 · 15 homes',
    scale: 'Ready-to-Move 2 & 3 BHK Residences in Manchirevula',
    handover: 'Delivered · Sep 2025',
    rera: 'TG-RERA: P02400008186',
    overview:
      'Delivered residential enclave in Manchirevula featuring 15 thoughtfully planned 2 & 3 BHK apartments (1,308 & 1,663 sq ft) minutes from ORR and Financial District.',
    highlights: [
      'TG-RERA: P02400008186',
      'Delivered Sep 2025',
      '1,308 & 1,663 sq ft',
      'Manchirevula / Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aurora-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aurora-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Aurora Homes Floor Plan', src: '/images/saanvi/projects/saanvi-aurora-homes/saanvi-arora-homes-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-aranya-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Mar 2025',
    rooms: '3 BHK · 10 homes',
    sqft: '1,575 – 1,590 sq ft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Aranya Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Mar 2025 · 10 homes',
    scale: '10 Exclusive 3 BHK Homes in Alkapur Township',
    handover: 'Delivered · Mar 2025',
    rera: 'TG-RERA: P02400007511',
    overview:
      'Completed boutique 3 BHK residential building in Alkapur Township, Manikonda with 1,575 and 1,590 sq ft layouts, solar fencing, and lift backup.',
    highlights: [
      'TG-RERA: P02400007511',
      'Delivered Mar 2025',
      '1,575 & 1,590 sq ft 3 BHK',
      'Alkapur Township',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aranya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aranya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Aranya Homes Floor Plan', src: '/images/saanvi/projects/saanvi-aranya-homes/Aranya-Homes-Floor-Plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-athena-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Dec 2024',
    rooms: '2 & 3 BHK · 25 homes',
    sqft: '1,230 – 2,085 sq ft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Athena Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Dec 2024 · 25 homes',
    scale: '25 Homes across 2 Blocks in Alkapur Township',
    handover: 'Delivered · Dec 2024',
    rera: 'TG-RERA: A Block P02400007112 · B Block P02400007659',
    overview:
      'Delivered 2-block community offering 2 & 3 BHK apartments (1,230 – 2,085 sq ft) in Alkapur Township, Neknampur / Manikonda.',
    highlights: [
      'TG-RERA: A Block P02400007112 · B Block P02400007659',
      'Delivered Dec 2024',
      '25 Residences · 2 Blocks',
      '1,230 – 2,085 sq ft',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-athena-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/card-02.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Athena Floor Plan', src: '/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-aura-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Jul 2024',
    rooms: '2 & 3 BHK · 10 homes',
    sqft: '1,290 – 1,600 sq ft',
    location: 'Narsingi, Hyderabad',
    name: 'Saanvi Aura Homes',
    price: 'Narsingi',
    sublabel: 'Delivered Jul 2024 · 10 homes',
    scale: '10 Boutique 2 & 3 BHK Apartments in Narsingi',
    handover: 'Delivered · Jul 2024',
    rera: 'TG-RERA: P02400006410',
    overview:
      'Completed boutique residential building in Narsingi featuring 10 apartments (1,290 – 1,600 sq ft) with Vaastu-compliant planning.',
    highlights: [
      'TG-RERA: P02400006410',
      'Delivered Jul 2024',
      '1,290 – 1,600 sq ft',
      'Narsingi Locale',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aura-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aura-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Aura Floor Plan', src: '/images/saanvi/projects/saanvi-aura-homes/floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-auroville-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Jun 2024',
    rooms: '2 & 3 BHK · 40 homes',
    sqft: '1,360 – 1,605 sq ft',
    location: 'Manikonda, Hyderabad',
    name: 'Saanvi Auroville Homes',
    price: 'Manikonda',
    sublabel: 'Delivered Jun 2024 · 40 homes',
    scale: '40 Residences across 2 Blocks in Manikonda',
    handover: 'Delivered · Jun 2024',
    rera: 'TG-RERA: A Block P02400006216 · B Block P02400006399',
    overview:
      'Completed and occupied 2-block apartment project in Manikonda with 40 well-proportioned 2 & 3 BHK homes.',
    highlights: [
      'TG-RERA: A Block P02400006216 · B Block P02400006399',
      'Delivered Jun 2024',
      '40 Homes · 2 Blocks',
      '1,360 – 1,605 sq ft',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-auroville-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/card-02.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Auroville Floor Plans', src: '/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-floor-plans.jpg' },
    ],
  },
  {
    slug: 'saanvi-advaitha-homes',
    categorySlug: 'completed',
    badge: 'Delivered · May 2024',
    rooms: '2 & 2.5 BHK · 15 homes',
    sqft: '1,255 – 1,485 sq ft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Advaitha Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered May 2024 · 15 homes',
    scale: '15 Residences in Alkapur Township',
    handover: 'Delivered · May 2024',
    rera: 'TG-RERA: P02400005848',
    overview:
      'Delivered residential enclave of 15 well-crafted 2 & 2.5 BHK apartments (1,255 – 1,485 sq ft) in Alkapur Township, Neknampur.',
    highlights: [
      'TG-RERA: P02400005848',
      'Delivered May 2024',
      '1,255 – 1,485 sq ft',
      '15 Families Occupied',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-advaitha/card-01.webp'),
      s('/images/saanvi/projects/saanvi-advaitha/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Advaitha Floor Plan', src: '/images/saanvi/projects/saanvi-advaitha/floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-aurelia-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Mar 2023',
    rooms: '2 & 3 BHK · 40 homes',
    sqft: '1,204 – 1,400 sq ft',
    location: 'Narsingi, Hyderabad',
    name: 'Saanvi Aurelia Homes',
    price: 'Narsingi',
    sublabel: 'Delivered Mar 2023 · 40 homes',
    scale: '40 Residences across 2 Phases in Narsingi',
    handover: 'Delivered · Mar 2023',
    rera: 'TG-RERA: A Block P02400004944 · B Block P02400004924',
    overview:
      'Established 2-phase residential community in Narsingi delivered in March 2023 with 40 families enjoying peaceful living minutes from Financial District.',
    highlights: [
      'TG-RERA: A Block P02400004944 · B Block P02400004924',
      'Delivered Mar 2023',
      '40 Homes · 2 Phases',
      '1,204 – 1,400 sq ft',
      'Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aurelia/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/card-02.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/card-03.webp'),
    ],
  },
  {
    slug: 'saanvi-aastha',
    categorySlug: 'completed',
    badge: 'Delivered · Jun 2022',
    rooms: '2 & 3 BHK · 15 homes',
    sqft: '1,275 – 1,652 sq ft',
    location: 'Marva Township, Narsingi',
    name: 'Saanvi Aastha',
    price: 'Narsingi',
    sublabel: 'Delivered Jun 2022 · 15 homes',
    scale: '15 Occupied Residences in Narsingi',
    handover: 'Delivered · Jun 2022',
    rera: 'TG-RERA: P02400004330',
    overview:
      'Completed 15-unit residential project in Marva Township, Narsingi delivered in June 2022.',
    highlights: [
      'TG-RERA: P02400004330',
      'Delivered Jun 2022',
      '1,275 – 1,652 sq ft',
      'Marva Township, Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aastha/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aastha/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Aastha Floor Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-floor-plan.jpg' },
      { label: 'Aastha Parking Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-parking-plan.jpg' },
    ],
  },
  {
    slug: 'saanvi-avasa',
    categorySlug: 'completed',
    badge: 'Delivered · Feb 2021',
    rooms: '2 & 3 BHK · 15 homes',
    sqft: '1,216 – 1,603 sq ft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Avasa',
    price: 'Alkapur Township',
    sublabel: 'Delivered Feb 2021 · 15 homes',
    scale: '15 Occupied Homes in Alkapur Township, Manikonda',
    handover: 'Delivered · Feb 2021',
    overview:
      'Completed boutique residential project in Alkapur Township, Manikonda, handed over on schedule in February 2021.',
    highlights: [
      'Delivered Feb 2021',
      '1,216 – 1,603 sq ft',
      '15 Residences',
      'Alkapur Township, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-avasa/card-01.webp'),
      s('/images/saanvi/projects/saanvi-avasa/card-02.webp'),
      s('/images/saanvi/projects/saanvi-avasa/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Avasa Floor Plan', src: '/images/saanvi/projects/saanvi-avasa/saanvi-aavasa-floor-plan.jpg' },
    ],
  },
  {
    slug: 'saanvi-sri-nilayam',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 10 homes',
    sqft: '2,394 – 2,430 sq ft',
    location: 'Kokapet, Hyderabad',
    name: 'Saanvi SriNilayam',
    price: 'Kokapet',
    sublabel: 'Delivered · 10 homes',
    scale: '10 Exclusive 3 BHK Apartments Beside Allu Studios',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400007308',
    overview:
      'Landmark Kokapet residential project beside Allu Studios that also houses Saanvi Infra Properties headquarters—featuring expansive 2,394 & 2,430 sq ft 3 BHK homes.',
    highlights: [
      'TG-RERA: P02400007308',
      'Delivered · Kokapet',
      '2,394 – 2,430 sq ft 3 BHK',
      'Beside Allu Studios',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-sri-nilayam/card-01.webp'),
      s('/images/saanvi/projects/saanvi-sri-nilayam/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi SriNilayam — Typical Floor Plan (2,394 & 2,430 sq ft)', src: '/images/saanvi/projects/saanvi-sri-nilayam/Saanvi_Sri_Nilayam_floor_plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-ambience-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 20 homes',
    sqft: '1,755 – 2,000 sq ft',
    location: 'Puppalguda, Manikonda',
    name: 'Saanvi Ambience Homes',
    price: 'Manikonda',
    sublabel: 'Delivered · 20 homes',
    scale: '20 Luxury 3 BHK Residences in Manikonda',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400008789',
    overview:
      'Crafted by Design G Architects, Saanvi Ambience Homes offers 1,755, 1,890, and 2,000 sq ft 3 BHK homes in Manikonda / Puppalguda with quick connectivity to Jubilee Hills and Financial District.',
    highlights: [
      'TG-RERA: P02400008789',
      '1,755 – 2,000 sq ft 3 BHK',
      'Design G Architects',
      '20 Exclusive Flats',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-ambience-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-ambience-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '1,755 sq ft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1755-scaled.webp' },
      { label: '1,890 sq ft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1890-scaled.webp' },
      { label: '2,000 sq ft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-2000-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-ayla-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 10 homes',
    sqft: '1,490 – 1,615 sq ft',
    location: 'Puppalguda, Narsingi',
    name: 'Saanvi Ayla Homes',
    price: 'Puppalguda',
    sublabel: 'Delivered · 10 homes',
    scale: '10 Spacious 3 BHK Apartments in Puppalguda',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400008144',
    overview:
      'Boutique 10-unit residential apartment community in Puppalguda offering well-ventilated 1,490 and 1,615 sq ft 3 BHK layouts close to Narsingi & Financial District.',
    highlights: [
      'TG-RERA: P02400008144',
      '1,490 & 1,615 sq ft 3 BHK',
      '10 Boutique Residences',
      'Prime Puppalguda Locale',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-ayla-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-ayla-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '1,490 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-ayla-homes/saanvi-ayla-homes-1490-scaled.webp' },
      { label: '1,615 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-ayla-homes/saanvi-ayla-homes-1615-scaled.webp' },
    ],
  },
];

export function findPropertyBySlug(slug?: string): PropertyItem | undefined {
  if (!slug) return undefined;
  return PROPERTIES_DATA.find((p) => p.slug === slug || p.aliases?.includes(slug));
}
