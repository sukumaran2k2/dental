export interface DentalService {
  id: string;
  name: string;
  tagline: string;
  duration: string;
  careBadge: string;
  description: string;
  highlights: string[];
  iconType: 'checkup' | 'whitening' | 'aligners' | 'implant' | 'rootcanal' | 'pediatric';
}

export interface OrthodonticProblem {
  id: string;
  name: string;
  description: string;
}

export interface OrthodonticOption {
  id: string;
  name: string;
  badge: string;
  summary: string;
  bestFor: string;
  benefits: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ClinicSpecialist {
  id: string;
  name: string;
  role: string;
  credentials: string;
  availability: string;
  bio: string;
  specialties: string[];
  accentColor: string;
  initials: string;
}

export interface PatientHighlight {
  id: string;
  reviewerLabel: string;
  treatment: string;
  rating: number;
  quote: string;
  tag: string;
}

export const CLINIC_INFO = {
  name: "Dr. Agila's Dental Clinic",
  subtitle: 'Multi Speciality Dental Clinic, Implant & Laser Centre',
  doctorFull: 'Dr. E. Agila, BDS., MDS.',
  doctorTitle: 'Dental Surgeon, Periodontist & Implantologist',
  addressLine1: 'No. 45, Renugambal Nagar',
  addressLandmark: 'Opposite Sai Baba Temple, OMR',
  cityStatePin: 'Kelambakkam, Chennai - 603 103',
  fullAddress:
    "Dr. Agila's Dental Clinic, No. 45, Renugambal Nagar, Kelambakkam, Chennai - 603 103",
  phoneDisplay: '78452 61103',
  phoneHref: 'tel:+917845261103',
  whatsappHref: 'https://wa.me/917845261103',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dr.Agila%27s+dental+clinic+No.+45+Renugambal+Nagar+Kelambakkam+Chennai+603103',
  shareUrl: 'https://share.google/qU3Ct3rZ8SCdp1VhZ',
  rating: '5.0',
  reviewCount: 103,
  timingsMorning: '10:00 AM – 1:00 PM',
  timingsEvening: '4:00 PM – 9:00 PM',
  hoursShort: 'Mon – Sat: 10 AM – 1 PM & 4 PM – 9 PM',
  hoursSunday: 'Sunday: By Appointment',
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'orthodontic-treatment',
    name: 'Orthodontic Treatment',
    tagline: 'Bringing teeth together — braces & clear aligners',
    duration: '30–45 min consult',
    careBadge: 'Braces & Aligners',
    description:
      'Correct gapped, crooked, protruded teeth and open bites with ceramic, self-ligating, lingual, metal braces, or invisible clear aligners.',
    highlights: ['Clear Aligners & Ceramic Braces', 'Self-Ligating & Lingual', 'Metal Braces'],
    iconType: 'aligners',
  },
  {
    id: 'implants-periodontics',
    name: 'Dental Implants & Periodontics',
    tagline: 'Specialized gum care & implantology by Dr. E. Agila',
    duration: '60–90 min',
    careBadge: 'MDS Specialist Care',
    description:
      'Specialist periodontal gum therapy, flap/laser gum procedures, and precision dental implants for strong, natural tooth replacement.',
    highlights: ['Periodontist & Implantologist led', 'Laser gum treatment', 'Natural crown finish'],
    iconType: 'implant',
  },
  {
    id: 'laser-dentistry',
    name: 'Laser Dentistry & Whitening',
    tagline: 'Gentle laser care & brighter enamel',
    duration: '45–60 min',
    careBadge: 'Laser Centre',
    description:
      'Minimally invasive laser dental procedures for gum contouring, pain-free soft-tissue care, and enamel-safe teeth whitening.',
    highlights: ['Minimal bleeding & faster healing', 'Low sensitivity', 'Modern laser equipment'],
    iconType: 'whitening',
  },
  {
    id: 'fixed-prosthodontics',
    name: 'Crowns, Bridges & Prosthetics',
    tagline: 'Fixed prosthodontics & maxillofacial prosthetics',
    duration: '45 min',
    careBadge: 'Fixed Prosthodontics',
    description:
      'Durable zirconia and ceramic crowns, fixed dental bridges, and custom maxillofacial prosthetics crafted for natural bite comfort.',
    highlights: ['Custom shade matching', 'Zirconia & ceramic crowns', 'Comfortable bite fit'],
    iconType: 'checkup',
  },
  {
    id: 'root-canal-therapy',
    name: 'Gentle Root Canal & Oral Surgery',
    tagline: 'Toothache relief & wisdom tooth care',
    duration: '45–60 min',
    careBadge: 'Pain Relief',
    description:
      'Comfortable rotary root canal therapy to save natural teeth, alongside sterile oral and maxillofacial surgical extractions.',
    highlights: ['Rotary precision endodontics', 'Wisdom tooth extraction', 'Comfort-first anesthesia'],
    iconType: 'rootcanal',
  },
  {
    id: 'kids-family-dentistry',
    name: 'Preventive & Family Dentistry',
    tagline: 'Checkups, scaling & kids dental care',
    duration: '30–40 min',
    careBadge: 'All Ages',
    description:
      'Routine dental checkups, ultrasonic scaling, tooth-colored fillings, and fear-free preventive dental visits for children and adults.',
    highlights: ['Ultrasonic gentle scaling', 'Child-friendly visits', 'Evening slots till 9 PM'],
    iconType: 'pediatric',
  },
];

