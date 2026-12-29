export const COMPANY_INFO = {
  name: 'ARKO Multimet Private Limited',
  shortName: 'ARKO Multimet',
  status: 'Private Limited Company',
  nicCode: 'NIC 24320',
  primaryActivity: 'Casting of non-ferrous metals',
  directors: [
    'Satyajeet Sanjay Patil',
    'Nilam Satyajeet Patil',
    'Yash Ramesh Mane',
  ],
  address: {
    line1: 'Plot No. D-176, Five Star MIDC,',
    line2: 'Kagal, Kolhapur,',
    line3: 'Maharashtra – 416216, India.',
    full: 'Plot No. D-176, Five Star MIDC, Kagal, Kolhapur, Maharashtra – 416216, India.',
  },
  contactPlaceholders: {
    email: 'info@arkomultimet.com',
    emailNote: 'Official corporate email (configurable placeholder)',
    phone: '+91 (0231) 000-0000',
    phoneNote: 'Official telephone (configurable placeholder)',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Industries', path: '/industries' },
  { label: 'Manufacturing', path: '/manufacturing' },
  { label: 'Quality', path: '/quality' },
  { label: 'Infrastructure', path: '/infrastructure' },
  { label: 'Contact', path: '/contact' },
] as const;
