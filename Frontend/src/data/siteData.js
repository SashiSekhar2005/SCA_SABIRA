import indian1 from '../assets/testimonials/indian-1.jpg'
import indian2 from '../assets/testimonials/indian-2.jpg'
import indian3 from '../assets/testimonials/indian-3.jpg'
import indian4 from '../assets/testimonials/indian-4.jpg'
import indian5 from '../assets/testimonials/indian-5.jpg'
import indian6 from '../assets/testimonials/indian-6.jpg'
import indian7 from '../assets/testimonials/indian-7.jpg'
import indian8 from '../assets/testimonials/indian-8.jpg'

export const SITE_BRAND = {
  primary: 'Smart',
  secondary: 'Computer Academy & Studio',
  fullName: 'Smart Computer Academy & Studio',
  owner: 'Madhusmita Sahoo',
  startedYear: '2022',
  notice:
    'Admissions Open: Practical Computer Courses & Creative Video Studio Batches.',
  address: 'Near SBI ATM, Station Bazar, Sabira, Odisha',
  phones: ['7978322472', '9937670299'],
  email: 'Smartcomputer.Sabira@gmail.com',
  mapUrl: 'https://maps.app.goo.gl/w3caQA6Q2esF56ZJ8',
  youtubeUrl: 'https://www.youtube.com/results?search_query=HRUDAYARA+GEETA+NAGEN+NEWS',
  hours: '7:00 AM – 10:00 AM · 3:00 PM – 8:00 PM',
  areasServed: 'Sabira, Talanagar, Makanpur, Bainada, Mangarajpur & Madhusudanpur',
  languages: 'Odia & English',
  facilities:
    '18 Computers · 1 Theory Room · 1 Practical Lab · Internet, Projector & Power Backup',
  youtubeChannels: [
    'HRUDAYARA GEETA (Music Production)',
    'NAGEN NEWS (News Updates)',
  ],
  contactLine:
    'Near SBI ATM, Station Bazar, Sabira, Odisha · 7978322472 / 9937670299 · Smartcomputer.Sabira@gmail.com',
}