export const ORTHODONTIC_PROBLEMS: OrthodonticProblem[] = [
  {
    id: 'gapped-teeth',
    name: 'Gapped Teeth',
    description: 'Closes noticeable spaces between front or side teeth for a balanced smile line.',
  },
  {
    id: 'crooked-teeth',
    name: 'Crooked Teeth',
    description: 'Gently rotates and aligns crowded or overlapping teeth so they are easier to clean.',
  },
  {
    id: 'protruded-teeth',
    name: 'Protruded Teeth',
    description: 'Brings forward-tilted upper teeth back into healthy lip and jaw harmony.',
  },
  {
    id: 'open-bite',
    name: 'Open Bite',
    description: 'Guides upper and lower teeth together for comfortable biting and clearer speech.',
  },
];

export const ORTHODONTIC_OPTIONS: OrthodonticOption[] = [
  {
    id: 'clear-aligners',
    name: 'Clear Aligners',
    badge: 'Virtually Invisible',
    summary:
      'Removable, transparent custom trays that gradually guide teeth into position without brackets or wires.',
    bestFor: 'Working professionals, teens & adults seeking discreet alignment',
    benefits: ['Removable for meals & brushing', 'No metal brackets or wires', 'Smooth, comfortable fit'],
    imageUrl: '/images/orthodontics/clear-aligners.jpg',
    imageAlt: 'Person gently fitting a transparent clear dental aligner over natural teeth',
  },
  {
    id: 'ceramic-braces',
    name: 'Ceramic Braces',
    badge: 'Tooth-Colored',
    summary:
      'Aesthetic tooth-colored brackets that blend naturally with your enamel while delivering fixed-brace precision.',
    bestFor: 'Mild to complex alignment cases wanting subtle aesthetics',
    benefits: ['Blends with natural tooth shade', 'Strong & reliable correction', 'Stain-resistant ceramic'],
    imageUrl: '/images/orthodontics/ceramic-braces.jpg',
    imageAlt: 'Close-up natural smile showing clear ceramic orthodontic brackets on teeth',
  },
  {
    id: 'self-ligating',
    name: 'Self-Ligating Braces',
    badge: 'Low Friction',
    summary:
      'Advanced clip-mechanism brackets that hold the archwire without elastic ties, reducing friction and chair time.',
    bestFor: 'Faster, gentler tooth movement with fewer adjustment visits',
    benefits: ['No elastic tie staining', 'Easier to brush around', 'Fewer follow-up adjustments'],
    imageUrl: '/images/orthodontics/self-ligating-braces.jpg',
    imageAlt: 'Natural smile with compact self-ligating orthodontic brackets without elastic ties',
  },
  {
    id: 'lingual-braces',
    name: 'Lingual Braces',
    badge: 'Hidden Behind Teeth',
    summary:
      'Precision brackets bonded to the inner (tongue-facing) surface of teeth so they remain completely hidden from view.',
    bestFor: 'Full fixed-orthodontic control with zero front-facing visibility',
    benefits: ['100% hidden from the front', 'Custom-contoured comfort', 'Effective for complex bites'],
    imageUrl: '/images/orthodontics/lingual-braces.jpg',
    imageAlt: 'Inner lingual surface of teeth fitted with orthodontic brackets and archwire',
  },
  {
    id: 'metal-braces',
    name: 'Metal Braces',
    badge: 'Classic & Durable',
    summary:
      'Time-tested stainless steel brackets offering dependable precision for every type of bite and crowding correction.',
    bestFor: 'Comprehensive alignment for kids, teens, and complex bite cases',
    benefits: ['Highest durability', 'Predictable complex movement', 'Cost-effective option'],
    imageUrl: '/images/orthodontics/metal-braces.jpg',
    imageAlt: 'Close-up natural smile with classic stainless steel metal dental braces',
  },
];

