// Central content model for KBN University (Khaja Bandanawaz University, Kalaburagi)
// Based on official records from https://www.kbn.university/

export const university = {
  name: "Khaja Bandanawaz University",
  shortName: "KBNU",
  tagline: "Educating Humanity",
  motto: "Knowledge · Service · Character",
  founded: 2018,
  act: "Established under Karnataka State Act No. 18 of 2018",
  accreditation: "UGC Recognized Religious Minority University",
  city: "Kalaburagi (Gulbarga), Karnataka, India",
  pincode: "585104",
  email: "admissions@kbn.university",
  officialEmail: "info@kbn.university",
  phone: "+91 90351 22065",
  helpline: "+91 8472 268800",
  address: "KBNU Campus, Rauza-e-Buzurg, Kalaburagi, Karnataka 585104",
  chancellor: "Dr. Syed Shah Khusro Hussaini",
  proChancellor: "Dr. Syed Mustafa Hussaini",
  viceChancellor: "Prof. (Dr.) Ali Raza Moosvi",
  registrar: "Dr. Ruksar Fatima",
};

export const announcements = [
  { id: 1, title: "Admissions Open for Academic Year 2026-27 across UG & PG Programs", tag: "Admissions", date: "Latest" },
  { id: 2, title: "Khaja Bandanawaz Teaching Hospital expands free community healthcare camps", tag: "Community", date: "Active" },
  { id: 3, title: "Faculty of Engineering announces new B.Tech specializations in AI & Data Science", tag: "Academics", date: "New" },
  { id: 4, title: "National Research Seminar on Deccani Sufi Heritage & Regional Literature", tag: "Research", date: "Upcoming" },
];

export const stats = [
  { label: "Established Year", value: "2018", suffix: "", detail: "State Legislative Act No. 18" },
  { label: "Academic Faculties", value: "9", suffix: "+", detail: "Spanning Health, Tech & Arts" },
  { label: "Degree Programs", value: "50", suffix: "+", detail: "UG, PG, Diploma & PhD" },
  { label: "Campus Area", value: "56,676", suffix: " m²", detail: "State-of-the-Art Infrastructure" },
  { label: "Teaching Hospital", value: "1000", suffix: "+ Beds", detail: "24/7 Clinical Emergency Care" },
  { label: "Active Students", value: "4,500", suffix: "+", detail: "From Across India & Abroad" },
];

export const leadership = [
  {
    role: "Chancellor",
    name: "Dr. Syed Shah Khusro Hussaini",
    bio: "Eminent scholar, visionary leader and President of Khaja Education Society, dedicated to uplifting education in North Karnataka.",
    icon: "crown"
  },
  {
    role: "Pro-Chancellor",
    name: "Dr. Syed Mustafa Hussaini",
    bio: "Guiding force behind academic innovation, hospital modernization and global institutional linkages.",
    icon: "award"
  },
  {
    role: "Vice-Chancellor",
    name: "Prof. (Dr.) Ali Raza Moosvi",
    bio: "Leading academic administrator fostering research excellence, accreditation and interdisciplinary curriculum design.",
    icon: "user-check"
  },
  {
    role: "Registrar",
    name: "Dr. Ruksar Fatima",
    bio: "Overseeing university operations, governance, student welfare and institutional quality assurance.",
    icon: "shield-check"
  }
];

