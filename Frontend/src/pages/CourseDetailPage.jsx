import { useState } from 'react'
import heroLabImg from '../assets/hero-lab.jpg'
import { useRouter } from '../routerContext'

const COURSE_DETAILS_MAP = {
  oscit: {
    slug: 'oscit',
    shortName: 'OS-CIT',
    titleLine1: 'Odisha State Certificate',
    titleHighlight: 'in Information Technology',
    summary:
      'OS-CIT is a government-recognised computer certification offered by OKCL and certified by Odisha State Open University (OSOU), Sambalpur. Learn with daily practical lab hours in Odia & English at Smart Computer Academy, Sabira.',
    stats: [
      { value: '3', label: 'MONTHS' },
      { value: 'Daily 1h', label: 'LAB PRACTICE' },
      { value: '50+', label: 'SESSIONS' },
      { value: '₹4,000', label: 'ALL INCL.' },
    ],
    sections: {
      introduction: {
        badge: 'INTRODUCTION',
        heading: 'OS-CIT — What Is This Course?',
        subheading: 'A government-recognised computer certification designed for all Odisha students',
        englishTitle: 'About OS-CIT (English)',
        englishParas: [
          'OS-CIT (Odisha State Certificate in Information Technology) is a state-recognised computer literacy course offered by Odisha Knowledge Corporation Limited (OKCL). The final examination and certification are conducted by Odisha State Open University (OSOU), Sambalpur.',
          'This course builds a strong foundation in computer basics, MS Office (Word, Excel, PowerPoint), internet usage, email communication, and digital services needed for government jobs and everyday office work.',
          'At Smart Computer Academy, Sabira, every student gets dedicated individual computer practice in our 18-PC lab with guidance in both Odia and English.',
        ],
        odiaTitle: 'ଓଡ଼ିଆ ମାଧ୍ୟମ (About OS-CIT in Odia)',
        odiaParas: [
          'OS-CIT (ଓଡ଼ିଶା ରାଜ୍ୟ ସୂଚନା ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ପ୍ରମାଣପତ୍ର) ହେଉଛି ଓଡ଼ିଶା ଜ୍ଞାନ ନିଗମ ଲିମିଟେଡ୍ (OKCL) ଦ୍ୱାରା ପ୍ରଦାନ କରାଯାଉଥିବା ଏକ ରାଜ୍ୟ-ସ୍ୱୀକୃତିପ୍ରାପ୍ତ କମ୍ପ୍ୟୁଟର ପାଠ୍ୟକ୍ରମ। ଏହାର ଚୂଡ଼ାନ୍ତ ପରୀକ୍ଷା ଏବଂ ପ୍ରମାଣପତ୍ର ଓଡ଼ିଶା ରାଜ୍ୟ ମୁକ୍ତ ବିଶ୍ୱବିଦ୍ୟାଳୟ (OSOU), ସମ୍ବଲପୁର ଦ୍ୱାରା ପରିଚାଳିତ ହୋଇଥାଏ।',
          'ଏହି ପାଠ୍ୟକ୍ରମଟି ସମସ୍ତ ବୟସର ଶିକ୍ଷାର୍ଥୀଙ୍କ ପାଇଁ କମ୍ପ୍ୟୁଟର ଏବଂ ଡିଜିଟାଲ୍ ଦକ୍ଷତାରେ ଏକ ଦୃଢ଼ ଭିତ୍ତିଭୂମି ନିର୍ମାଣ କରିବା ପାଇଁ ଡିଜାଇନ୍ କରାଯାଇଛି। ଏଥିରେ MS Word, Excel, PowerPoint, ଇଣ୍ଟରନେଟ୍ ଏବଂ ସରକାରୀ ଚାକିରି ପାଇଁ ଆବଶ୍ୟକ ଡିଜିଟାଲ୍ କାମ ଶିଖାଯାଏ।',
          'ସ୍ମାର୍ଟ କମ୍ପ୍ୟୁଟର ଏକାଡେମୀ, ସାବିରାରେ ପ୍ରତ୍ୟେକ ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ ଅଲଗା କମ୍ପ୍ୟୁଟରରେ ଦୈନିକ ପ୍ରାକ୍ଟିକାଲ୍ ଅଭ୍ୟାସ ଏବଂ ସହଜ ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ମାଧ୍ୟମରେ ଶିକ୍ଷା ମିଳିଥାଏ।',
        ],
      },
      eligibility: {
        badge: 'ELIGIBILITY',
        heading: 'Who Can Join OS-CIT?',
        subheading: 'Open for school/college students, job seekers, and beginners',
        englishTitle: 'Eligibility Criteria (English)',
        englishParas: [
          'Any student who has passed Class 8 / Class 10 or above can enroll in OS-CIT. No prior computer knowledge is required.',
          'Ideal for OSSSC, OSSC, RI, Amin, Police, and other state government job aspirants who need a valid Govt. Gazette-approved computer certificate.',
        ],
        odiaTitle: 'ଯୋଗ୍ୟତା (Eligibility in Odia)',
        odiaParas: [
          'ଅଷ୍ଟମ / ଦଶମ ଶ୍ରେଣୀ କିମ୍ବା ତା’ଠାରୁ ଅଧିକ ପଢ଼ିଥିବା ଯେକୌଣସି ଛାତ୍ରଛାତ୍ରୀ ଏବଂ ଚାକିରି ଆଶାୟୀ ଏହି କୋର୍ସରେ ନାମ ଲେଖାଇପାରିବେ। ପୂର୍ବରୁ କମ୍ପ୍ୟୁଟର ଜ୍ଞାନ ନଥିଲେ ମଧ୍ୟ ସହଜରେ ଶିଖିପାରିବେ।',
          'OSSSC, OSSC, RI, Amin, Police ଭଳି ସରକାରୀ ପରୀକ୍ଷା ପାଇଁ ଏହି ସାର୍ଟିଫିକେଟ୍ ସମ୍ପୂର୍ଣ୍ଣ ମାନ୍ୟତାପ୍ରାପ୍ତ।',
        ],
      },
      duration: {
        badge: 'DURATION',
        heading: 'Course Duration & Lab Hours',
        subheading: '3 Months structured theory + daily hands-on practical training',
        englishTitle: 'Duration & Learning Format',
        englishParas: [
          'Total duration is 3 Months (approx. 144 hours of guided learning including 50+ structured sessions).',
          'Students attend daily practical lab sessions in our 18-computer lab along with theory explanations using projector and Odia/English notes.',
        ],
        odiaTitle: 'ସମୟସୀମା ଓ ଲ୍ୟାବ୍ (Duration in Odia)',
        odiaParas: [
          'ଏହି କୋର୍ସର ସମୁଦାୟ ଅବଧି ୩ ମାସ। ପ୍ରତିଦିନ ଥିଓରୀ କ୍ଲାସ୍ ସହ ୧ ଘଣ୍ଟାର ପ୍ରାକ୍ଟିକାଲ୍ କମ୍ପ୍ୟୁଟର ଲ୍ୟାବ୍ ଅଭ୍ୟାସ କରାଯାଏ।',
        ],
      },
      examination: {
        badge: 'EXAMINATION',
        heading: 'Assessment & Final Examination',
        subheading: 'ERA continuous assessment + OSOU final online examination',
        englishTitle: 'Exam & Certification Process',
        englishParas: [
          'Students complete interactive ERA (eLearning Revolution for All) practice sessions during the course using their Student ERA ID & Password.',
          'After completing internal marks, students appear for the official final online examination conducted by OSOU / OKCL to receive their verified certificate.',
        ],
        odiaTitle: 'ପରୀକ୍ଷା ପ୍ରକ୍ରିୟା (Examination in Odia)',
        odiaParas: [
          'କୋର୍ସ ସମୟରେ ପ୍ରତ୍ୟେକ ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ ERA User ID ଓ Password ମିଳିଥାଏ, ଯାହା ମାଧ୍ୟମରେ ସେମାନେ ଅଭ୍ୟାସ ଓ ଆଭ୍ୟନ୍ତରୀଣ ମୂଲ୍ୟାଙ୍କନ କରନ୍ତି।',
          'କୋର୍ସ ଶେଷରେ OSOU / OKCL ଦ୍ୱାରା ପରିଚାଳିତ ଅନଲାଇନ୍ ପରୀକ୍ଷା ପାସ୍ କଲା ପରେ ସରକାରୀ ପ୍ରମାଣପତ୍ର ପ୍ରଦାନ କରାଯାଏ।',
        ],
      },
      syllabus: {
        badge: 'SYLLABUS',
        heading: 'Complete OS-CIT Syllabus',
        subheading: 'Practical office, internet, and digital productivity modules',
        englishTitle: 'Modules Covered',
        englishParas: [
          '1. Computer Fundamentals, Windows OS & File Management | 2. MS Word (Documents, Letters, Resume, Formatting) | 3. MS Excel (Formulas, Tables, Charts, Data Entry) | 4. MS PowerPoint (Presentations & Slides).',
          '5. Internet Browsing, Email, Online Govt. Portals & Form Fill-up | 6. Cyber Safety, Digital Payments & Everyday Office Tools.',
        ],
        odiaTitle: 'ପାଠ୍ୟକ୍ରମ ବିଷୟବସ୍ତୁ (Syllabus in Odia)',
        odiaParas: [
          'କମ୍ପ୍ୟୁଟର ମୌଳିକ ଜ୍ଞାନ, Windows, MS Word, MS Excel, MS PowerPoint, ଇଣ୍ଟରନେଟ୍, ଇମେଲ୍, ଅନଲାଇନ୍ ସରକାରୀ ଫର୍ମ ଆବେଦନ ଏବଂ ସାଇବର୍ ସୁରକ୍ଷା ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରାକ୍ଟିକାଲ୍ ଭାବେ ଶିଖାଯାଏ।',
        ],
      },
      schedule: {
        badge: 'SCHEDULE & FEES',
        heading: 'Batch Timings & Admission',
        subheading: 'Flexible morning & afternoon batches at Sabira center',
        englishTitle: 'Batch Timings & How to Enroll',
        englishParas: [
          'Morning Batches: 7:00 AM – 10:00 AM | Afternoon & Evening Batches: 3:00 PM – 8:00 PM.',
          'Documents needed for admission: Passport Photo, Signature, and Aadhaar Card. You can apply online directly from our Admission page.',
        ],
        odiaTitle: 'ବ୍ୟାଚ୍ ସମୟ ଓ ନାମଲେଖା (Schedule in Odia)',
        odiaParas: [
          'ସକାଳ ୭:୦୦ ରୁ ୧୦:୦୦ ଏବଂ ଅପରାହ୍ଣ ୩:୦୦ ରୁ ୮:୦୦ ମଧ୍ୟରେ ସୁବିଧାଜନକ ବ୍ୟାଚ୍ ଉପଲବ୍ଧ। ନାମଲେଖା ପାଇଁ ଫଟୋ, ଦସ୍ତଖତ ଏବଂ ଆଧାର କାର୍ଡ ସହ ଅନଲାଇନ୍ କିମ୍ବା ଏକାଡେମୀରେ ଆବେଦନ କରନ୍ତୁ।',
        ],
      },
    },
  },
  'oscit-a': {
    slug: 'oscit-a',
    shortName: "OS-CIT 'A'",
    titleLine1: "OS-CIT 'A' Certificate",
    titleHighlight: 'in Office Automation & IT',
    summary:
      "6-month intermediate program combining OS-CIT fundamentals with advanced MS Office, data entry, formatting, and office productivity skills — certified by OKCL & OSOU.",
    stats: [
      { value: '6', label: 'MONTHS' },
      { value: 'Daily 1h', label: 'LAB PRACTICE' },
      { value: '2', label: 'MODULES' },
      { value: '₹9,000', label: 'ALL INCL.' },
    ],
    sections: {
      introduction: {
        badge: 'INTRODUCTION',
        heading: "OS-CIT 'A' — What Is This Course?",
        subheading: '6-month job-focused intermediate computer & office automation course',
        englishTitle: "About OS-CIT 'A' (English)",
        englishParas: [
          "OS-CIT 'A' is a 6-month certificate program by OKCL and OSOU that goes beyond basic computer literacy into real office automation, advanced Excel spreadsheets, speed typing, and document preparation.",
          'Ideal for students aiming for Data Entry Operator, Office Assistant, and clerical positions in government and private offices.',
        ],
        odiaTitle: "ଓଡ଼ିଆ ମାଧ୍ୟମ (About OS-CIT 'A' in Odia)",
        odiaParas: [
          "OS-CIT 'A' ହେଉଛି ୬ ମାସର ଏକ ମଧ୍ୟମ ସ୍ତରୀୟ କମ୍ପ୍ୟୁଟର କୋର୍ସ। ଏଥିରେ ମୌଳିକ କମ୍ପ୍ୟୁଟର ଜ୍ଞାନ ସହ ଆଡଭାନ୍ସଡ୍ Excel, ଡାଟା ଏଣ୍ଟ୍ରି, ସ୍ପିଡ୍ ଟାଇପିଂ ଏବଂ ଅଫିସ୍ ଡକ୍ୟୁମେଣ୍ଟେସନ୍ ଉପରେ ବିଶେଷ ତାଲିମ ଦିଆଯାଏ।",
        ],
      },
      eligibility: {
        badge: 'ELIGIBILITY',
        heading: "Who Can Join OS-CIT 'A'?",
        subheading: 'Class 10 / +2 students and job seekers',
        englishTitle: 'Eligibility Criteria',
        englishParas: [
          'Minimum Class 10 pass (or equivalent). Suitable for beginners as well as students who want deeper practical Excel & typing mastery.',
        ],
        odiaTitle: 'ଯୋଗ୍ୟତା (Odia)',
        odiaParas: [
          'ଦଶମ କିମ୍ବା ଯୁକ୍ତ ୨ (+2) ପାସ୍ କରିଥିବା ଛାତ୍ରଛାତ୍ରୀ ଏବଂ ଡାଟା ଏଣ୍ଟ୍ରି / ଅଫିସ୍ ଚାକିରି ଆଶାୟୀଙ୍କ ପାଇଁ ସର୍ବୋତ୍ତମ।',
        ],
      },
      duration: {
        badge: 'DURATION',
        heading: '6 Months Structured Training',
        subheading: 'Daily lab practice + project assignments',
        englishTitle: 'Duration & Lab Hours',
        englishParas: [
          '6 Months total duration with daily 1-hour hands-on computer lab and guided typing/data-entry exercises.',
        ],
        odiaTitle: 'ସମୟସୀମା (Odia)',
        odiaParas: [
          '୬ ମାସ ଅବଧି ମଧ୍ୟରେ ପ୍ରତିଦିନ ପ୍ରାକ୍ଟିକାଲ୍ ଲ୍ୟାବ୍, ଟାଇପିଂ ଅଭ୍ୟାସ ଏବଂ ଅଫିସ୍ ପ୍ରୋଜେକ୍ଟ କାମ ଶିଖାଯାଏ।',
        ],
      },
      examination: {
        badge: 'EXAMINATION',
        heading: 'ERA + Final OSOU Exam',
        subheading: 'Online assessment & verified certificate',
        englishTitle: 'Examination Pattern',
        englishParas: [
          'Includes ERA internal assignments plus the OSOU / OKCL final online examination covering both OS-CIT and optional office automation subject.',
        ],
        odiaTitle: 'ପରୀକ୍ଷା (Odia)',
        odiaParas: [
          'ERA ପ୍ରାକ୍ଟିସ୍ ଏବଂ OSOU ଚୂଡ଼ାନ୍ତ ଅନଲାଇନ୍ ପରୀକ୍ଷା ପାସ୍ କଲା ପରେ ୬ ମାସର ସାର୍ଟିଫିକେଟ୍ ମିଳିଥାଏ।',
        ],
      },
      syllabus: {
        badge: 'SYLLABUS',
        heading: "OS-CIT 'A' Syllabus",
        subheading: 'OS-CIT + Advanced Office Automation',
        englishTitle: 'Key Modules',
        englishParas: [
          'Includes full OS-CIT core + Advanced MS Word (Mail Merge, Reports), Advanced MS Excel (VLOOKUP, Pivot Tables, Formulas), Data Entry & Typing Speed Practice.',
        ],
        odiaTitle: 'ପାଠ୍ୟକ୍ରମ (Odia)',
        odiaParas: [
          'MS Word, ଆଡଭାନ୍ସଡ୍ Excel ଫର୍ମୁଲା, Pivot Table, ଡାଟା ଏଣ୍ଟ୍ରି, ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ଟାଇପିଂ ଏବଂ ଅଫିସ୍ ପ୍ରୋଜେକ୍ଟ ଅନ୍ତର୍ଭୁକ୍ତ।',
        ],
      },
      schedule: {
        badge: 'SCHEDULE & FEES',
        heading: 'Batch Timings & Admission',
        subheading: 'Morning & evening batches at Sabira',
        englishTitle: 'Batches & Enrollment',
        englishParas: [
          'Flexible morning (7 AM – 10 AM) and afternoon/evening (3 PM – 8 PM) batches. Apply online via the Admission page.',
        ],
        odiaTitle: 'ବ୍ୟାଚ୍ ଓ ନାମଲେଖା (Odia)',
        odiaParas: [
          'ସକାଳ ଓ ଅପରାହ୍ଣ ବ୍ୟାଚ୍ ଉପଲବ୍ଧ। ଅନଲାଇନ୍ ଆଡମିଶନ୍ ଫର୍ମ ମାଧ୍ୟମରେ ଆଜି ହିଁ ନାମ ଲେଖାନ୍ତୁ।',
        ],
      },
    },
  },
  'oscit-a-plus': {
    slug: 'oscit-a-plus',
    shortName: "OS-CIT 'A+'",
    titleLine1: "OS-CIT 'A+' 1-Year",
    titleHighlight: 'Diploma in Information Technology',
    summary:
      'Complete 1-year diploma covering OS-CIT, Tally Prime with GST, DTP Graphic Design, and Web Basics — ideal for accounting, design, and government/private jobs.',
    stats: [
      { value: '12', label: 'MONTHS' },
      { value: '4', label: 'SUBJECTS' },
      { value: 'Tally', label: 'WITH GST' },
      { value: '₹19,000', label: 'ALL INCL.' },
    ],
    sections: {
      introduction: {
        badge: 'INTRODUCTION',
        heading: "OS-CIT 'A+' — 1-Year Diploma",
        subheading: 'Complete career-ready diploma in accounting, design & office IT',
        englishTitle: "About OS-CIT 'A+' (English)",
        englishParas: [
          "OS-CIT 'A+' is a comprehensive 1-year diploma program combining OS-CIT core skills with 3 career-focused optional subjects including Tally Prime (GST), DTP & Graphic Design, and Web Design Basics.",
          'Students graduate with strong multi-domain practical skills ready for office administration, accounting, DTP, and self-employment.',
        ],
        odiaTitle: "ଓଡ଼ିଆ ମାଧ୍ୟମ (About OS-CIT 'A+' in Odia)",
        odiaParas: [
          "OS-CIT 'A+' ହେଉଛି ୧ ବର୍ଷର ସମ୍ପୂର୍ଣ୍ଣ ଡିପ୍ଲୋମା କୋର୍ସ। ଏଥିରେ କମ୍ପ୍ୟୁଟର ମୌଳିକ ଶିକ୍ଷା ସହ Tally Prime (GST), DTP (Photoshop, CorelDraw) ଏବଂ ୱେବ୍ ଡିଜାଇନ୍ ବେସିକ୍ସ ଶିଖାଯାଏ।",
        ],
      },
      eligibility: {
        badge: 'ELIGIBILITY',
        heading: 'Who Can Join?',
        subheading: 'Class 10 / +2 / Graduate students',
        englishTitle: 'Eligibility',
        englishParas: [
          'Minimum Class 10 pass. Best suited for +2, graduate students, and job seekers looking for a recognized 1-year IT Diploma.',
        ],
        odiaTitle: 'ଯୋଗ୍ୟତା (Odia)',
        odiaParas: [
          'ଦଶମ, +2 କିମ୍ବା ସ୍ନାତକ ଛାତ୍ରଛାତ୍ରୀ ଏବଂ ଆକାଉଣ୍ଟିଂ ଓ ଡିଜାଇନିଂ କ୍ଷେତ୍ରରେ କ୍ୟାରିଅର୍ କରିବାକୁ ଚାହୁଁଥିବା ପ୍ରାର୍ଥୀଙ୍କ ପାଇଁ ଉପଯୁକ୍ତ।',
        ],
      },
      duration: {
        badge: 'DURATION',
        heading: '12 Months (1 Year) Diploma',
        subheading: 'In-depth lab sessions & real-world projects',
        englishTitle: 'Duration',
        englishParas: [
          '12 Months full program with daily practical lab hours, GST billing exercises, and DTP design projects.',
        ],
        odiaTitle: 'ସମୟସୀମା (Odia)',
        odiaParas: [
          'ସମ୍ପୂର୍ଣ୍ଣ ୧୨ ମାସର ଡିପ୍ଲୋମା କୋର୍ସ, ଯେଉଁଥିରେ ପ୍ରତିଦିନ ପ୍ରାକ୍ଟିକାଲ୍ ଲ୍ୟାବ୍ ଓ ପ୍ରୋଜେକ୍ଟ କାମ କରାଯାଏ।',
        ],
      },
      examination: {
        badge: 'EXAMINATION',
        heading: 'Diploma Assessment & Certification',
        subheading: 'ERA + OSOU Diploma Examination',
        englishTitle: 'Examination',
        englishParas: [
          'Students complete ERA modules and appear for the OSOU / OKCL final examination to earn the 1-year Diploma certificate.',
        ],
        odiaTitle: 'ପରୀକ୍ଷା (Odia)',
        odiaParas: [
          'ERA ଏବଂ OSOU ଚୂଡ଼ାନ୍ତ ପରୀକ୍ଷା ପାସ୍ କଲା ପରେ ୧ ବର୍ଷର ଡିପ୍ଲୋମା ସାର୍ଟିଫିକେଟ୍ ମିଳିଥାଏ।',
        ],
      },
      syllabus: {
        badge: 'SYLLABUS',
        heading: 'Complete Diploma Syllabus',
        subheading: 'Office + Tally GST + DTP + Web Basics',
        englishTitle: 'Modules Included',
        englishParas: [
          'MS Office Suite | Tally Prime with GST (Company Creation, Vouchers, GST Returns, Billing) | DTP (Photoshop, CorelDraw, PageMaker) | HTML & CSS Web Basics.',
        ],
        odiaTitle: 'ପାଠ୍ୟକ୍ରମ (Odia)',
        odiaParas: [
          'MS Office, Tally Prime (GST ବିଲିଂ), DTP ଗ୍ରାଫିକ୍ ଡିଜାଇନ୍ (Photoshop/CorelDraw) ଏବଂ HTML/CSS ୱେବ୍ ଡିଜାଇନ୍ ଶିଖାଯାଏ।',
        ],
      },
      schedule: {
        badge: 'SCHEDULE & FEES',
        heading: 'Batch Timings & Admission',
        subheading: 'Apply online or visit Sabira center',
        englishTitle: 'Schedule',
        englishParas: [
          'Morning (7 AM – 10 AM) and Afternoon/Evening (3 PM – 8 PM) batches available throughout the year.',
        ],
        odiaTitle: 'ବ୍ୟାଚ୍ ଓ ନାମଲେଖା (Odia)',
        odiaParas: [
          'ସକାଳ ଓ ସନ୍ଧ୍ୟା ବ୍ୟାଚ୍ ଉପଲବ୍ଧ। Admission ପେଜ୍‌କୁ ଯାଇ ଅନଲାଇନ୍ ନାମ ଲେଖାନ୍ତୁ।',
        ],
      },
    },
  },
  pgdca: {
    slug: 'pgdca',
    shortName: 'PGDCA',
    titleLine1: 'Post Graduate Diploma',
    titleHighlight: 'in Computer Applications',
    summary:
      '1-year advanced professional diploma in Programming (C, C++, Python), SQL Database, Office Automation, and Tally Prime (GST) — ideal for graduates and govt./IT careers.',
    stats: [
      { value: '12', label: 'MONTHS' },
      { value: 'SQL/C++', label: 'PROGRAMMING' },
      { value: 'Tally', label: 'WITH GST' },
      { value: '₹12,000', label: 'ALL INCL.' },
    ],
    sections: {
      introduction: {
        badge: 'INTRODUCTION',
        heading: 'PGDCA — What Is This Course?',
        subheading: 'Professional 1-year diploma for graduates & IT career aspirants',
        englishTitle: 'About PGDCA (English)',
        englishParas: [
          'PGDCA (Post Graduate Diploma in Computer Applications) is a 1-year advanced computer qualification covering software programming, database management, office automation, Tally Prime, and live project work.',
          'Widely valued for Odisha government technical posts, banking, teaching (OAV/KVS), and IT support roles.',
        ],
        odiaTitle: 'ଓଡ଼ିଆ ମାଧ୍ୟମ (About PGDCA in Odia)',
        odiaParas: [
          'PGDCA (Post Graduate Diploma in Computer Applications) ହେଉଛି ୧ ବର୍ଷର ଉଚ୍ଚତର ପ୍ରଫେସନାଲ୍ କମ୍ପ୍ୟୁଟର ଡିପ୍ଲୋମା। ଏଥିରେ ପ୍ରୋଗ୍ରାମିଂ, ଡାଟାବେସ୍, ଅଫିସ୍ ଅଟୋମେସନ୍, Tally Prime ଏବଂ ପ୍ରୋଜେକ୍ଟ ୱାର୍କ ଶିଖାଯାଏ।',
        ],
      },
      eligibility: {
        badge: 'ELIGIBILITY',
        heading: 'Who Can Join PGDCA?',
        subheading: 'Graduates (+3) & final-year degree students',
        englishTitle: 'Eligibility',
        englishParas: [
          'Graduates (+3 Arts/Science/Commerce) or equivalent degree holders. Final-year students can also enroll.',
        ],
        odiaTitle: 'ଯୋଗ୍ୟତା (Odia)',
        odiaParas: [
          'ଯୁକ୍ତ ୩ (+3) ସ୍ନାତକ କିମ୍ବା ସମତୁଲ୍ୟ ଡିଗ୍ରୀ ପାସ୍ କରିଥିବା ଛାତ୍ରଛାତ୍ରୀଙ୍କ ପାଇଁ ଏହି ଡିପ୍ଲୋମା ସର୍ବୋତ୍ତମ।',
        ],
      },
      duration: {
        badge: 'DURATION',
        heading: '12 Months Intensive Training',
        subheading: 'Coding lab + database + project work',
        englishTitle: 'Duration',
        englishParas: [
          '1 Year (2 Semesters) with daily hands-on coding, SQL queries, Tally GST, and final live project submission.',
        ],
        odiaTitle: 'ସମୟସୀମା (Odia)',
        odiaParas: [
          '୧ ବର୍ଷ (୨ଟି ସେମିଷ୍ଟାର୍) ମଧ୍ୟରେ ଦୈନିକ ପ୍ରାକ୍ଟିକାଲ୍ କୋଡିଂ, ଡାଟାବେସ୍ ଏବଂ ପ୍ରୋଜେକ୍ଟ ପ୍ରସ୍ତୁତି କରାଯାଏ।',
        ],
      },
      examination: {
        badge: 'EXAMINATION',
        heading: 'Semester Exams & Project',
        subheading: 'Theory, practical lab test & project viva',
        englishTitle: 'Examination',
        englishParas: [
          'Evaluated through theory exams, practical coding/office tests, and a final project submission.',
        ],
        odiaTitle: 'ପରୀକ୍ଷା (Odia)',
        odiaParas: [
          'ଥିଓରୀ, ପ୍ରାକ୍ଟିକାଲ୍ ଟେଷ୍ଟ ଏବଂ ପ୍ରୋଜେକ୍ଟ ମୂଲ୍ୟାଙ୍କନ ପରେ PGDCA ଡିପ୍ଲୋମା ସାର୍ଟିଫିକେଟ୍ ପ୍ରଦାନ କରାଯାଏ।',
        ],
      },
      syllabus: {
        badge: 'SYLLABUS',
        heading: 'PGDCA Syllabus',
        subheading: 'Programming, DBMS, Office Automation & Tally',
        englishTitle: 'Core Subjects',
        englishParas: [
          'Computer Fundamentals & OS | MS Office & Internet | Programming in C, C++ & Python Basics | Database Management (SQL / MS Access) | Tally Prime with GST | Web Design & Live Project.',
        ],
        odiaTitle: 'ପାଠ୍ୟକ୍ରମ (Odia)',
        odiaParas: [
          'C, C++, Python ପ୍ରୋଗ୍ରାମିଂ, SQL ଡାଟାବେସ୍, ଆଡଭାନ୍ସଡ୍ MS Office, Tally Prime (GST) ଏବଂ ୱେବ୍ ପ୍ରୋଜେକ୍ଟ ଅନ୍ତର୍ଭୁକ୍ତ।',
        ],
      },
      schedule: {
        badge: 'SCHEDULE & FEES',
        heading: 'Batch Timings & Admission',
        subheading: 'Flexible timings for college students & job seekers',
        englishTitle: 'Schedule',
        englishParas: [
          'Morning (7 AM – 10 AM) and Afternoon/Evening (3 PM – 8 PM) batches available at Smart Computer Academy, Sabira.',
        ],
        odiaTitle: 'ବ୍ୟାଚ୍ ଓ ନାମଲେଖା (Odia)',
        odiaParas: [
          'ସକାଳ ଓ ଅପରାହ୍ଣ ବ୍ୟାଚ୍ ଉପଲବ୍ଧ। ଅନଲାଇନ୍ ଆଡମିଶନ୍ ପେଜ୍‌ରୁ ଆବେଦନ କରନ୍ତୁ।',
        ],
      },
    },
  },
}

