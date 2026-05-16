import {
  BookOpen,
  Users,
  Lightbulb,
  Building2,
  FlaskConical,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface AboutStat {
  value: number;
  suffix: string;
  label: string;
}

export interface AboutHighlight {
  text: string;
}

export interface AboutData {
  subtitle: string;
  title: string;
  description: string;
  highlights: AboutHighlight[];
  stats: AboutStat[];
  image: string;
}

export interface Program {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  category: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface CampusImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

export interface Statistic {
  id: number;
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  id: number;
  name: string;
  course: string;
  review: string;
  rating: number;
  image: string;
}

export interface VideoSectionData {
  title: string;
  subtitle: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
}

export interface CTAData {
  title: string;
  subtitle: string;
  description: string;
  primaryButton: string;
  secondaryButton: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface FooterData {
  description: string;
  columns: FooterColumn[];
  contactInfo: {
    address: string;
    phone: string;
    email: string;
  };
  socialLinks: SocialLink[];
  copyright: string;
}

// ─── Navigation ─────────────────────────────────────────

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Campus Life", href: "#campus" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const universityName = "JG University";
export const universityTagline = "Excellence by Choice";

// ─── Hero Slides ────────────────────────────────────────

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Shape Your Future With Innovation",
    subtitle: "Next Generation Learning",
    description:
      "Experience industry-driven education with modern technology and world-class mentorship at Gujarat's premier tech-driven university.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80",
    ctaPrimary: "Explore Programs",
    ctaSecondary: "Apply Now",
  },
  {
    id: 2,
    title: "Where Knowledge Meets Opportunity",
    subtitle: "World-Class Campus",
    description:
      "State-of-the-art infrastructure, innovation labs, and collaborative spaces designed to nurture the leaders of tomorrow.",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&q=80",
    ctaPrimary: "Virtual Tour",
    ctaSecondary: "Apply Now",
  },
  {
    id: 3,
    title: "Empowering Minds, Transforming Lives",
    subtitle: "Research & Excellence",
    description:
      "Join a vibrant community of scholars, researchers, and innovators pushing the boundaries of knowledge across disciplines.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1920&q=80",
    ctaPrimary: "Our Research",
    ctaSecondary: "Apply Now",
  },
  {
    id: 4,
    title: "From Classroom to Career Success",
    subtitle: "95% Placement Rate",
    description:
      "Our industry partnerships and experiential learning programs ensure graduates are career-ready from day one.",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1920&q=80",
    ctaPrimary: "Placement Record",
    ctaSecondary: "Apply Now",
  },
];

// ─── About ──────────────────────────────────────────────

export const aboutData: AboutData = {
  subtitle: "Welcome to JG University",
  title: "A New Age Tech-Driven University in Ahmedabad",
  description:
    "JG University is a UGC-approved institution sponsored by the ASIA Charitable Trust (ACT), which has been in the field of education since 1965. We offer future-ready programmes that evolve with industry demands, enabling students to seamlessly transition into employment or entrepreneurship. With 17 colleges and 3 schools under our umbrella, we bring decades of academic excellence and innovation together.",
  highlights: [
    { text: "UGC Approved University" },
    { text: "60+ Years of Educational Legacy" },
    { text: "Industry-Aligned Curriculum" },
    { text: "World-Class Infrastructure" },
    { text: "Global Collaborations & Partnerships" },
    { text: "Holistic Student Development" },
  ],
  stats: [
    { value: 60, suffix: "+", label: "Years of Legacy" },
    { value: 17, suffix: "+", label: "Affiliated Colleges" },
    { value: 50, suffix: "+", label: "Programs Offered" },
    { value: 100, suffix: "%", label: "Placement Focus" },
  ],
  image:
    "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
};

// ─── Programs ───────────────────────────────────────────

export const programs: Program[] = [
  {
    id: 1,
    title: "Undergraduate Programs",
    description:
      "B.Tech, BBA, BCA, B.Com and more — foundation programs designed with industry-relevant skills and real-world project exposure.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    duration: "3-4 Years",
    category: "Undergraduate",
  },
  {
    id: 2,
    title: "Postgraduate Programs",
    description:
      "MBA, M.Tech, MCA, M.Sc and specialized masters — advance your expertise with research-driven curricula and mentorship.",
    image:
      "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80",
    duration: "2 Years",
    category: "Postgraduate",
  },
  {
    id: 3,
    title: "Doctoral Programs",
    description:
      "Ph.D. programs across disciplines — contribute to cutting-edge research with access to world-class labs and faculty guidance.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80",
    duration: "3-5 Years",
    category: "Doctoral",
  },
  {
    id: 4,
    title: "Certificate Courses",
    description:
      "Short-term industry certification programs in AI, Data Science, Digital Marketing, and more for rapid skill development.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
    duration: "3-12 Months",
    category: "Certification",
  },
];

// ─── Features / Strengths ───────────────────────────────

export const features: Feature[] = [
  {
    id: 1,
    title: "Interdisciplinary Learning",
    description:
      "Students from diverse backgrounds connect, ideate, and solve problems with different conceptual structures and methodologies.",
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Experiential Learning",
    description:
      "Exposure to real-life projects, internships, and hands-on labs to develop practical expertise beyond theoretical knowledge.",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Industry Mentorship",
    description:
      "Learn from dynamic scholars and industry leaders with vast academic knowledge and real-world professional experience.",
    icon: Users,
  },
  {
    id: 4,
    title: "Modern Campus",
    description:
      "State-of-the-art facilities including smart classrooms, digital libraries, sports complexes, and collaborative workspaces.",
    icon: Building2,
  },
  {
    id: 5,
    title: "Innovation Labs",
    description:
      "Dedicated research and innovation labs equipped with cutting-edge technology to foster creativity and invention.",
    icon: FlaskConical,
  },
  {
    id: 6,
    title: "Placement Support",
    description:
      "Comprehensive career services with 100+ recruiting partners, resume workshops, mock interviews, and job fairs.",
    icon: Briefcase,
  },
];

// ─── Campus Life ────────────────────────────────────────

export const campusImages: CampusImage[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80",
    alt: "Students collaborating in library",
    category: "Academic",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80",
    alt: "Campus sports event",
    category: "Sports",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    alt: "Cultural festival celebration",
    category: "Events",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    alt: "Workshop and seminars",
    category: "Workshops",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    alt: "Student club activities",
    category: "Clubs",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    alt: "Innovation and hackathon",
    category: "Innovation",
  },
];