export const CLINIC_SPECIALISTS: ClinicSpecialist[] = [
  {
    id: 'dr-agila',
    name: 'Dr. E. Agila, BDS., MDS.',
    role: 'Dental Surgeon, Periodontist & Implantologist',
    credentials: 'MDS (Periodontics & Implantology) • Chief Consultant',
    availability: 'Mon–Sat: 10 AM–1 PM & 4 PM–9 PM',
    bio: 'Founder of Dr. Agila’s Dental Clinic, specializing in periodontal gum care, dental implants, laser dentistry, and gentle patient-centered consultations.',
    specialties: ['Periodontics', 'Dental Implants', 'Laser Dentistry'],
    accentColor: '#0F4C5C',
    initials: 'EA',
  },
  {
    id: 'orthodontic-unit',
    name: 'Orthodontic Care Unit',
    role: 'Braces & Clear Aligner Specialists',
    credentials: 'Ceramic, Self-Ligating, Lingual, Metal & Aligners',
    availability: 'By Appointment',
    bio: 'Comprehensive smile alignment solutions ("Bringing Teeth Together") for gapped, crooked, protruded teeth and open bites across all age groups.',
    specialties: ['Clear Aligners', 'Ceramic & Self-Ligating', 'Lingual & Metal Braces'],
    accentColor: '#0D9488',
    initials: 'OC',
  },
  {
    id: 'prosthodontics-surgical-unit',
    name: 'Prosthodontic & Oral Surgery Care',
    role: 'Crowns, Bridges & Surgical Specialists',
    credentials: 'Fixed Prosthodontics & Maxillofacial Care',
    availability: 'By Appointment',
    bio: 'Dedicated restorative and surgical care including zirconia crowns, maxillofacial prosthetics, and comfortable wisdom tooth extractions.',
    specialties: ['Fixed Prosthodontics', 'Oral Surgery', 'Maxillofacial Care'],
    accentColor: '#0284C7',
    initials: 'PS',
  },
];

export const PATIENT_HIGHLIGHTS: PatientHighlight[] = [
  {
    id: 'h1',
    reviewerLabel: 'Kelambakkam Patient',
    treatment: 'Periodontal & Implant Care',
    rating: 5,
    quote:
      'Dr. E. Agila explains every step clearly and makes you feel completely comfortable. Spotlessly clean clinic in Renugambal Nagar.',
    tag: '5.0 ★ Google Review',
  },
  {
    id: 'h2',
    reviewerLabel: 'OMR Resident',
    treatment: 'Evening Visit & Root Canal',
    rating: 5,
    quote:
      'The 4 PM to 9 PM evening slot is so convenient after office hours. Painless treatment and very supportive clinic staff.',
    tag: '5.0 ★ Google Review',
  },
  {
    id: 'h3',
    reviewerLabel: 'Family Consultation',
    treatment: 'Orthodontic & Laser Care',
    rating: 5,
    quote:
      'Modern multi-speciality setup with clear options for braces and aligners. Truly a 5-star dental clinic in Kelambakkam.',
    tag: '5.0 ★ Google Review',
  },
];

export const TIME_SLOTS = [
  { id: '10:00', label: '10:00 AM', period: 'Morning (10–1)' },
  { id: '11:00', label: '11:00 AM', period: 'Morning (10–1)' },
  { id: '12:00', label: '12:00 PM', period: 'Morning (10–1)' },
  { id: '16:30', label: '4:30 PM', period: 'Evening (4–9)' },
  { id: '18:00', label: '6:00 PM', period: 'Evening (4–9)' },
  { id: '19:30', label: '7:30 PM', period: 'Evening (4–9)' },
];