export function buildWhatsAppUrl(
  message = 'Hello Smart Computer Academy & Studio! I visited your website and would like to enquire about your computer courses and creative studio services.'
) {
  return `https://wa.me/91${SITE_BRAND.phones[0]}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Academy', to: '/academy' },
  { label: 'Registration', to: '/registration' },
  { label: 'Studio', to: '/studio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const STATS = [
  { value: '500+', label: 'Students Trained', tone: 'blue' },
  { value: '12+', label: 'Career Courses', tone: 'blue' },
  { value: '200+', label: 'Videos Edited', tone: 'purple' },
  { value: '8 yrs', label: 'Teaching & Studio Exp.', tone: 'orange' },
]

export const STUDENTS_CORNER = [
  {
    badge: 'Learning Mode',
    title: 'Classroom & Online Access',
    description:
      'Attend guided practical lab sessions in person or revise lessons anytime with structured notes.',
  },
  {
    badge: 'Practice',
    title: 'Mock Tests & Lab Assignments',
    description:
      'Regular hands-on assignments and practice tests to build speed, accuracy, and exam confidence.',
  },
  {
    badge: 'Credentials',
    title: 'Course Certificates & Portfolios',
    description:
      'Earn completion certificates along with real project files for office, accounting, web, and editing roles.',
  },
  {
    badge: 'Support',
    title: 'Doubt Clearing & Career Guidance',
    description:
      'Small batch mentoring, resume tips, and guidance for jobs, freelancing, and YouTube growth.',
  },
]

export const ACADEMY_HIGHLIGHTS = [
  {
    title: '18 Computers & Practical Lab',
    description:
      '1 dedicated theory room and 1 practical computer lab with 18 systems, internet, projector, and power backup.',
  },
  {
    title: 'Odia & English Guidance',
    description:
      'Step-by-step teaching in both Odia and English for students from Sabira, Talanagar, Makanpur, Bainada, Mangarajpur & Madhusudanpur.',
  },
  {
    title: 'Placement & Career Support',
    description:
      'Job-oriented training, resume preparation, practical portfolios, and placement assistance.',
  },
  {
    title: 'YouTube & Creative Studio',
    description:
      'In-house production team running HRUDAYARA GEETA (Music Production) and NAGEN NEWS (News Updates) alongside client video editing.',
  },
]

export const COURSE_CATEGORIES = [
  'All Courses',
  'Office & Basics',
  'Accounting & Tally',
  'Web & Programming',
  'Video & Design',
]

export const COURSES = [
  {
    id: 'computer-basics',
    title: 'Computer Basics & AI',
    category: 'Office & Basics',
    duration: '3 months',
    level: 'Beginner',
    mode: 'Classroom / Online',
    price: '₹3,500',
    featured: true,
    description:
      'Build a strong foundation in operating systems, MS Office, internet essentials, and everyday AI productivity tools.',
    highlights: [
      'Windows & file management',
      'MS Word, Excel & PowerPoint',
      'Email, internet & AI productivity basics',
      'Daily practical lab sessions',
    ],
  },
  {
    id: 'tally-with-gst',
    title: 'Tally Prime with GST',
    category: 'Accounting & Tally',
    duration: '4 months',
    level: 'Job oriented',
    mode: 'Classroom / Online',
    price: '₹6,000',
    featured: true,
    description:
      'Hands-on accounting, inventory management, GST billing, and return filing workflows tailored for office roles.',
    highlights: [
      'Accounting fundamentals & vouchers',
      'GST invoicing & tax computation',
      'Inventory & payroll management',
      'Real-world business case studies',
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing & YouTube',
    category: 'Video & Design',
    duration: '3 months',
    level: 'Creative',
    mode: 'Classroom',
    price: '₹8,000',
    featured: true,
    description:
      'Learn storytelling, timeline editing, color grading, audio mixing, and YouTube/reels export workflows.',
    highlights: [
      'Premiere Pro, CapCut & DaVinci workflow',
      'YouTube pacing, cuts & motion graphics',
      'Color correction & sound design',
      'Portfolio project in the Creative Studio',
    ],
  },
  {
    id: 'advanced-excel',
    title: 'Advanced Excel & Data Tools',
    category: 'Office & Basics',
    duration: '2 months',
    level: 'Intermediate',
    mode: 'Classroom / Online',
    price: '₹4,500',
    featured: false,
    description:
      'Master formulas, pivot tables, dashboards, MIS reporting, and data cleaning for corporate and office jobs.',
    highlights: [
      'XLOOKUP, INDEX-MATCH & nested formulas',
      'Pivot tables & interactive dashboards',
      'Data validation & MIS automation',
      'Practical office assignment sets',
    ],
  },
  {
    id: 'web-development',
    title: 'Full-Stack Web Design',
    category: 'Web & Programming',
    duration: '6 months',
    level: 'Career Track',
    mode: 'Classroom / Online',
    price: '₹12,000',
    featured: false,
    description:
      'Design and build responsive websites and web apps from scratch using HTML, CSS, JavaScript, and React.',
    highlights: [
      'HTML5, CSS3 & responsive layouts',
      'Modern JavaScript & DOM projects',
      'React frontend components & routing',
      'Live portfolio deployment project',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic & UI Design',
    category: 'Video & Design',
    duration: '4 months',
    level: 'Creative',
    mode: 'Classroom',
    price: '₹7,500',
    featured: false,
    description:
      'Create social media creatives, thumbnails, branding kits, and clean UI layouts using industry design tools.',
    highlights: [
      'Photoshop & Illustrator essentials',
      'YouTube thumbnails & social branding',
      'Print layouts, posters & banners',
      'Client-ready design portfolio',
    ],
  },
]

export const STUDIO_FEATURE = {
  heading: 'From the Studio',
  description:
    'New entertainment videos every week, plus before and after samples of our editing.',
  ctaLabel: 'Watch and get a quote',
  featuredLabel: 'Featured YouTube video',
  sampleVideos: [
    {
      id: 'yt-1',
      title: 'Weekly Entertainment & Vlogs',
      category: 'YouTube Channel',
      duration: '08:42',
      summary: 'High-retention YouTube storytelling, dynamic pacing, and custom graphics.',
    },
    {
      id: 'yt-2',
      title: 'Before & After Color Grade Reel',
      category: 'Editing Breakdown',
      duration: '02:15',
      summary: 'Raw camera footage transformed with cinematic color grading and sound design.',
    },
    {
      id: 'yt-3',
      title: 'Wedding Highlight Film Sample',
      category: 'Creative Studio',
      duration: '04:30',
      summary: 'Multi-cam wedding highlights edited with licensed music and smooth transitions.',
    },
    {
      id: 'yt-4',
      title: 'Business Promo & Reels Pack',
      category: 'Commercial',
      duration: '01:10',
      summary: 'Short-form vertical reels crafted for local brands, events, and academies.',
    },
  ],
}

export const STUDIO_SERVICES = [
  {
    title: 'YouTube Video Production',
    description: 'Scripting support, multi-cam editing, thumbnails, and channel-ready exports.',
  },
  {
    title: 'Wedding & Event Films',
    description: 'Cinematic highlight reels, full-event edits, and color-graded keepsake films.',
  },
  {
    title: 'Reels & Promotional Edits',
    description: 'Fast-paced short-form videos for businesses, creators, and social campaigns.',
  },
]

export const GALLERY_ITEMS = [
  { id: 'lab', label: 'Computer lab', category: 'Computer Lab', bg: '#bfdbfe' },
  { id: 'wedding', label: 'Wedding film', category: 'Creative Studio', bg: '#ddd6fe' },
  { id: 'event', label: 'Annual event', category: 'Events', bg: '#fde68a' },
  { id: 'shoot', label: 'Shoot day', category: 'Creative Studio', bg: '#c7d2fe' },
  { id: 'classroom', label: 'Practical batch', category: 'Computer Lab', bg: '#bae6fd' },
  { id: 'studio-edit', label: 'Editing suite', category: 'Creative Studio', bg: '#e9d5ff' },
]

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Subham Mohanty',
    role: 'OS-CIT & Tally Prime Student',
    photo: indian1,
    rating: 5,
    quote:
      'Practical lab sessions and clear GST billing examples helped me build real confidence. The PDF notes in the Student Portal make revision super easy.',
  },
  {
    id: 't2',
    name: 'Priyanka Das',
    role: 'DCA Student · Sabira',
    photo: indian2,
    rating: 5,
    quote:
      'Teachers explain every concept patiently in Odia and English. Daily hands-on practice on individual computers made MS Office and internet skills effortless.',
  },
  {
    id: 't3',
    name: 'Prakash Nayak',
    role: 'Parent of PGDCA Student',
    photo: indian3,
    rating: 5,
    quote:
      'Personal attention in small batches and regular progress updates give parents complete peace of mind. A very supportive computer academy in Sabira.',
  },
  {
    id: 't4',
    name: 'Ananya Panda',
    role: 'Creative Studio Client',
    photo: indian4,
    rating: 5,
    quote:
      'We booked Smart Creative Studio for our family event photography and highlight reel. Crisp editing, warm colours, and on-time delivery.',
  },
  {
    id: 't5',
    name: 'Rakesh Behera',
    role: 'O LEVEL Student',
    photo: indian5,
    rating: 5,
    quote:
      'Mock tests and structured lab assignments prepared me well for my exams. The faculty guides every student step by step.',
  },
  {
    id: 't6',
    name: 'Mamata Rout',
    role: 'Parent of OS-CIT Student',
    photo: indian6,
    rating: 5,
    quote:
      'Safe, disciplined environment with flexible morning and evening batches. My daughter learned computer basics and typing very quickly.',
  },
  {
    id: 't7',
    name: 'Bikash Jena',
    role: 'Video Editing & Studio Client',
    photo: indian7,
    rating: 5,
    quote:
      'Great audio-video production quality for YouTube songs and reels. Very professional team and reasonable pricing.',
  },
  {
    id: 't8',
    name: 'Sradha Mishra',
    role: 'CCC & Summer Course Student',
    photo: indian8,
    rating: 5,
    quote:
      'Joining the summer batch was the best decision. Practical projects and friendly guidance helped me master Excel and PowerPoint fast.',
  },
]
