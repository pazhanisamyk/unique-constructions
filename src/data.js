// Navigation links used across the website
export const usefulLinks = [
  { id: 1, title: 'Home', href: '/' },
  { id: 2, title: 'Services', href: '#services' },
  { id: 3, title: 'Packages', href: '#packages' },
  { id: 4, title: 'Pricing', href: '#pricing' },
  { id: 5, title: 'Contact Us', href: '#contact' }
];

// Our Core Services (from Flyer 1)
export const servicesList = [
  {
    id: 1,
    title: '2D House Plans',
    subtitle: 'Smart & Efficient Planning',
    description: 'Detailed, Vastu-compliant layout plans designed to maximize space utility and natural light.',
    icon: 'uil-layer-group'
  },
  {
    id: 2,
    title: '3D Elevation Design',
    subtitle: 'Modern & Premium Elevations',
    description: 'Realistic and premium 3D elevation designs to visualize your dream home before construction.',
    icon: 'uil-cube'
  },
  {
    id: 3,
    title: 'Approval Drawings',
    subtitle: 'Municipal & Bank Approval',
    description: 'Hassle-free preparation of drawings complying with local building codes for fast approvals.',
    icon: 'uil-file-check-alt'
  },
  {
    id: 4,
    title: 'Structural Design',
    subtitle: 'Safe · Strong · Reliable',
    description: 'Expert engineering analysis to ensure your building stands strong, safe, and stable.',
    icon: 'uil-vector-square'
  },
  {
    id: 5,
    title: 'Plumbing & Electrical Layout',
    subtitle: 'Complete MEP Planning',
    description: 'Detailed mechanical, electrical, and plumbing drawings for seamless on-site installations.',
    icon: 'uil-bolt'
  }
];

// Packages Starting From (from Flyer 1)
export const pricingPackages = [
  {
    id: 1,
    name: '2D Plan',
    price: '1,000',
    type: 'ONLY',
    description: 'Smart & Efficient floor plan layouts',
    image: '/img/2d_plan.png',
    details: ['Vastu Compliant', 'Room Dimensions', 'Door & Window Schedule', 'Fast Delivery']
  },
  {
    id: 2,
    name: '3D Elevation',
    price: '3,000',
    type: 'ONLY',
    description: 'Modern & Premium Elevation views',
    image: '/img/3d_elevation.png',
    details: ['Realistic Rendering', 'Multiple Color Combinations', 'Day & Night Lighting', 'High Resolution JPGs']
  },
  {
    id: 3,
    name: 'Approval Plan',
    price: '5,000',
    type: 'ONLY',
    description: 'Municipal & Bank Approval Drawings',
    image: '/img/approval_plan_tn.png',
    details: ['Site Plan & Key Plan', 'Cross Section Details', 'Ready for Submission', 'Architect Sign-off Support']
  }
];

// Key highlights (from Flyer 1 bottom badges)
export const highlights = [
  { id: 1, title: 'Vastu Compliant', icon: 'uil-compass', description: 'Perfect alignment according to traditional architecture' },
  { id: 2, title: 'Fast Approval Support', icon: 'uil-shield-check', description: 'Quick building permit processing and drawings' },
  { id: 3, title: 'Modern Concepts', icon: 'uil-estate', description: 'Contemporary designs styled for modern living' },
  { id: 4, title: 'Affordable Pricing', icon: 'uil-usd-circle', description: 'Best-in-class pricing with no hidden charges' },
  { id: 5, title: '100+ Projects Completed', icon: 'uil-trophy', description: 'Proven track record of building happy homes' }
];

// Tamil highlights (from Flyer 2 bottom badges)
export const tamilHighlights = [
  { id: 1, title: '100% தரமான கட்டுமானம்', subtitle: '100% Quality Construction', icon: 'uil-shield-check' },
  { id: 2, title: 'அனுபவமுள்ள பொறியாளர்கள்', subtitle: 'Experienced Engineers', icon: 'uil-constructor' },
  { id: 3, title: 'நேரத்திற்கு வேலை முடிப்பு', subtitle: 'On-time Completion', icon: 'uil-clock' },
  { id: 4, title: 'மறைமுக செலவு இல்லை', subtitle: 'No Hidden Costs', icon: 'uil-money-bill-slash' },
  { id: 5, title: 'நம்பகமான சேவை', subtitle: 'Reliable Service', icon: 'uil-thumbs-up' }
];