export const faculties = [
  {
    slug: "medicine",
    name: "Faculty of Medical Sciences",
    short: "Medical",
    summary:
      "World-class MBBS and postgraduate medical training integrated with Khaja Bandanawaz Teaching Hospital.",
    details: "Equipped with modern operation theaters, ICUs, diagnostic labs, and simulation units providing hands-on clinical exposure from year one.",
    programs: ["MBBS (Bachelor of Medicine & Surgery)", "MD (Doctor of Medicine)", "MS (Master of Surgery)", "B.Sc. Allied Health Sciences"],
    icon: "stethoscope",
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    badge: "1000+ Bed Hospital"
  },
  {
    slug: "engineering",
    name: "Faculty of Engineering & Technology",
    short: "Engineering",
    summary:
      "Future-focused engineering education in Computer Science, Artificial Intelligence, Electronics, Civil, and Mechanical Engineering.",
    details: "Featuring state-of-the-art robotics labs, IoT testing centers, cloud computing infrastructure, and industry co-op internships.",
    programs: ["B.Tech Computer Science & Engg", "B.Tech AI & Machine Learning", "B.Tech Electronics & Comm", "B.Tech Civil & Mechanical", "M.Tech & PhD"],
    icon: "cpu",
    gradient: "from-blue-600 via-indigo-600 to-slate-800",
    badge: "AI & Tech Hub"
  },
  {
    slug: "nursing",
    name: "Faculty of Nursing",
    short: "Nursing",
    summary:
      "Excellence in compassionate clinical nursing education, patient care ethics, and hospital rotations.",
    details: "Recognized by Indian Nursing Council (INC), offering clinical training at the super-specialty university hospital.",
    programs: ["B.Sc. Nursing", "M.Sc. Nursing", "Post Basic B.Sc Nursing", "GNM Diploma"],
    icon: "heart-pulse",
    gradient: "from-rose-600 via-pink-600 to-red-700",
    badge: "INC Recognized"
  },
  {
    slug: "law",
    name: "Faculty of Law",
    short: "Law",
    summary:
      "Integrated 5-year legal studies and LLM programs featuring moot courts, legal aid clinics, and judicial clerkships.",
    details: "Approved by Bar Council of India (BCI). Rigorous training in constitutional law, corporate jurisprudence, and human rights.",
    programs: ["BA LLB (Hons) 5-Year Integrated", "BBA LLB (Hons) 5-Year Integrated", "LLM Corporate Law", "LLM Criminal Law"],
    icon: "scale",
    gradient: "from-amber-600 via-orange-600 to-yellow-700",
    badge: "BCI Approved"
  },
  {
    slug: "education",
    name: "Faculty of Education",
    short: "Education",
    summary:
      "Preparing transformative educators through modern pedagogy, digital learning techniques, and school mentorship.",
    details: "NCTE approved programs emphasizing child psychology, curriculum design, inclusive teaching, and educational technology.",
    programs: ["B.Ed (Bachelor of Education)", "M.Ed (Master of Education)", "Diploma in Elementary Education"],
    icon: "graduation-cap",
    gradient: "from-purple-600 via-indigo-600 to-violet-800",
    badge: "NCTE Approved"
  },
  {
    slug: "commerce-management",
    name: "Faculty of Commerce & Management",
    short: "Management",
    summary:
      "Empowering business leaders, financial analysts, and entrepreneurs with practical industry insights.",
    details: "Focusing on corporate strategy, fintech, digital marketing, analytics, and startup incubation.",
    programs: ["BBA (Bachelor of Business Admin)", "B.Com (Honours)", "MBA (Finance, HR, Marketing)", "Ph.D. in Management"],
    icon: "briefcase",
    gradient: "from-teal-600 via-emerald-700 to-slate-900",
    badge: "Startup Incubator"
  },
  {
    slug: "sciences",
    name: "Faculty of Sciences",
    short: "Sciences",
    summary:
      "Fundamental and applied research across Biotechnology, Chemistry, Physics, Mathematics, and Computer Science.",
    details: "Advanced research laboratories funded by national agencies, encouraging interdisciplinary scientific discovery.",
    programs: ["B.Sc. Biotechnology & Microbiology", "B.Sc. Physics, Chem, Math", "M.Sc. Chemistry & Bio", "M.Sc. Mathematics"],
    icon: "flask-conical",
    gradient: "from-cyan-600 via-blue-600 to-indigo-800",
    badge: "Advanced Labs"
  },
  {
    slug: "arts-humanities",
    name: "Faculty of Arts & Social Sciences",
    short: "Humanities",
    summary:
      "Fostering critical thinking, social responsibility, journalism, and cultural studies.",
    details: "Comprehensive programs in media studies, history, political science, sociology, and social work.",
    programs: ["BA (Journalism, English, History)", "MA Sociology & Political Sci", "Master of Social Work (MSW)"],
    icon: "book-open",
    gradient: "from-amber-700 via-orange-700 to-red-800",
    badge: "Media Studio"
  },
  {
    slug: "languages",
    name: "Faculty of Languages",
    short: "Languages",
    summary:
      "Preserving linguistic heritage and comparative literature across Arabic, Persian, Urdu, Kannada, and English.",
    details: "Specialized focus on oriental languages, manuscript preservation, translation studies, and Deccani literary history.",
    programs: ["BA in Arabic, Persian, Urdu, English", "MA in Comparative Literature", "Diploma in Translation Studies"],
    icon: "languages",
    gradient: "from-emerald-700 via-teal-800 to-slate-900",
    badge: "Heritage Center"
  },
];

