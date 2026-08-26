// Navigation links used across the website
export const usefulLinks = [
  { id: 1, title: 'Home', href: '/' },
  { id: 2, title: 'Services', href: '#services' },
  { id: 8, title: '3D Studio', href: '#3d-visualizer' },
  { id: 3, title: 'Portfolio', href: '#portfolio' },
  { id: 4, title: 'Packages', href: '#packages' },
  { id: 5, title: 'Testimonials', href: '#testimonials' },
  { id: 6, title: 'FAQ', href: '#faq' },
  { id: 7, title: 'Contact Us', href: '#contact' }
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

// Portfolio/Gallery items
export const portfolioItems = [
  {
    id: 1,
    title: 'Modern 2BHK Floor Plan',
    category: 'plans',
    image: '/img/2d_plan.png',
    desc: 'Vastu-compliant spacious 2BHK layout planning.'
  },
  {
    id: 2,
    title: 'Premium 3D Elevation Design',
    category: 'elevations',
    image: '/img/3d_elevation.png',
    desc: 'Modern house front elevation rendering.'
  },
  {
    id: 3,
    title: 'Corporation Approval Drawing',
    category: 'plans',
    image: '/img/approval_plan_tn.png',
    desc: 'Tamil Nadu municipal standard approval layout.'
  },
  {
    id: 4,
    title: 'Approval Plan (Puducherry)',
    category: 'plans',
    image: '/img/approval_plan_py.png',
    desc: 'Puducherry planning authority standard drawing.'
  },
  {
    id: 5,
    title: 'Ongoing Construction Site',
    category: 'site-photos',
    image: '/img/transforming-residential-construction-in-gambias.png',
    desc: 'Excavation and foundation work execution.'
  },
  {
    id: 6,
    title: 'Completed Residential Villa',
    category: 'site-photos',
    image: '/img/welcome-to-constructions.png',
    desc: 'Finished premium villa design built to perfection.'
  }
];

// Testimonials data
export const testimonialsList = [
  {
    id: 1,
    name: 'R. Rajesh',
    location: 'Neyveli',
    text: 'Unique Constructions delivered our 3D elevation exactly how we imagined it. The team was highly professional and accommodated all our feedback patiently. Vastu compliance is perfect!',
    rating: 5
  },
  {
    id: 2,
    name: 'S. Anbarasan',
    location: 'Cuddalore',
    text: 'மிகவும் திருப்தியான சேவை! 2D பிளான் மற்றும் அப்ரூவல் டிராயிங்ஸ் மிகக் குறுகிய காலத்தில் செய்து கொடுத்தார்கள். பொறியாளர்களின் அணுகுமுறை அருமை.',
    rating: 5
  },
  {
    id: 3,
    name: 'K. Meenakshi',
    location: 'Panruti',
    text: 'Highly recommend them for structural and MEP layouts. Their pricing is extremely transparent and there were absolutely no hidden charges during our consultation.',
    rating: 5
  }
];

// FAQ data
export const faqList = [
  {
    id: 1,
    question: 'ஏன் வாஸ்து சாஸ்திரம் முக்கியம், நீங்கள் அதை பின்பற்றுகிறீர்களா? (Do you plan Vastu-compliant layouts?)',
    answer: 'ஆம், எங்களின் அனைத்து 2D வரைபடங்களும் 100% வாஸ்து சாஸ்திர விதிகளின்படியே வடிவமைக்கப்படுகின்றன. பூஜை அறை, சமையலறை, படுக்கையறை மற்றும் தலைவாசல் ஆகியவற்றின் சரியான திசைகளை வாஸ்து முறைப்படி சரியாக திட்டமிடுகிறோம்.'
  },
  {
    id: 2,
    question: 'How long does it take to design a 3D Elevation or 2D Plan?',
    answer: 'Standard 2D floor plans are delivered within 2-3 working days. Premium 3D front elevations take about 3-5 working days depending on the complexity of the requirements and design feedback.'
  },
  {
    id: 3,
    question: 'Do you provide support for municipal building approval drawings?',
    answer: 'Yes, we provide fully detailed Municipal & Corporation Approval drawings complying with Tamil Nadu (TNDCR) and Puducherry building regulations, ensuring smooth approval for construction permits and bank loans.'
  },
  {
    id: 4,
    question: 'What details are needed to get started with a plan?',
    answer: 'We only need your plot length and width dimensions, facing direction (e.g., East facing), and your basic room requirements (e.g., 2 BHK, car parking, duplex, etc.).'
  },
  {
    id: 5,
    question: 'Do you offer revisions if I want to make changes to the layout?',
    answer: 'Absolutely! We offer layout adjustments and color/material revisions to ensure the final architectural plan and elevation design match your dream home vision completely.'
  }
];
