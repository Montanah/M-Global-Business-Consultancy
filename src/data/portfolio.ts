interface SocialLinks {
  facebook?: string;
  linkedin?: string;
  instagram?: string;
  x?: string;
  tiktok?: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  image: string;
  liveUrl?: string;
  /** Several live sites for one case study, shown as separate links. */
  liveLinks?: { label: string; url: string }[];
  /** Shown instead of a live link when the system is not public. */
  liveNote?: string;
  detailsUrl: string;
  tags: string[];
  socialLinks?: SocialLinks;
  feature?: {
    headline: string;
    facts: { value: string; label: string }[];
  };
}

interface PortfolioCategory {
  id: string;
  label: string;
  items: PortfolioItem[];
}

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "web-dev",
    label: "Web & App Development",
    items: [
      {
        id: 8,
        title: "SmartDrop Smart Locker Platform",
        description:
          "SmartDrop helps merchants reduce failed deliveries by letting customers collect parcels from secure neighbourhood lockers using OTP access, SMS collection flows, and 24/7 pickup availability.",
        image: "/previews/smartdrop.jpg",
        liveUrl: "https://smartdrop.africa/",
        detailsUrl: "/projects/smartdrop",
        tags: ["Smart Lockers", "Logistics", "IoT", "Web Development"],
        feature: {
          headline: "A smarter way to deliver.",
          facts: [
            { value: "24/7", label: "Parcel pickup" },
            { value: "OTP", label: "Secure access" },
          ],
        },
      },
      {
        id: 10,
        title: "Websites for Organisations: Four Live Client Sites",
        description:
          "Case study of four live organisational websites we designed, built and support: Mercy Hand Kenya Trust (a non-profit with online giving), Deliverance Church International Nyansiongo, AgriFlock360 and SmartDrop. Covers the platform behind each, content structure, SEO, accessibility, published privacy and legal pages, and how we migrate content, set up redirects and train staff.",
        image: "/previews/church.jpg",
        liveLinks: [
          {
            label: "mercyhandkenyatrust.org",
            url: "https://mercyhandkenyatrust.org/",
          },
          {
            label: "deliverancechurchinternationalnyansiongo.org",
            url: "https://deliverancechurchinternationalnyansiongo.org/",
          },
          { label: "agriflock360.com", url: "https://www.agriflock360.com/" },
          { label: "smartdrop.africa", url: "https://smartdrop.africa/" },
        ],
        detailsUrl: "/projects/organisation-websites",
        tags: ["Organisation Websites", "SEO & Redirects", "Accessibility"],
      },
      {
        id: 11,
        title: "Mercy Hand Kenya Trust: Non-Profit Website & Online Giving",
        description:
          "Website for a Kenyan non-profit caring for older people living with dementia and poverty, with a three-step donation flow for one-time or monthly gifts paid by M-Pesa, mission, impact, gallery and stories sections, and pre-rendered pages with NGO structured data for search and sharing.",
        image: "/previews/mercyhand.jpg",
        liveUrl: "https://mercyhandkenyatrust.org/",
        detailsUrl: "/projects/mercy-hand",
        tags: ["Non-Profit", "Online Donations", "M-Pesa", "Web Development"],
      },
      {
        id: 9,
        title: "AgriFlock360 Admin Panel Web Application",
        description:
          "A complete administration dashboard for managing the AgriFlock360 ecosystem, including farms, deployments, firmware, support, hardware inventory, farmer products, insights, revenue, alerts, and platform settings.",
        image: "/previews/agriflock-admin.jpg",
        liveNote: "Private admin system, walkthrough on request",
        detailsUrl: "/projects/agriflock360-admin",
        tags: ["Admin Panel", "AgriTech", "Dashboard", "Operations"],
      },
      {
        id: 1,
        title: "AgriFlock360 Platform Website & Mobile Application",
        description:
          "Comprehensive AI-powered poultry management ecosystem featuring custom IoT hardware and software. Our team handled the complete hardware development cycle: PCB design and schematic creation, Gerber file generation, and international fabrication coordination with manufacturers in China. Post-fabrication, we conducted rigorous testing and assembly verification of the smart brooder chips. The platform includes a mobile application with advanced offline functionality for seamless operation in low-connectivity areas, real-time environmental monitoring, automated climate control, and solar-powered IoT sensors. The system integrates AI-driven analytics to optimize poultry health and productivity for smallholder farmers across Africa.",
        image: "/previews/agriflock-platform.png",
        liveUrl: "https://www.agriflock360.com/",
        detailsUrl: "/projects/agriflock360",
        tags: [
          "AgriTech",
          "Mobile App",
          "IoT",
          "PCB Design",
          "AI Analytics",
          "Hardware Development",
        ],
      },
      {
        id: 2,
        title: "TRUKFLOW Logistics Website & Mobile Application",
        description:
          "A fully developed logistics website and mobile app ecosystem for TRUKFLOW, East Africa's smart logistics system, featuring driver marketplace onboarding, goods movement workflows, and secure smart locker delivery options.",
        image: "/previews/trukflow.jpg",
        liveUrl: "https://www.trukflow.com/",
        detailsUrl: "/projects/truk-logistics",
        tags: ["Logistics", "Web Development", "Mobile App", "Smart Lockers"],
      },
      {
        id: 3,
        title: "TRUKFLOW Admin Panel Web Application",
        description:
          "A fully developed responsive and intuitive admin dashboard delivering real-time insights into the TRUKFLOW mobile app's key metrics and user behavior.",
        image: "/Admin Panel.jpg",
        liveNote: "Private admin system, walkthrough on request",
        detailsUrl: "/projects/truk-admin",
        tags: ["Web Development", "Web App", "Enterprise"],
      },
      {
        id: 4,
        title: "Comprehensive Church Website",
        description:
          "A modern, dynamic website showcasing church programs, enhanced with integrated audio recordings and a seamlessly embedded YouTube channel.",
        image: "/previews/church.jpg",
        liveUrl: "https://deliverancechurchinternationalnyansiongo.org/",
        detailsUrl: "/projects/church-website",
        tags: ["Church Management", "Audio Streaming", "Ministry Tools"],
      },
    ],
  },
  {
    id: "design-marketing",
    label: "Design & Marketing",
    items: [
      {
        id: 1,
        title:
          "Deliverance Church International Nyansiongo - Social Media Management",
        description:
          "Comprehensive social media management across Facebook, Instagram, and X (Twitter). We create engaging content, manage community interactions, and build an active online presence to connect the church with its congregation and wider community.",
        image: "/previews/church.jpg",
        liveUrl: "https://www.facebook.com/DCINyansiongo",
        detailsUrl: "/projects/church-website",
        tags: ["Social Media", "Content Creation", "Community Management"],
        socialLinks: {
          facebook: "https://www.facebook.com/DCINyansiongo",
          instagram: "https://www.instagram.com/dcinyansiongo",
          x: "https://x.com/dcinyansiongo",
        },
      },
      {
        id: 2,
        title: "TRUKFLOW - Social Media Management",
        description:
          "Full-service social media management for the TRUKFLOW logistics platform. We handle content strategy, brand storytelling, and engagement across major platforms to drive brand awareness and user acquisition.",
        image: "/previews/trukflow.jpg",
        liveUrl: "https://www.trukflow.com/",
        detailsUrl: "/projects/truk-logistics",
        tags: ["Social Media", "Brand Strategy", "Digital Marketing"],
        socialLinks: {
          facebook: "https://www.facebook.com/profile.php?id=61577130358564",
          linkedin: "https://www.linkedin.com/company/truk-ltd",
          instagram: "https://www.instagram.com/truk_ltd",
          x: "https://x.com/trukltd",
          tiktok: "https://www.tiktok.com/@truk_ltd",
        },
      },
      {
        id: 3,
        title: "AgriFlock 360 - Social Media Management",
        description:
          "Strategic social media management for AgriFlock 360's AI-powered poultry platform. We create educational content, showcase product features, and engage with farmers and agricultural stakeholders across LinkedIn, Facebook, Instagram, X, and TikTok.",
        image: "/previews/agriflock-platform.png",
        liveUrl: "https://www.linkedin.com/company/agriflock-360",
        detailsUrl: "/projects/agriflock360",
        tags: ["Social Media", "AgriTech Marketing", "Content Strategy"],
        socialLinks: {
          facebook: "https://www.facebook.com/profile.php?id=61584028213600",
          linkedin: "https://www.linkedin.com/company/agriflock-360",
          x: "https://x.com/agriflock360",
          instagram: "https://www.instagram.com/agriflock_360",
          tiktok: "https://www.tiktok.com/@agriflock_360",
        },
      },
      {
        id: 4,
        title: "M'Global Farm - Social Media Management",
        description:
          "Complete social media presence management for M'Global Farm. We develop and execute content calendars, engage with the farming community, and promote sustainable agricultural practices across LinkedIn, Facebook, Instagram, X, and TikTok.",
        image: "/M_Global_Farm_Logo.png",
        liveUrl: "https://www.facebook.com/profile.php?id=100068009874336",
        detailsUrl: "#",
        tags: ["Social Media", "Agriculture", "Brand Building"],
        socialLinks: {
          facebook: "https://www.facebook.com/profile.php?id=100068009874336",
          instagram: "https://www.instagram.com/m_global_farm",
          x: "https://x.com/m_global_farm",
        },
      },
    ],
  },
  {
    id: "system-design",
    label: "System Design & Deployment",
    items: [
      {
        id: 1,
        title: "AgriFlock360 Smart Brooder IoT System",
        description:
          "End-to-end design and deployment of a connected poultry system: custom PCB schematics and layout, Gerber generation and fabrication with manufacturers in China, assembly and testing of the smart brooder controllers, solar-powered environmental sensors, automated climate control, and an offline-first mobile app and admin panel that manage devices, firmware and deployments in the field.",
        image: "/agriflock-pcb-3d.jpeg",
        liveUrl: "https://www.agriflock360.com/",
        detailsUrl: "/projects/agriflock360",
        tags: ["IoT", "PCB Design", "Firmware & Deployment", "Solar Sensors"],
      },
      {
        id: 2,
        title: "SmartDrop Smart Locker Network",
        description:
          "System design for a network of secure neighbourhood parcel lockers: locker hardware integration, OTP-based access control, SMS collection flows and a merchant platform that tracks every parcel from drop-off to 24/7 customer pickup.",
        image: "/previews/smartdrop.jpg",
        liveUrl: "https://smartdrop.africa/",
        detailsUrl: "/projects/smartdrop",
        tags: ["IoT", "Smart Lockers", "Access Control", "Logistics"],
      },
    ],
  },
  {
    id: "it-consulting",
    label: "IT Consulting & Tech Support",
    items: [],
  },
  {
    id: "immersive-3d",
    label: "3D & Immersive Web Experiences",
    items: [
      {
        id: 3,
        title: "UNMUTE: 3D Virtual Exhibition Concept",
        description:
          "A concept 3D virtual exhibition for the 16 Days of Activism against Gender-Based Violence: a welcome hall and three themed rooms of photographs and stories, with a narrated guided tour, a staff panel to publish or take down items instantly, privacy-respecting analytics and a 2D gallery for slow connections.",
        image: "/previews/immersive/unmute-room.jpg",
        liveUrl: "https://unmute.mglobalbusinessconsultancy.com",
        detailsUrl: "/projects/unmute",
        tags: ["Three.js / WebGL", "Virtual Exhibition", "Content Management", "Guided Tour"],
      },
      {
        id: 1,
        title: "Mtaa Walk: 3D Street Mural Walk",
        description:
          "A custom browser-based 3D street walk past eight murals of an imagined Nairobi neighbourhood, built with Three.js. Visitors scroll, swipe or use the keyboard to walk while the sky moves from dawn through night, with a narrated audio guide, captions and a lightweight list view for phones and slow connections.",
        image: "/previews/immersive/mtaa-street.jpg",
        liveUrl: "https://mtaa-walk.mglobalbusinessconsultancy.com",
        detailsUrl: "/projects/mtaa-walk",
        tags: ["Three.js / WebGL", "Custom 3D", "Audio Guide", "Accessibility"],
      },
      {
        id: 2,
        title: "Walls That Talk: Virtual Mural Exhibition",
        description:
          "A curated virtual exhibition of twelve digital mural concepts for Nairobi, written, hung and installed on KUNSTMATRIX Art.Spaces in three themed groups, with a guided tour, captions for every work and an exhibition catalogue.",
        image: "/previews/immersive/wtt-room.jpg",
        liveUrl:
          "https://artspaces.kunstmatrix.com/en/exhibition/16106085/walls-talk-mural-concepts-nairobi",
        detailsUrl: "/projects/walls-that-talk",
        tags: ["Virtual Exhibition", "KUNSTMATRIX", "Curation", "Guided Tour"],
      },
    ],
  },
];
