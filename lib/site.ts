export const business = {
  name: 'ADD-ONS AUTOMOTIVE',
  phoneDisplay: '+91 98580 49999',
  phoneHref: 'tel:+919858049999',
  whatsappNumber: '919858049999',
  mapsUrl: 'https://maps.app.goo.gl/sLzg6UGwovwsENBn7',
  mapsEmbed:
    'https://www.google.com/maps?q=ADD-ONS+AUTOMOTIVE+Vivek+Nagar+Kukatpally+Hyderabad+500072&output=embed',
  website: 'https://addonsautomotive.in',
  addressLines: [
    'Metro Pillar No. 842, 5-7-73/NR,',
    'beside JSP Honda Showroom, Vivek Nagar,',
    'Kukatpally, Hyderabad, Telangana – 500072',
  ],
  address: {
    street: 'Metro Pillar No. 842, 5-7-73/NR, beside JSP Honda Showroom, Vivek Nagar',
    locality: 'Kukatpally, Hyderabad',
    region: 'Telangana',
    postalCode: '500072',
    country: 'IN',
  },
  /** Design-preview value requested by the client. Replace with the verified Google rating before publishing. */
  previewRating: 4.8,
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${business.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function serviceEnquiry(service: string) {
  return whatsappLink(
    `Hello ADD-ONS AUTOMOTIVE, I would like to enquire about ${service}. My car is: `,
  )
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Mechanical Works', href: '#mechanical' },
  { label: 'Services', href: '#services' },
  { label: 'Our Works', href: '#works' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export type Service = {
  slug: string
  number: string
  title: string
  short: string
  description: string
  image: string
  alt: string
  items: string[]
}

export const services: Service[] = [
  {
    slug: 'mechanical-works',
    number: '01',
    title: 'Complete Mechanical Works',
    short: 'Engine, brakes, suspension, transmission and diagnostics.',
    description:
      'Precision mechanical care for the systems that keep your car performing — from engine repair and brake overhauls to computerized diagnostics and electrical troubleshooting.',
    image: '/images/engine.webp',
    alt: 'Mechanic tightening an engine component with a torque wrench',
    items: [
      'Engine repair and maintenance',
      'Brake system repair',
      'Suspension and steering works',
      'Clutch repair',
      'Gearbox and transmission repair',
      'Car AC service and repair',
      'Oil and filter replacement',
      'Computerized vehicle diagnostics',
      'Battery and electrical works',
      'General mechanical troubleshooting',
    ],
  },
  {
    slug: 'general-car-servicing',
    number: '02',
    title: 'General Car Servicing',
    short: 'Periodic maintenance and preventive care.',
    description:
      'Scheduled servicing and inspections designed to catch issues early and keep your vehicle dependable every day.',
    image: '/images/workshop.webp',
    alt: 'Sedan raised on a lift inside a clean workshop',
    items: [
      'Periodic maintenance',
      'Vehicle inspection',
      'Oil replacement',
      'Filter replacement',
      'Preventive maintenance',
    ],
  },
  {
    slug: 'denting-and-painting',
    number: '03',
    title: 'Denting and Painting',
    short: 'Dent removal, colour matching and refinishing.',
    description:
      'Body panel restoration and automotive painting that returns your car to its original lines and finish.',
    image: '/images/paint.webp',
    alt: 'Painter spraying metallic grey paint on a car door in a paint booth',
    items: [
      'Dent removal',
      'Scratch repair',
      'Automotive painting',
      'Body panel restoration',
      'Colour matching',
      'Exterior refinishing',
    ],
  },
  {
    slug: 'accident-repair',
    number: '04',
    title: 'Accident Repair',
    short: 'Bodywork inspection and vehicle restoration.',
    description:
      'Careful inspection and repair of damaged panels, followed by restoration and exterior refinishing.',
    image: '/images/suspension.webp',
    alt: 'Close view of a car suspension being worked on',
    items: [
      'Damaged body panel repair',
      'Vehicle restoration',
      'Bodywork inspection',
      'Exterior refinishing',
    ],
  },
  {
    slug: 'paint-protection-film',
    number: '05',
    title: 'Paint Protection Film (PPF)',
    short: 'Invisible, full or partial body protection.',
    description:
      'Transparent film that shields your paintwork from scratches, stone chips and everyday road wear.',
    image: '/images/ppf.webp',
    alt: 'Technician applying clear protection film to a black car hood',
    items: [
      'Full-body paint protection film',
      'Partial-body paint protection film',
      'Exterior surface protection',
      'Scratch protection',
    ],
  },
  {
    slug: 'ceramic-and-teflon-coating',
    number: '06',
    title: 'Ceramic and Teflon Coating',
    short: 'Depth, gloss and lasting surface protection.',
    description:
      'Protective coatings that enhance gloss, repel water and make your paint easier to maintain.',
    image: '/images/ceramic.webp',
    alt: 'Water beads on glossy metallic grey paint',
    items: [
      'Ceramic coating',
      'Teflon coating',
      'Gloss enhancement',
      'Automotive surface protection',
    ],
  },
  {
    slug: 'premium-car-detailing',
    number: '07',
    title: 'Premium Car Detailing',
    short: 'Interior and exterior, finished by hand.',
    description:
      'Deep cleaning, paint polishing and meticulous finishing for interiors and exteriors alike.',
    image: '/images/detailing.webp',
    alt: 'Detailer brushing a tan leather car seat',
    items: [
      'Interior detailing',
      'Exterior detailing',
      'Deep cleaning',
      'Paint polishing',
      'Premium vehicle finishing',
    ],
  },
  {
    slug: 'car-washing-and-polishing',
    number: '08',
    title: 'Car Washing and Polishing',
    short: 'Foam wash, vacuuming and polishing.',
    description: 'A thorough foam wash and polish that restores a clean, glossy finish.',
    image: '/images/wash.webp',
    alt: 'Black sports car covered in snow foam during a wash',
    items: ['Foam washing', 'Exterior cleaning', 'Interior vacuuming', 'Professional polishing'],
  },
  {
    slug: 'interior-accessories',
    number: '09',
    title: 'Interior Accessories',
    short: 'Seat covers, floor matting and upgrades.',
    description: 'Tailored interior upgrades that add comfort and protect your cabin.',
    image: '/images/interior.webp',
    alt: 'Car interior with quilted brown seat covers and floor mats',
    items: ['Seat covers', 'Full floor matting', 'Interior upgrades'],
  },
  {
    slug: 'windshield-protection',
    number: '10',
    title: 'Windshield Protection',
    short: 'Protection film and glass surface care.',
    description: 'Film and surface care that helps protect your windshield and improve visibility.',
    image: '/images/headlight.webp',
    alt: 'Illuminated headlight of a black sports car',
    items: ['Windshield protection film', 'Automotive glass surface care'],
  },
  {
    slug: 'electric-vehicle-repair',
    number: '11',
    title: 'Electric Vehicle Repair',
    short: 'EV maintenance and diagnostics.',
    description: 'Maintenance and diagnostics for supported electric vehicles.',
    image: '/images/ev.webp',
    alt: 'Grey electric car plugged into a charger in a workshop',
    items: ['EV maintenance', 'Electric vehicle diagnostics', 'Supported electric vehicle repair services'],
  },
]

export const carBrands = [
  'Maruti Suzuki',
  'Hyundai',
  'Tata',
  'Mahindra',
  'Kia',
  'Toyota',
  'Honda',
  'Volkswagen',
  'Skoda',
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Other',
]
