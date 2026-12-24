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
  { label: 'Courses', to: '/courses' },
  { label: 'Admission', to: '/admission' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Studio', to: '/studio' },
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
  'Certificate Courses',
  'Diploma Courses',
]

export const COURSES = [
  {
    id: 'oscit',
    detailSlug: 'oscit',
    title: 'OS-CIT',
    category: 'Certificate Courses',
    duration: '3 Months',
    level: 'Govt. Certified',
    mode: 'Classroom',
    price: '₹4,000',
    installmentNote: 'Easy monthly installments',
    installments: [
      { label: 'At Admission', amount: '₹2,000' },
      { label: 'Month 1', amount: '₹1,000' },
      { label: 'Month 2', amount: '₹1,000' },
    ],
    included: ['Admission Fee', 'Course Fee', 'Study Material Fee', 'Exam Fee', 'Certificate Fee'],
    featured: true,
    description:
      'Odisha State Certificate in Information Technology (OKCL & OSOU Certified) — ideal for students and government job aspirants.',
    highlights: [
      'MS Word, Excel & PowerPoint',
      'Internet, email & online govt. portals',
      'OKCL & OSOU Sambalpur certification',
      'Daily practical lab in Odia & English',
    ],
  },
  {
    id: 'oscit-a',
    detailSlug: 'oscit-a',
    title: "OS-CIT 'A'",
    category: 'Certificate Courses',
    duration: '6 Months',
    level: 'Intermediate',
    mode: 'Classroom',
    price: '₹9,000',
    installmentNote: 'Easy monthly installments during course',
    installments: [
      { label: 'At Admission', amount: '₹4,000' },
      { label: 'Balance', amount: '₹5,000' },
    ],
    included: ['Admission Fee', 'Course Fee', 'Study Material Fee', 'Exam Fee', 'Certificate Fee'],
    featured: true,
    description:
      'Certificate Course of Odisha State Certificate in Information Technology with office automation and data entry.',
    highlights: [
      'Full OS-CIT core curriculum',
      'Advanced Excel & office automation',
      'Data entry & Odia/English typing',
      'Daily practical computer lab',
    ],
  },
  {
    id: 'oscit-a-plus',
    detailSlug: 'oscit-a-plus',
    title: "OS-CIT 'A+'",
    category: 'Diploma Courses',
    duration: '12 Months',
    level: 'Diploma',
    mode: 'Classroom',
    price: '₹19,000',
    installmentNote: 'Easy monthly installments during course',
    installments: [
      { label: 'At Admission', amount: '₹7,000' },
      { label: 'Balance', amount: '₹12,000' },
    ],
    included: ['Admission Fee', 'Course Fee', 'Study Material Fee', 'Exam Fee', 'Certificate Fee'],
    featured: true,
    description:
      'Diploma Course of Odisha State Certificate in IT covering Tally Prime with GST, DTP Graphic Design, and Web Basics.',
    highlights: [
      'Tally Prime with GST billing',
      'DTP (Photoshop, CorelDraw)',
      'HTML & CSS web design basics',
      '1-year OSOU & OKCL Diploma',
    ],
  },
  {
    id: 'pgdca',
    detailSlug: 'pgdca',
    title: 'PGDCA',
    category: 'Diploma Courses',
    duration: '12 Months',
    level: 'Post Graduate Diploma',
    mode: 'Classroom',
    price: '₹12,000',
    installmentNote: 'Easy monthly installments during course',
    installments: [
      { label: 'At Admission', amount: '₹5,000' },
      { label: 'Balance', amount: '₹7,000' },
    ],
    included: ['Admission Fee', 'Course Fee', 'Study Material Fee', 'Exam Fee', 'Certificate Fee'],
    featured: true,
    description:
      'Post Graduate Diploma in Computer Applications covering C, C++, Python basics, SQL Database, Office Automation & Tally Prime.',
    highlights: [
      'C, C++ & Python programming basics',
      'SQL Database & MS Access',
      'Tally Prime (GST) & Office Suite',
      'Live project work & govt. job ready',
    ],
  },
]