export const campusFacilities = [
  {
    title: "Khaja Bandanawaz Teaching Hospital",
    desc: "1000+ bed tertiary care super-specialty teaching hospital providing round-the-clock emergency medical services, advanced ICUs, and free health camps.",
    tag: "Clinical Care",
    icon: "activity"
  },
  {
    title: "Central Digital Library & Archives",
    desc: "Vast collection of over 100,000 volumes, e-journals, rare Deccani manuscripts, digital research databases, and 24/7 quiet study zones.",
    tag: "Research & Learning",
    icon: "book-open"
  },
  {
    title: "Khaja House of Sports & Fitness",
    desc: "Multi-purpose sports complex including a cricket stadium, football ground, indoor badminton courts, gymnasium, and inter-university athletic track.",
    tag: "Sports & Athletics",
    icon: "trophy"
  },
  {
    title: "Modern Student Hostels",
    desc: "Separate residential campuses for men and women featuring air-conditioned rooms, hygienic dining halls, high-speed Wi-Fi, and 24/7 security.",
    tag: "Campus Living",
    icon: "home"
  },
  {
    title: "Innovation & Incubation Hub",
    desc: "Dedicated entrepreneurship center offering seed funding, mentorship, coding bootcamps, and patent filing support for student startups.",
    tag: "Entrepreneurship",
    icon: "zap"
  },
  {
    title: "Central Auditorium & Culture Center",
    desc: "1,500-seat acoustic auditorium for national conferences, cultural fests, academic convocations, and guest lectures.",
    tag: "Events & Culture",
    icon: "mic"
  }
];

export const studentLife = campusFacilities.map(f => ({ title: f.title, body: f.desc }));


export const researchAreas = [
  {
    title: "Public Health & Regional Epidemiology",
    body: "Epidemiological research carried out through the university hospital and community healthcare outreach across North Karnataka.",
    icon: "activity",
  },
  {
    title: "Applied AI, Computing & Robotics",
    body: "Applied computing labs developing smart agriculture sensors, medical image processing AI, and green energy management systems.",
    icon: "cpu",
  },
  {
    title: "Islamic Studies & Deccani Sufi Heritage",
    body: "Deep scholarly research into the literary, ethical, and architectural legacy of Khaja Bandanawaz Gesudaraz and Deccani culture.",
    icon: "scroll",
  },
  {
    title: "Educational Access & Minority Upliftment",
    body: "Social science studies on educational equity, skill development, and economic empowerment for underrepresented communities.",
    icon: "users",
  },
];

export const admissionsSteps = [
  {
    step: "01",
    title: "Explore & Choose Program",
    body: "Review our 50+ undergraduate, postgraduate, and diploma offerings across 9 faculties or use our AI Match Tool.",
  },
  {
    step: "02",
    title: "Verify Eligibility Criteria",
    body: "Check academic prerequisites, qualifying examination minimum marks, and required entrance exams (NEET/CET/KBNU Test).",
  },
  {
    step: "03",
    title: "Submit Online Application",
    body: "Fill out the online application form, upload marksheets, identity proof, and submit the nominal processing fee.",
  },
  {
    step: "04",
    title: "Merit Evaluation & Counseling",
    body: "Participate in merit ranking or program counseling sessions with faculty advisors to finalize your specialization.",
  },
  {
    step: "05",
    title: "Seat Confirmation & Onboarding",
    body: "Complete document verification, pay tuition fees, collect your university ID card, and attend the orientation program.",
  },
];

export const searchIndex = [
  { title: "About KBNU & Leadership", url: "/about", section: "About", body: "History, Chancellor Dr. Syed Shah Khusro Hussaini, Vision, Mission, Karnataka Act No. 18 of 2018." },
  { title: "Admissions 2026-27 & Fees", url: "/admissions", section: "Admissions", body: "Online application, fee structure, eligibility, scholarships, prospectus download." },
  { title: "Faculty of Medical Sciences & Hospital", url: "/academics#medicine", section: "Academics", body: "MBBS, MD, MS, Allied Health, 1000+ Bed Teaching Hospital." },
  { title: "Faculty of Engineering & AI Tech", url: "/academics#engineering", section: "Academics", body: "B.Tech Computer Science, AI & Machine Learning, ECE, Civil, Mechanical, M.Tech." },
  { title: "Faculty of Nursing", url: "/academics#nursing", section: "Academics", body: "B.Sc Nursing, M.Sc Nursing, INC Recognized clinical training." },
  { title: "Faculty of Law", url: "/academics#law", section: "Academics", body: "BA LLB, BBA LLB 5-Year Integrated, BCI Approved Moot Court." },
  { title: "Faculty of Education", url: "/academics#education", section: "Academics", body: "B.Ed, M.Ed, NCTE Approved teacher education." },
  { title: "Faculty of Commerce & Management", url: "/academics#commerce-management", section: "Academics", body: "BBA, B.Com, MBA, Startup Incubation, Finance, Marketing." },
  { title: "Faculty of Sciences", url: "/academics#sciences", section: "Academics", body: "B.Sc Biotechnology, Physics, Chemistry, Math, M.Sc." },
  { title: "Research & Publications", url: "/research", section: "Research", body: "Public Health, AI & Computing, Sufi Heritage, Social Sciences." },
  { title: "Student Life & Hostels", url: "/student-life", section: "Campus", body: "Hostels, Sports stadium, Library, Wellness Center, Clubs." },
  { title: "Contact & Campus Map", url: "/contact", section: "Contact", body: "KBNU Campus Rauza-e-Buzurg Kalaburagi Karnataka, phone +91 90351 22065." },
];