const SECTION_NAV = [
  { id: 'introduction', icon: '📘', label: 'Introduction' },
  { id: 'eligibility', icon: '🎯', label: 'Eligibility' },
  { id: 'duration', icon: '⏱️', label: 'Duration' },
  { id: 'examination', icon: '📝', label: 'Examination' },
  { id: 'syllabus', icon: '📚', label: 'Syllabus' },
  { id: 'schedule', icon: '📅', label: 'Schedule & Fees' },
]

function CourseDetailPage({ courseSlug = 'oscit' }) {
  const { navigate } = useRouter()
  const [activeSectionId, setActiveSectionId] = useState('introduction')

  const course = COURSE_DETAILS_MAP[courseSlug] || COURSE_DETAILS_MAP.oscit
  const activeSection = course.sections[activeSectionId] || course.sections.introduction

  return (
    <div className="bg-white text-[#0B1F3A] font-['Inter','Noto_Sans_Odia',system-ui,sans-serif]">
      {/* Top Announcement Strip (Blue & White) */}
      <div className="bg-[#0B1F3A] px-4 py-2.5 text-center text-xs font-semibold text-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <span>
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Live Enrollment Open — Sabira Batch
          </span>
          <span>🏛️ OSOU Certified · OKCL Authorized Partner</span>
          <span>📞 +91 7978322472</span>
        </div>
      </div>

      {/* Hero Banner (White & Soft Blue) */}
      <section className="border-b border-blue-100 bg-gradient-to-br from-[#eff6ff] via-[#f6faff] to-white py-9 sm:py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1180px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div>
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#114b8b] sm:text-xs">
                🏛️ OKCL · Govt. of Odisha
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 sm:text-xs">
                ✓ OSOU Certified
              </span>
              <span className="rounded-full border border-blue-200 bg-white px-3 py-1 text-[11px] font-bold text-[#0B1F3A] sm:text-xs">
                ★ 4.9 Rating
              </span>
            </div>

            <h1 className="mt-4 text-[26px] leading-tight font-extrabold tracking-tight text-[#0B1F3A] sm:text-[36px] lg:text-[42px]">
              {course.titleLine1}{' '}
              <span className="text-[#114b8b] underline decoration-[#3B82F6] decoration-4 underline-offset-6">
                {course.titleHighlight}
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:mt-4 sm:text-[15.5px]">
              {course.summary}
            </p>

            {/* 4 Key Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-4 sm:gap-4">
              {course.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-blue-100 bg-white p-3 shadow-2xs">
                  <strong className="block text-lg font-extrabold text-[#114b8b] sm:text-xl">{stat.value}</strong>
                  <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase sm:text-[10.5px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="rounded-2xl border border-blue-100 bg-white p-3.5 shadow-lg sm:p-4">
            <img
              src={heroLabImg}
              alt={`${course.shortName} practical computer lab`}
              className="h-[185px] w-full rounded-xl object-cover sm:h-[220px]"
            />
            <div className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <strong className="block text-sm font-extrabold text-[#0B1F3A]">
                  {course.shortName} · Practical Lab Training
                </strong>
                <span className="text-xs text-slate-500">Odia &amp; English · Sabira Center</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/admission')}
                className="w-full rounded-xl bg-[#114b8b] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0B1F3A] sm:w-auto sm:py-2"
              >
                Enroll Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Enrollment Strip */}
      <div className="border-b border-blue-100 bg-white px-4 py-4">
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-2.5 text-xs font-bold text-[#0B1F3A] sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-2 sm:text-sm">
          <span className="flex items-center">
            <span className="mr-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#114b8b] text-[11px] text-white">
              1
            </span>
            Apply Online
          </span>
          <span className="hidden text-blue-300 sm:inline">›</span>
          <span className="flex items-center">
            <span className="mr-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#114b8b] text-[11px] text-white">
              2
            </span>
            Select Batch
          </span>
          <span className="hidden text-blue-300 sm:inline">›</span>
          <span className="flex items-center">
            <span className="mr-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#114b8b] text-[11px] text-white">
              3
            </span>
            Daily Practical Lab
          </span>
          <span className="hidden text-blue-300 sm:inline">›</span>
          <span className="flex items-center">
            <span className="mr-1.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#114b8b] text-[11px] text-white">
              4
            </span>
            Get OSOU Certificate
          </span>
        </div>
      </div>

      {/* Interactive Sidebar + Detailed Course Content (White & Blue) */}
      <section className="bg-[#f4f8ff] py-9 sm:py-12 lg:py-16">
        <div className="mx-auto grid w-full max-w-[1180px] gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-[270px_1fr] lg:items-start">
          {/* Left Sticky Navigation (2-col compact on mobile, sticky rail on desktop) */}
          <aside className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm lg:sticky lg:top-[92px]">
            <h2 className="text-base font-extrabold text-[#0B1F3A]">
              {course.shortName} Course Details
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">Select a section below</p>

            <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-4 lg:grid-cols-1 lg:gap-1.5">
              {SECTION_NAV.map((item) => {
                const isActive = activeSectionId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSectionId(item.id)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition-all sm:gap-3 sm:px-3.5 sm:py-2.5 sm:text-sm ${isActive
                      ? 'bg-[#114b8b] text-white shadow-sm'
                      : 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-[#114b8b] lg:bg-transparent'
                      }`}
                  >
                    <span>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => navigate('/courses')}
                className="w-full rounded-xl border border-blue-200 bg-blue-50 py-2 text-xs font-bold text-[#114b8b] transition-colors hover:bg-blue-100"
              >
                ← View All Courses
              </button>
            </div>
          </aside>

          {/* Right Detailed Content */}
          <div className="space-y-6">
            {/* Blue Header Card */}
            <div className="rounded-2xl bg-gradient-to-r from-[#114b8b] via-[#1759a5] to-[#0B1F3A] p-6 text-white shadow-md sm:p-8">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
                {activeSection.badge}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                {activeSection.heading}
              </h2>
              <p className="mt-1.5 text-sm text-blue-100 sm:text-base">
                {activeSection.subheading}
              </p>
            </div>

            {/* English Detail Card */}
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-lg font-extrabold text-[#0B1F3A]">
                <span className="h-5 w-1 rounded-full bg-[#114b8b]" aria-hidden="true" />
                {activeSection.englishTitle}
              </h3>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600">
                {activeSection.englishParas.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            {/* Odia Detail Card */}
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8" lang="or">
              <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-lg font-extrabold text-[#114b8b]">
                <span className="h-5 w-1 rounded-full bg-[#114b8b]" aria-hidden="true" />
                {activeSection.odiaTitle}
              </h3>
              <div className="mt-4 space-y-3 text-[15.5px] leading-[1.85] text-slate-700">
                {activeSection.odiaParas.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Bar (Blue & White) */}
      <div className="bg-[#114b8b] px-4 py-6 text-white">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4">
          <div>
            <strong className="block text-base font-extrabold">
              {course.shortName} by Smart Computer Academy, Sabira
            </strong>
            <span className="text-xs text-blue-100">
              OSOU Certified · OKCL Approved · Admissions Open
            </span>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
            <button
              type="button"
              onClick={() => navigate('/admission')}
              className="w-full rounded-xl bg-white px-5 py-2.5 text-sm font-extrabold text-[#114b8b] shadow-sm transition-colors hover:bg-blue-50 sm:w-auto"
            >
              Apply for Admission →
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:w-auto"
            >
              Talk to Our Team
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailPage
