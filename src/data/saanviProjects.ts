export interface PropertySlide {
  src: string;
  srcSet: string;
}

export interface PropertyFloorPlan {
  label: string;
  src: string;
}

export interface PropertyUnit {
  flat: string;
  type: string;
  facing: string;
  size: string;
}

export interface PropertyNearbyGroup {
  label: string;
  /** [place, distance in km, approx. minutes] */
  items: [string, string, string][];
}

export interface PropertyVideo {
  label: string;
  src: string;
  poster?: string;
}

/**
 * Every project uses the same fields in the same style, with Saanvi Altius as the model:
 * - scale: homes · blocks/floors · land area
 * - overview: what and where, then homes and sizes, then design, amenities and access
 * - highlights: RERA number, size and BHK, features, location
 * - permission and address: building permission number(s) and full address from the client's project sheet
 * Leave a field empty when it is not confirmed; the detail page prints "To be announced".
 */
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
  /** Building permission number(s), one entry per block, in the same order as the RERA numbers. */
  permission?: string[];
  /** Full postal address. `location` stays the short locality used on cards and banners. */
  address?: string;
  /** Carpet area as registered with TG-RERA, e.g. '1,850 – 2,100 sq ft' (to be supplied by the client). */
  carpetArea?: string;
  /** RERA completion / possession date, e.g. 'Dec 2027' (to be supplied by the client). */
  reraCompletion?: string;
  overview: string;
  highlights: string[];
  mapUrl?: string;
  slides: PropertySlide[];
  floorPlans?: PropertyFloorPlan[];
  /** Typical-floor unit mix (flat number, type, facing, saleable area). */
  unitMix?: PropertyUnit[];
  /** Amenities that will be built, as listed in the client's brochure / plans. */
  amenities?: string[];
  /** Project team credits, e.g. { role: 'Architects', name: 'Design G Architects' }. */
  credits?: { role: string; name: string }[];
  /** Banks with home-loan approval, from the client's project sheet. */
  banks?: string[];
  /** Downloadable brochure PDF under /public. */
  brochure?: string;
  /** Walkthrough videos under /public. */
  videos?: PropertyVideo[];
  /** Nearby places with distance and drive time, from the client's brochure. */
  nearby?: PropertyNearbyGroup[];
  /** Specifications grouped by heading, from the client's spec sheet. */
  specifications?: { title: string; items: string[] }[];
  /** Common-area loading on super built-up area, as given by the client. */
  loading?: string;
}

const s = (path: string): PropertySlide => ({
  src: path,
  srcSet: `${path} 1200w`,
});

