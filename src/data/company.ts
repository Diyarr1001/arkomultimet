export const COMPANY_INFO = {
  name: 'ARKO Multimet Private Limited',
  shortName: 'ARKO Multimet',
  status: 'Private Limited Company',
  nicCode: 'NIC 24320',
  primaryActivity: 'Casting of non-ferrous metals',
  directors: [
    'Yash Ramesh Mane',
    'Satyajeet Sanjay Patil',
    'Nilam Satyajeet Patil',
  ],
  address: {
    line1: 'Plot No. D-176, Five Star MIDC,',
    line2: 'Kagal, Kolhapur,',
    line3: 'Maharashtra – 416216, India.',
    full: 'Plot No. D-176, Five Star MIDC, Kagal, Kolhapur, Maharashtra – 416216, India.',
  },
  contactPlaceholders: {
    email: 'info@arkomultimet.com',
    emailNote: 'Pending company approval — replace before public launch',
    phone: '+91 (0231) 000-0000',
    phoneNote: 'Pending company approval — replace before public launch',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Capabilities', path: '/manufacturing' },
  { label: 'Products & Alloys', path: '/products' },
  { label: 'Industries', path: '/industries' },
  { label: 'Quality', path: '/quality' },
  { label: 'Infrastructure', path: '/infrastructure' },
  { label: 'Contact', path: '/contact' },
] as const;