// ─── Statistics ─────────────────────────────────────────

export const statistics: Statistic[] = [
  { id: 1, value: 15000, suffix: "+", label: "Students Enrolled" },
  { id: 2, value: 250, suffix: "+", label: "Expert Faculty" },
  { id: 3, value: 100, suffix: "+", label: "Top Recruiters" },
  { id: 4, value: 95, suffix: "%", label: "Placement Rate" },
];

// ─── Testimonials ───────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    course: "B.Tech Computer Science, 2024",
    review:
      "JG University transformed my understanding of technology. The innovation labs and industry mentors gave me skills that landed me my dream job at a top MNC even before graduation.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Arjun Patel",
    course: "MBA Finance, 2023",
    review:
      "The MBA program at JG University is incredibly well-structured. Case studies, live projects, and the placement cell made the transition from academia to industry seamless.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Sneha Reddy",
    course: "M.Sc Data Science, 2024",
    review:
      "The research opportunities and modern infrastructure at JG University are unmatched. My professors were not just teachers — they were mentors who shaped my career path.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 4,
    name: "Rohit Verma",
    course: "BBA, 2023",
    review:
      "Campus life at JG University is vibrant and enriching. Between clubs, events, and academics, every day was a new learning experience. Truly the best years of my life.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 5,
    name: "Ananya Iyer",
    course: "Ph.D. Biotechnology, Ongoing",
    review:
      "The doctoral program provides incredible freedom to pursue research. The labs are world-class and the faculty support is phenomenal. I'm proud to be a JGU scholar.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/90.jpg",
  },
];

// ─── Video Section ──────────────────────────────────────

export const videoSectionData: VideoSectionData = {
  title: "Experience JG University",
  subtitle: "Take a Virtual Tour",
  description:
    "Walk through our state-of-the-art campus, meet our faculty, and discover what makes JG University a leader in modern education.",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  thumbnail:
    "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
};

// ─── CTA ────────────────────────────────────────────────

export const ctaData: CTAData = {
  title: "Begin Your Journey Today",
  subtitle: "Admissions Open 2025-26",
  description:
    "Take the first step toward a future of limitless possibilities. Apply now and join a community of innovators, leaders, and changemakers.",
  primaryButton: "Apply Now",
  secondaryButton: "Download Brochure",
};

// ─── Footer ─────────────────────────────────────────────

export const footerData: FooterData = {
  description:
    "JG University is a UGC-approved, NAAC-accredited institution committed to delivering future-ready education through innovation, research, and industry collaboration.",
  columns: [
    {
      title: "Quick Links",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Programs", href: "#programs" },
        { label: "Admissions", href: "#" },
        { label: "Campus Life", href: "#campus" },
        { label: "Research", href: "#" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Programs",
      links: [
        { label: "Undergraduate", href: "#programs" },
        { label: "Postgraduate", href: "#programs" },
        { label: "Doctoral", href: "#programs" },
        { label: "Certificate Courses", href: "#programs" },
        { label: "Online Learning", href: "#" },
        { label: "Executive Education", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Student Portal", href: "#" },
        { label: "Library", href: "#" },
        { label: "Career Services", href: "#" },
        { label: "Alumni Network", href: "#" },
        { label: "News & Events", href: "#" },
        { label: "FAQs", href: "#" },
      ],
    },
  ],
  contactInfo: {
    address: "JG University Campus, Sarkhej-Gandhinagar Highway, Ahmedabad, Gujarat 382481",
    phone: "+91 79 2764 0000",
    email: "admissions@jguni.in",
  },
  socialLinks: [
    { platform: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { platform: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { platform: "Twitter", href: "https://twitter.com", icon: "twitter" },
    { platform: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { platform: "YouTube", href: "https://youtube.com", icon: "youtube" },
  ],
  copyright: `© ${new Date().getFullYear()} JG University. All rights reserved.`,
};