export const STUDIO_FEATURE = {
  heading: 'Smart Creative Studio · ଆମର ଭିଡିଓ ପ୍ରଡକ୍ସନ୍',
  description:
    'ପ୍ରତି ସପ୍ତାହରେ ନୂଆ YouTube ଭିଡିଓ, ଇଭେଣ୍ଟ ଫିଲ୍ମ, 9:16 Reels ଏବଂ Before & After Color Grading ନମୁନା।',
  ctaLabel: 'Watch and get a quote',
  featuredLabel: 'Featured Studio Showreel',
  sampleVideos: [
    {
      id: 'yt-1',
      title: 'HRUDAYARA GEETA · ମ୍ୟୁଜିକ୍ ଭିଡିଓ',
      category: 'YouTube Music',
      duration: '05:18',
      summary:
        'ଆମ ନିଜସ୍ୱ YouTube ଚ୍ୟାନେଲ୍ ପାଇଁ 4K Music Video ସୁଟିଂ, ସିନେମାଟିକ୍ କଲର୍ ଗ୍ରେଡିଂ ଏବଂ Studio Audio Mastering।',
    },
    {
      id: 'yt-2',
      title: 'NAGEN NEWS · ଲାଇଭ୍ ନ୍ୟୁଜ୍ ବୁଲେଟିନ୍',
      category: 'News & Media',
      duration: '06:40',
      summary:
        'Fast-paced news editing, lower-third Odia graphics, voiceover clarity, and broadcast-ready YouTube packaging.',
    },
    {
      id: 'yt-3',
      title: 'Odia Wedding & Event Highlight · ବାହାଘର ଫିଲ୍ମ',
      category: 'Wedding & Events',
      duration: '04:30',
      summary:
        'Multi-cam wedding & cultural event highlights edited with licensed music, smooth transitions, and emotional storytelling.',
    },
    {
      id: 'yt-4',
      title: '9:16 Business Promo & Reels · ବିଜ୍ଞାପନ',
      category: 'Reels & Ads',
      duration: '00:55',
      summary:
        'ଦୋକାନ, ସ୍କୁଲ୍ ଓ ବ୍ୟବସାୟ ପାଇଁ ଆକର୍ଷଣୀୟ Instagram Reels, YouTube Shorts ଏବଂ WhatsApp Status ପ୍ରମୋ ଭିଡିଓ।',
    },
    {
      id: 'yt-5',
      title: 'Before & After Color Grading · କଲର୍ ଗ୍ରେଡିଂ',
      category: 'Post-Production',
      duration: '02:15',
      summary:
        'ସାଧାରଣ raw camera footage କୁ cinematic LUTs, skin-tone balance, ଏବଂ studio sound design ସହ ପ୍ରୋ ଲୁକ୍।',
    },
    {
      id: 'yt-6',
      title: 'Educational & Coaching Video · ଶିକ୍ଷାଗତ ଭିଡିଓ',
      category: 'EdTech Shoot',
      duration: '08:20',
      summary:
        'Smart board / green screen recording, clear Odia & English slide overlays, and noise-free audio mixing.',
    },
    {
      id: 'yt-7',
      title: 'Stage Show & Cultural Festival · ସାଂସ୍କୃତିକ ଉତ୍ସବ',
      category: 'Live Coverage',
      duration: '03:45',
      summary:
        'Full event recap with dynamic crowd cuts, stage audio sync, and fast 48-hour highlight delivery.',
    },
    {
      id: 'yt-8',
      title: 'YouTube Intro, Logo & Thumbnail Pack · ବ୍ରାଣ୍ଡିଂ',
      category: 'Channel Branding',
      duration: '01:30',
      summary:
        'Custom channel intro animation, subscribe pop-ups, ଏବଂ high-CTR Odia + English YouTube Thumbnails।',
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