export const PROPERTIES_DATA: PropertyItem[] = [
  {
    slug: 'saanvi-altius',
    loading: '30% on super built-up area',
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
    scale: '88 homes · 11 floors · 4,547 sq yds',
    handover: 'Ongoing · New Launch',
    rera: 'TG-RERA: P02400010511',
    permission: ['006533/HMDS/01961/SWBP/SKP1/2025'],
    address: 'Power Welfare Society, Kokapet, Hyderabad, Telangana 500075',
    reraCompletion: 'Dec 2030',
    overview:
      'Saanvi Altius is our flagship gated residential community in Kokapet, Hyderabad. Spread across 4,547 sq yds and rising 11 floors, it offers 88 East & West-facing 3 BHK apartments of 2,440 – 2,800 sq ft. Designed by Design G Architects with landscape by Conifer Landscape Architects, it has adult and kids swimming pools, a party lawn, a banquet hall, a gym and indoor games, with quick access to the Financial District and Neopolis.',
    highlights: [
      'TG-RERA: P02400010511',
      '2,440 – 2,800 sq ft 3 BHK',
      'Swimming Pool & Party Lawn',
      '100% Vaastu · East & West',
      'Kokapet Prime Corridor',
    ],
    mapUrl: 'https://share.google/LdOr0mV8BNMXCWLok',
    unitMix: [
      { flat: '1', type: '3 BHK', facing: 'East', size: '2,750 sq ft' },
      { flat: '2', type: '3 BHK', facing: 'East', size: '2,440 sq ft' },
      { flat: '3', type: '3 BHK', facing: 'East', size: '2,440 sq ft' },
      { flat: '4', type: '3 BHK', facing: 'East', size: '2,800 sq ft' },
      { flat: '5', type: '3 BHK', facing: 'West', size: '2,765 sq ft' },
      { flat: '6', type: '3 BHK', facing: 'West', size: '2,465 sq ft' },
      { flat: '7', type: '3 BHK', facing: 'West', size: '2,445 sq ft' },
      { flat: '8', type: '3 BHK', facing: 'West', size: '2,700 sq ft' },
    ],
    amenities: [
      'Adult swimming pool',
      'Kids swimming pool',
      'Party lawn',
      'Stage',
      'Canopy & seating plaza',
      'Kids play area',
      'Banquet hall',
      'Dining hall',
      'Indoor gym',
      'Indoor games',
      'Waiting lounge',
      'Water feature',
    ],
    credits: [
      { role: 'Architects', name: 'Design G Architects' },
      { role: 'Landscape', name: 'Conifer Landscape Architects' },
    ],
    banks: ['HDFC', 'ICICI', 'IDFC'],
    brochure: '/brochures/saanvi-altius-brochure.pdf',
    specifications: [
      { title: 'Structure', items: ['RCC-framed structure designed to withstand wind and seismic loads.'] },
      { title: 'Walls', items: ['Red bricks of reputed make, 9” thick for external walls and 4½” thick for internal walls.', 'Smoothly plastered internal walls with sponge-finished external walls.'] },
      { title: 'Wall finishes', items: ['External: textured / sponge finish with weatherproof paint of reputed make.', 'Internal: Birla Putty and Asian Paints of reputed make.'] },
      { title: 'Doors', items: ['Main door: teak veneer-finished wood frame and shutter, 4’ × 8’, with melamine polish and hardware of reputed make.', 'Internal doors: hardwood frames with laminate-finished shutters, 7’ height, with hardware of reputed make.', 'French doors: UPVC frames (Aparna / Greentech) with tinted float glass and mosquito mesh provision, 7’ height.'] },
      { title: 'Windows & railings', items: ['Windows: UPVC of reputed profile sections with tinted float glass and mosquito mesh provision.', 'Balcony: glass railing of reputed make.', 'Staircase railing as per design.'] },
      { title: 'Flooring & cladding', items: ['Living, dining, bedrooms & kitchen: double-charged vitrified tiles (800 × 1600) – Varmora / Simpolo or equivalent.', 'Toilet flooring: anti-skid vitrified tiles of reputed make.', 'Toilet dado: large-format vitrified tiles (600 × 1200) up to lintel level.', 'Balcony & utility: anti-skid vitrified tiles; utility dado up to 4’ height.', 'Staircase: granite risers and treads.', 'Lobbies and corridors: as per the architect’s design.'] },
      { title: 'CP & sanitary fixtures', items: ['Toilets: vanity-type wash basin / granite counter; EWC with concealed flush tank – Grohe / Duravit or equivalent.', 'Single-lever fixtures with wall-mixer-cum-shower; CP fittings of Grohe / Kohler.', 'Kitchen: provision for water purifier, exhaust fan and / or chimney.', 'Utility: provision for washing machine and a wet area for vessel washing.'] },
      { title: 'Lifts', items: ['Passenger lifts and a service lift (Kone / Mitsubishi).'] },
      { title: 'Electrical', items: ['Concealed copper wiring in conduits – Finolex / KEI or equivalent.', 'Modular switches – Legrand / Schneider or equivalent; MCBs for each distribution board.', 'Three-phase power supply for each unit with an individual meter board.', 'Power outlets for ACs in all bedrooms, living and dining; TV points in living and all bedrooms.', 'Provision for geysers and exhaust fans in all toilets.', 'Kitchen points for cooking range, chimney, refrigerator, microwave and mixer / grinder; washing machine and dishwasher provision in utility.'] },
      { title: 'Cable TV & internet', items: ['Cable connection provision in living, dining and master bedroom.', 'Internet connection provision in living room and master bedroom.'] },
      { title: 'Power backup', items: ['100% DG backup with acoustic enclosure & AMF.'] },
      { title: 'Security', items: ['Round-the-clock security and surveillance system.', 'Surveillance cameras at the main security point and block entrances.', 'Panic buttons and intercoms in lifts connected to security.', 'Solar power fencing around the compound.'] },
      { title: 'Water & sewage', items: ['Domestic water through an exclusive water-softening plant.', 'Sewage treatment plant as per norms; treated water used for landscaping and flushing.', 'Rainwater harvesting for groundwater recharge as per norms.'] },
      { title: 'Fire & safety', items: ['Fire alarm and wet risers as per Fire Authority regulations (common areas).', 'Automatic sprinklers in the cellars.'] },
    ],
    videos: [
      { label: 'Exterior walkthrough', src: '/video/altius-walkthrough-exterior.mp4', poster: '/images/saanvi/projects/saanvi-altius/walkthrough-exterior-poster.webp' },
      { label: 'Interior walkthrough', src: '/video/altius-walkthrough-interiors.mp4', poster: '/images/saanvi/projects/saanvi-altius/walkthrough-interiors-poster.webp' },
    ],
    nearby: [
      { label: 'Connectivity', items: [['ORR Narsingi', '1.7', '5'], ['Financial District (Wipro Circle)', '7.5', '16'], ['HITEC City (Mindspace Jn)', '12.8', '26']] },
      { label: 'Schools', items: [['Global Edge School', '1.0', '4'], ['Phoenix Greens International School', '1.4', '4'], ['Rockwell International School', '3.7', '9'], ['Future Kids School', '4.8', '11'], ['Oakridge International School', '7.4', '16']] },
      { label: 'Hospitals', items: [['Continental Hospital', '5.7', '14'], ['Care Hospital, Gachibowli', '9.5', '20'], ['Apollo Health City', '14.0', '31']] },
      { label: 'Colleges', items: [['MGIT', '4.4', '10'], ['CBIT', '5.0', '12'], ['Vasavi College of Engineering', '5.5', '13']] },
      { label: 'Leisure', items: [['Ocean Park', '3.6', '10'], ['Gandipet', '4.3', '10'], ['Taramati Baradari', '5.0', '12'], ['Inorbit Mall', '11.6', '25']] },
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-altius/card-01.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-02.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-03.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-04.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-05.webp'),
      s('/images/saanvi/projects/saanvi-altius/card-06.webp'),
    ],
    floorPlans: [
      { label: 'Master Plan', src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-master-plan.webp' },
      { label: 'Typical Floor Plan (8 homes per floor)', src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-typical-floor-plan.webp' },
      { label: 'Area Statement & 3D Views — Flats 1–3', src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-area-statement-3d-flats-1-3.webp' },
      { label: '3D Views — Flats 4–8', src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-3d-views-flats-4-8.webp' },
      { label: 'Stilt Floor Amenities & Landscape Plan', src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-stilt-amenities-landscape-plan.webp' },
      { label: "Architect's Detailed Floor Layout", src: '/images/saanvi/projects/saanvi-altius/saanvi-altius-architect-floor-layout.webp' },
    ],
  },
  {
    slug: 'saanvi-avigna-homes',
    loading: '30% on super built-up area',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 10 homes',
    sqft: '1,682 sq ft',
    location: 'Manchirevula, Narsingi',
    name: 'Saanvi Avigna Homes',
    price: 'Manchirevula',
    sublabel: 'Ongoing · 10 homes',
    scale: '10 homes · 5 floors',
    handover: 'Ongoing',
    rera: 'TG-RERA: P02400010424',
    permission: ['007207/NSRG/00043/SWBP/SKP1/2025'],
    address: 'Manchirevula, Narsingi, Hyderabad, Telangana 500089',
    reraCompletion: 'Nov 2028',
    overview:
      'Saanvi Avigna Homes is a standalone boutique residential project in Manchirevula, Narsingi. It offers 10 spacious 3 BHK apartments of 1,682 sq ft each across 5 floors, with East & West-facing options and zero shared walls. Designed by Udbhava Architects on a 50 ft approach road, it has solar fencing and power backup, and connects easily to the Financial District and Gachibowli.',
    highlights: [
      'TG-RERA: P02400010424',
      '1,682 sq ft 3 BHK',
      '50 ft Wide Approach Road',
      '100% Vaastu · East & West',
      'Manchirevula, Narsingi',
    ],
    mapUrl: 'https://maps.app.goo.gl/kgGjhMUyvYZewtqe6',
    credits: [{ role: 'Architects', name: 'Udbhava Architects' }],
    banks: ['HDFC'],
    slides: [
      s('/images/saanvi/projects/saanvi-avigna-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-avigna-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '1,682 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-floor-plan.webp' },
      { label: 'Parking Plan', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-car-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-altrix-homes',
    loading: '30% on super built-up area',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 20 homes',
    sqft: '1,977 sq ft',
    location: 'Manchirevula, Narsingi',
    name: 'Saanvi Altrix Homes',
    price: 'Manchirevula',
    sublabel: 'Ongoing · 20 homes',
    scale: '20 homes · 2 blocks · 1,311 sq yds',
    handover: 'Ongoing',
    rera: 'TG-RERA: A Block P02400010399 · B Block P02400010435',
    permission: ['A Block 009537/NRSG/00054/SWBP/2025', 'B Block 009536/NRSG/00053/SWBP/2025'],
    address: 'Manchirevula, Narsingi, Hyderabad, Telangana 500089',
    reraCompletion: 'Nov 2028 (A & B Blocks)',
    overview:
      'Saanvi Altrix Homes is a boutique 2-block community on Osman Sagar Road in Manchirevula, Narsingi. Spread across 1,311 sq yds, it offers 20 East & West-facing 3 BHK apartments of 1,977 sq ft, with 2 homes per floor in each block. Designed by Udbhava Architects, it includes a gymnasium and multipurpose hall, with Varmora vitrified flooring and Grohe/Jaquar sanitaryware.',
    highlights: [
      'TG-RERA: A Block P02400010399 · B Block P02400010435',
      '1,977 sq ft 3 BHK',
      'Gymnasium & Multipurpose Hall',
      '2 Homes per Floor per Block',
      'Minutes to Narsingi & ORR',
    ],
    mapUrl: 'https://maps.app.goo.gl/6qKQxoEHTGk9nmh38',
    amenities: [
      "Children's play area",
      'Multipurpose hall',
      'Gymnasium',
      'Designed landscape',
      'Solar fencing',
      'CCTV security',
      'Power backup generator',
    ],
    credits: [{ role: 'Architects', name: 'Udbhava Architects' }],
    banks: ['HDFC'],
    brochure: '/brochures/saanvi-altrix-brochure.pdf',
    slides: [
      s('/images/saanvi/projects/saanvi-altrix-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-altrix-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '1,977 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-floor-plan.webp' },
      { label: 'Parking Plan', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-anvaya-homes',
    loading: '30% on super built-up area',
    categorySlug: 'ongoing',
    badge: 'Ongoing',
    rooms: '3 BHK · 15 homes',
    sqft: '1,881 – 2,400 sq ft',
    location: 'Kokapet, Narsingi',
    name: 'Saanvi Anvaya Homes',
    price: 'Kokapet',
    sublabel: 'Ongoing · 15 homes',
    scale: '15 homes',
    handover: 'Ongoing',
    rera: 'TG-RERA: P02400009258',
    permission: ['010260/BP/NRSG/3129/0085/2024'],
    address: 'Power Welfare Society, Narsingi, Hyderabad, Telangana 500075',
    overview:
      'Saanvi Anvaya Homes is a limited-edition boutique project in Kokapet, Narsingi. It offers 15 East-facing 3 BHK apartments in sizes of 1,881, 2,360 and 2,400 sq ft. Set at the junction of 60 ft and 40 ft wide roads, it includes a tot-lot play zone and has quick access to the Financial District.',
    highlights: [
      'TG-RERA: P02400009258',
      '1,881 – 2,400 sq ft 3 BHK',
      '60 ft & 40 ft Wide Corner Roads',
      'All Homes East Facing',
      'Kokapet, Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-anvaya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-anvaya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-floor-plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-antalya-homes',
    loading: '30% on super built-up area',
    categorySlug: 'ongoing',
    badge: 'Ongoing · Nearing completion',
    rooms: '3 BHK · 20 homes',
    sqft: '2,540 – 2,556 sq ft',
    location: 'Kokapet, Narsingi',
    name: 'Saanvi Antalya Homes',
    price: 'Kokapet',
    sublabel: 'Ongoing · Nearing completion · 20 homes',
    scale: '20 homes · 2 blocks · 5 floors',
    handover: 'Ongoing · Nearing completion',
    rera: 'TG-RERA: P02400007869 · P02400007820',
    permission: ['0083/BP/3129/2024', '0084/BP/3129/2024'],
    address: 'Power Welfare Society, Narsingi, Kokapet, Hyderabad, Telangana 500075',
    overview:
      'Saanvi Antalya Homes is a 2-block residential community in Kokapet, Narsingi. It offers 20 spacious 3 BHK apartments of 2,540 and 2,556 sq ft across 5 floors. The homes have 6 ft wide balconies and 7 ft wide corridors, with full security and power backup.',
    highlights: [
      'TG-RERA: P02400007869 · P02400007820',
      '2,540 – 2,556 sq ft 3 BHK',
      '6 ft Balconies & 7 ft Corridors',
      'Security & Power Backup',
      'Kokapet, Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-antalya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-antalya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '2,540 sq ft Floor Plan (East)', src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-east-facing-2540-scaled.webp' },
      { label: '2,556 sq ft Floor Plan (North)', src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-north-facing-2556.webp' },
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
    scale: '',
    handover: 'Upcoming · Pre-launch',
    rera: 'TG-RERA: P02400010797',
    overview:
      'Saanvi Bandlaguda Enclave is an upcoming boutique residential development in Bandlaguda Jagir, in the Gandipet corridor. The location has swift access to the ORR and the Financial District. Project details will be shared soon.',
    highlights: [
      'TG-RERA: P02400010797',
      'Seamless ORR & Gandipet Access',
      'Minutes to Financial District',
      'Bandlaguda Jagir, Gandipet',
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
    scale: '',
    handover: 'Upcoming · Pre-launch',
    rera: 'HMDA & TG-RERA Under Filing',
    overview:
      'Saanvi Manchirevula Residences is an upcoming boutique residential community in Manchirevula, West Hyderabad. It follows Saanvi Avigna and Saanvi Altrix in the same neighbourhood, with Vaastu-compliant homes and modern clubhouse conveniences. The location is minutes from Kokapet, Narsingi and ORR Exit 2. Project details will be shared soon.',
    highlights: [
      'HMDA & TG-RERA Under Filing',
      '100% Vaastu Compliant',
      'Minutes to Kokapet & ORR Exit 2',
      'Manchirevula, West Hyderabad',
    ],
    slides: [],
  },
  {
    slug: 'saanvi-ambience-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Apr 2026',
    rooms: '3 BHK · 20 homes',
    sqft: '1,755 – 2,000 sq ft',
    location: 'Puppalguda, Manikonda',
    name: 'Saanvi Ambience Homes',
    price: 'Manikonda',
    sublabel: 'Delivered Apr 2026 · 20 homes',
    scale: '20 homes',
    handover: 'Delivered · Apr 2026',
    rera: 'TG-RERA: P02400008789',
    permission: ['0068/BP/3128/2024'],
    address: 'Nethaji Colony, Puppalguda, Manikonda, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Ambience Homes is a completed residential project in Puppalguda, Manikonda. It offers 20 apartments in 3 BHK layouts of 1,755, 1,890 and 2,000 sq ft. Designed by Design G Architects, it connects quickly to Jubilee Hills and the Financial District.',
    highlights: [
      'TG-RERA: P02400008789',
      '1,755 – 2,000 sq ft 3 BHK',
      'Designed by Design G Architects',
      'Quick Access to Jubilee Hills',
      'Puppalguda, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-ambience-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-ambience-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '1,755 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1755-scaled.webp' },
      { label: '1,890 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1890-scaled.webp' },
      { label: '2,000 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-2000-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-ayla-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Apr 2026',
    rooms: '3 BHK · 10 homes',
    sqft: '1,490 – 1,615 sq ft',
    location: 'Alkapur Township, Puppalguda',
    name: 'Saanvi Ayla Homes',
    price: 'Puppalguda',
    sublabel: 'Delivered Apr 2026 · 10 homes',
    scale: '10 homes',
    handover: 'Delivered · Apr 2026',
    rera: 'TG-RERA: P02400008144',
    permission: ['0013/BP/3128/2024'],
    address: 'Alkapur Township, Puppalguda, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Ayla Homes is a completed boutique residential project in Alkapur Township, Puppalguda. It offers 10 well-ventilated 3 BHK apartments of 1,490 and 1,615 sq ft, close to Narsingi and the Financial District.',
    highlights: [
      'TG-RERA: P02400008144',
      '1,490 – 1,615 sq ft 3 BHK',
      'Well-Ventilated Layouts',
      'Close to Financial District',
      'Alkapur Township, Puppalguda',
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
  {
    slug: 'saanvi-arena-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Feb 2026',
    rooms: '3 BHK · 20 homes',
    sqft: '2,025 – 2,030 sq ft',
    location: 'Snehita Hills, Appa Junction',
    name: 'Saanvi Arena Homes',
    price: 'Appa Junction',
    sublabel: 'Delivered Feb 2026 · 20 homes',
    scale: '20 homes · 2 blocks',
    handover: 'Delivered · Feb 2026',
    rera: 'TG-RERA: A Block P02400008864 · B Block P02400008820',
    permission: ['A Block 0045/BP/3130/2024', 'B Block 0044/BP/3130/2024'],
    address: 'Snehita Hills, Peeramcheru, Hyderabad, Telangana 500091',
    overview:
      'Saanvi Arena Homes is a completed 2-block residential community at Snehita Hills, Peeramcheru, near Appa Junction. It offers 20 East-facing 3 BHK apartments of 2,025 and 2,030 sq ft. Designed by Design G Architects, it is 10 minutes from the Gachibowli Financial District and 15 minutes from Rajiv Gandhi International Airport.',
    highlights: [
      'TG-RERA: A Block P02400008864 · B Block P02400008820',
      '2,025 – 2,030 sq ft 3 BHK',
      'All Homes East Facing',
      '10 Min to Financial District',
      'Snehita Hills, Appa Junction',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-arena-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-arena-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: '2,025 sq ft Floor Plan (East)', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2025-floor-plan-scaled.webp' },
      { label: '2,030 sq ft Floor Plan (East)', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2030-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-sri-nilayam',
    categorySlug: 'completed',
    badge: 'Delivered · Dec 2025',
    rooms: '3 BHK · 10 homes',
    sqft: '2,394 – 2,430 sq ft',
    location: 'Kokapet, Hyderabad',
    name: 'Saanvi SriNilayam',
    price: 'Kokapet',
    sublabel: 'Delivered Dec 2025 · 10 homes',
    scale: '10 homes',
    handover: 'Delivered · Dec 2025',
    rera: 'TG-RERA: P02400007308',
    permission: ['0050/BP/3129/2023'],
    address: 'Power Welfare Society, Narsingi, Kokapet, Hyderabad, Telangana 500075',
    overview:
      'Saanvi SriNilayam is a completed residential project in Kokapet, Hyderabad, beside Allu Studios. It offers 10 exclusive 3 BHK apartments of 2,394 and 2,430 sq ft. The building also houses the Saanvi Infra Properties headquarters.',
    highlights: [
      'TG-RERA: P02400007308',
      '2,394 – 2,430 sq ft 3 BHK',
      'Beside Allu Studios',
      'Home to Our Head Office',
      'Kokapet, Hyderabad',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-sri-nilayam/card-01.webp'),
      s('/images/saanvi/projects/saanvi-sri-nilayam/card-02.webp'),
    ],
    floorPlans: [
      { label: '2,394 & 2,430 sq ft Floor Plan', src: '/images/saanvi/projects/saanvi-sri-nilayam/Saanvi_Sri_Nilayam_floor_plan-scaled.webp' },
    ],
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
    scale: '15 homes',
    handover: 'Delivered · Sep 2025',
    rera: 'TG-RERA: P02400008186',
    permission: ['0020/BP/3129/2024'],
    address: 'Manchirevula, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Aurora Homes is a completed residential project in Manchirevula, Narsingi, delivered in September 2025. It offers 15 thoughtfully planned 2 & 3 BHK apartments of 1,308 and 1,663 sq ft. The ORR and the Financial District are minutes away.',
    highlights: [
      'TG-RERA: P02400008186',
      '1,308 – 1,663 sq ft 2 & 3 BHK',
      'Delivered Sep 2025',
      'Minutes to ORR',
      'Manchirevula, Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aurora-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aurora-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-aurora-homes/saanvi-arora-homes-floor-plan.webp' },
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
    scale: '10 homes',
    handover: 'Delivered · Mar 2025',
    rera: 'TG-RERA: P02400007511',
    permission: ['009556/BP/DTCP/3128/0195/2023'],
    address: 'Alkapur Township, Huda, Manikonda, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Aranya Homes is a completed boutique residential project in Alkapur Township, Manikonda, delivered in March 2025. It offers 10 exclusive 3 BHK apartments of 1,575 and 1,590 sq ft. The building has solar fencing and lift backup.',
    highlights: [
      'TG-RERA: P02400007511',
      '1,575 – 1,590 sq ft 3 BHK',
      'Delivered Mar 2025',
      'Solar Fencing & Lift Backup',
      'Alkapur Township, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aranya-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aranya-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-aranya-homes/Aranya-Homes-Floor-Plan-scaled.webp' },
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
    scale: '25 homes · 2 blocks',
    handover: 'Delivered · Dec 2024',
    rera: 'TG-RERA: A Block P02400007112 · B Block P02400007659',
    permission: ['A Block 0156/BP/3128/2023', 'B Block 0181/BP/3128/2023'],
    address: 'Road No. 19, Alkapur Township Road, Huda, Neknampur, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Athena Homes is a completed 2-block residential community in Alkapur Township, Manikonda, delivered in December 2024. It offers 25 apartments in 2 & 3 BHK layouts of 1,230 – 2,085 sq ft.',
    highlights: [
      'TG-RERA: A Block P02400007112 · B Block P02400007659',
      '1,230 – 2,085 sq ft 2 & 3 BHK',
      'Delivered Dec 2024',
      '2 Residential Blocks',
      'Alkapur Township, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-athena-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/card-02.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-floor-plan.webp' },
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
    scale: '10 homes',
    handover: 'Delivered · Jul 2024',
    rera: 'TG-RERA: P02400006410',
    permission: ['010748/BP/HMDA/2211/SKP/2022'],
    address: 'Narsingi, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Aura Homes is a completed boutique residential project in Narsingi, Hyderabad, delivered in July 2024. It offers 10 apartments in 2 & 3 BHK layouts of 1,290 – 1,600 sq ft, with Vaastu-compliant planning.',
    highlights: [
      'TG-RERA: P02400006410',
      '1,290 – 1,600 sq ft 2 & 3 BHK',
      'Delivered Jul 2024',
      'Vaastu-Compliant Planning',
      'Narsingi, Hyderabad',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aura-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aura-homes/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-aura-homes/floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-auroville-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Jun 2024',
    rooms: '2 & 3 BHK · 40 homes',
    sqft: '1,360 – 1,605 sq ft',
    location: 'Alkapur Township, Hyderabad',
    name: 'Saanvi Auroville Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Jun 2024 · 40 homes',
    scale: '40 homes · 2 blocks',
    handover: 'Delivered · Jun 2024',
    rera: 'TG-RERA: A Block P02400006216 · B Block P02400006399',
    permission: ['A Block 000300/BP/DTCP/3128/0006/2023', 'B Block 012614/BP/HMDA/2608/SKP/2022'],
    address: 'Plot 227, Road No. 21, Alkapur Township, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Auroville Homes is a completed and occupied 2-block residential community in Alkapur Township, Hyderabad, delivered in June 2024. It offers 40 well-proportioned 2 & 3 BHK apartments of 1,360 – 1,605 sq ft.',
    highlights: [
      'TG-RERA: A Block P02400006216 · B Block P02400006399',
      '1,360 – 1,605 sq ft 2 & 3 BHK',
      'Delivered Jun 2024',
      '2 Residential Blocks',
      'Alkapur Township, Hyderabad',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-auroville-homes/card-01.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/card-02.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-floor-plans.jpg' },
    ],
  },
  {
    slug: 'saanvi-advaitha-homes',
    categorySlug: 'completed',
    badge: 'Delivered · May 2024',
    rooms: '2, 2.5 & 3 BHK · 15 homes',
    sqft: '1,255 – 1,485 sq ft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Advaitha Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered May 2024 · 15 homes',
    scale: '15 homes',
    handover: 'Delivered · May 2024',
    rera: 'TG-RERA: P02400005848',
    permission: ['008856/BP/HMDA/1802/SKP/2022'],
    address: 'Street 10A, Road No. 29, Alkapur Township, Manikonda, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Advaitha Homes is a completed and occupied residential project in Alkapur Township, Manikonda, delivered in May 2024. It offers 15 well-crafted 2, 2.5 & 3 BHK apartments of 1,255 – 1,485 sq ft.',
    highlights: [
      'TG-RERA: P02400005848',
      '1,255 – 1,485 sq ft 2, 2.5 & 3 BHK',
      'Delivered May 2024',
      'Fully Occupied',
      'Alkapur Township, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-advaitha/card-01.webp'),
      s('/images/saanvi/projects/saanvi-advaitha/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-advaitha/floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-aurelia-homes',
    categorySlug: 'completed',
    badge: 'Delivered · Mar 2023',
    rooms: '2 & 3 BHK · 40 homes',
    sqft: '1,204 – 1,400 sq ft',
    location: 'Alkapur Township, Narsingi',
    name: 'Saanvi Aurelia Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Mar 2023 · 40 homes',
    scale: '40 homes · 2 blocks',
    handover: 'Delivered · Mar 2023',
    rera: 'TG-RERA: A Block P02400004944 · B Block P02400004924',
    permission: ['A Block 000428/BP/HMDA/0073/SKP/2022', 'B Block 002436/BP/HMDA/10427/SKP/2022'],
    address: 'Alkapur Township, Narsingi, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Aurelia Homes is a completed and occupied 2-block residential community in Alkapur Township, Narsingi, delivered in March 2023. It offers 40 apartments in 2 & 3 BHK layouts of 1,204 – 1,400 sq ft. The Financial District is minutes away.',
    highlights: [
      'TG-RERA: A Block P02400004944 · B Block P02400004924',
      '1,204 – 1,400 sq ft 2 & 3 BHK',
      'Delivered Mar 2023',
      'Minutes to Financial District',
      'Alkapur Township, Narsingi',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aurelia/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/card-02.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/card-03.webp'),
    ],
  },
  {
    slug: 'saanvi-aastha',
    aliases: ['saanvi-astha'],
    categorySlug: 'completed',
    badge: 'Delivered · Jun 2022',
    rooms: '2 & 3 BHK · 15 homes',
    sqft: '1,275 – 1,652 sq ft',
    location: 'Alkapur Township, Hyderabad',
    name: 'Saanvi Astha',
    price: 'Alkapur Township',
    sublabel: 'Delivered Jun 2022 · 15 homes',
    scale: '15 homes',
    handover: 'Delivered · Jun 2022',
    rera: 'TG-RERA: P02400004330',
    permission: ['000350/BP/HMDA/0064/SKP/2021'],
    address: 'Alkapur Township, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Astha is a completed and occupied residential project in Alkapur Township, Hyderabad, delivered in June 2022. It offers 15 apartments in 2 & 3 BHK layouts of 1,275 – 1,652 sq ft.',
    highlights: [
      'TG-RERA: P02400004330',
      '1,275 – 1,652 sq ft 2 & 3 BHK',
      'Delivered Jun 2022',
      'Fully Occupied',
      'Alkapur Township, Hyderabad',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-aastha/card-01.webp'),
      s('/images/saanvi/projects/saanvi-aastha/card-02.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-floor-plan.jpg' },
      { label: 'Parking Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-parking-plan.jpg' },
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
    scale: '15 homes',
    handover: 'Delivered · Feb 2021',
    permission: ['021695/SKPO/R1/U6/HMDA'],
    address: 'Road No. 20, Alkapur Township, Narsingi, Hyderabad, Telangana 500089',
    overview:
      'Saanvi Avasa is a completed and occupied boutique residential project in Alkapur Township, Manikonda, handed over on schedule in February 2021. It offers 15 apartments in 2 & 3 BHK layouts of 1,216 – 1,603 sq ft.',
    highlights: [
      '1,216 – 1,603 sq ft 2 & 3 BHK',
      'Delivered Feb 2021',
      'Fully Occupied',
      'Alkapur Township, Manikonda',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-avasa/card-01.webp'),
      s('/images/saanvi/projects/saanvi-avasa/card-02.webp'),
      s('/images/saanvi/projects/saanvi-avasa/card-03.webp'),
    ],
    floorPlans: [
      { label: 'Typical Floor Plan', src: '/images/saanvi/projects/saanvi-avasa/saanvi-aavasa-floor-plan.jpg' },
    ],
  },
];

export function findPropertyBySlug(slug?: string): PropertyItem | undefined {
  if (!slug) return undefined;
  return PROPERTIES_DATA.find((p) => p.slug === slug || p.aliases?.includes(slug));
}

/** Google Maps link for a project. Upcoming sites are not on the map yet, so they open the locality. */
export function projectMapUrl(item: PropertyItem): string {
  if (item.mapUrl) return item.mapUrl;
  const query = item.categorySlug === 'upcoming' ? item.location : `${item.name}, ${item.location}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
