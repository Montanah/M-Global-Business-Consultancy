import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "@/components/Reveal";

// Source: Team CVs and Company Profile (November 2026), the founder's CV and
// Mumbua Mutuku's LinkedIn profile. Keep in step with those documents.

type Credential = { title: string; detail: string; to?: string };

type Member = {
  name: string;
  role: string;
  image: string;
  email?: string;
  headline: string;
  description: string[];
  experience: Credential[];
  education: Credential[];
  expertise: string[];
  languages: string;
  profiles?: Profile[];
};

type Profile = { network: "LinkedIn" | "GitHub"; url: string };

const profileIcons = { LinkedIn: FaLinkedin, GitHub: FaGithub };

const ProfileLinks = ({
  name,
  profiles,
}: {
  name: string;
  profiles: Profile[];
}) => (
  <ul className="team-profiles">
    {profiles.map(({ network, url }) => {
      const Icon = profileIcons[network];
      return (
        <li key={network}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <Icon size={15} aria-hidden="true" />
            {network}
            <span className="sr-only">
              {" "}
              profile of {name} (opens in a new tab)
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);

const team: Member[] = [
  {
    name: "Mititi Isaac",
    role: "Founder & Technology Delivery Lead",
    image: "/Official Photo.jpg",
    email: "mititi.isaac@mglobalbusinessconsultancy.com",
    profiles: [
      { network: "LinkedIn", url: "https://www.linkedin.com/in/io-mititi/" },
      { network: "GitHub", url: "https://github.com/Montanah" },
    ],
    headline:
      "Software engineer, systems lead and designer of immersive web experiences",
    description: [
      "Isaac founded M’Global in January 2023 and is your single point of contact on every engagement, responsible for planning, quality and reporting. He builds and supports web and mobile applications, backend APIs, admin platforms and the production infrastructure behind them.",
      "Alongside full-stack work in React, NestJS and Flutter, he runs Linux, Docker, Nginx, PostgreSQL and Redis services, with server snapshots, encrypted off-site backups and tested restores. He also designs browser-based 3D experiences with Three.js and leads M’Global’s UI/UX, graphic design and content work.",
    ],
    experience: [
      {
        title: "Engineering Lead, AgriFlock 360",
        detail: "Flutter app, React admin, NestJS backend and IoT monitoring",
        to: "/projects/agriflock360",
      },
      {
        title: "Systems & Infrastructure, TRUKFLOW and SmartDrop",
        detail: "APIs, Nginx, Keycloak, Redis, Mosquitto and PostgreSQL",
        to: "/projects/smartdrop",
      },
      {
        title: "Web Developer & Designer, Deliverance Church International",
        detail: "Website, print and social media since 2020",
        to: "/projects/church-website",
      },
      {
        title: "3D & immersive web, Mtaa Walk",
        detail: "Custom Three.js street walk with an audio guide, 2026",
        to: "/projects/mtaa-walk",
      },
    ],
    education: [
      {
        title: "Certificate in Software Engineering",
        detail: "ALX, 2022–2023",
      },
      {
        title: "Bachelor’s degree, Meteorology",
        detail: "South Eastern Kenya University, 2012–2014",
      },
      {
        title: "Certificate in Entrepreneurship",
        detail: "Lapid Leaders Africa, 2017",
      },
      {
        title: "Certificate in Corporate Sales",
        detail: "Yusudi Africa, 2016–2017",
      },
    ],
    expertise: [
      "Technology delivery and project management",
      "React, NestJS, Node.js and Flutter",
      "Linux, Docker, Nginx, DNS and TLS",
      "PostgreSQL, Redis, backups and recovery",
      "M-Pesa Daraja, Stripe, Paystack and MQTT",
      "Three.js / WebGL and virtual exhibitions",
      "UI/UX and graphic design",
    ],
    languages: "English, Kiswahili",
  },
  {
    name: "Mumbua Mutuku",
    role: "Senior Software Engineer, Backend & DevOps",
    image: "/Mumbua Photo.jpeg",
    profiles: [
      { network: "LinkedIn", url: "https://www.linkedin.com/in/mumbuamutuku/" },
      { network: "GitHub", url: "https://github.com/mumbuamutuku" },
    ],
    headline:
      "Backend developer and AI/ML engineer with 5+ years in production systems and 10+ in IT support",
    description: [
      "Mumbua builds and maintains backend systems in Node.js, NestJS, TypeScript and Python (FastAPI) for remote, distributed teams. She came to development from more than ten years of IT support and web administration, so she designs for reliability first: API performance, healthy PostgreSQL, MongoDB and Redis databases, and the infrastructure that keeps services running.",
      "On M’Global engagements she leads access handover, technical audits, staging and live updates, hosting, backups and restore tests, monitoring, security and handover documentation. She has built automated PostgreSQL backup and disaster-recovery pipelines to AWS S3 with tested restores and written runbooks, and is completing an MSc in Artificial Intelligence focused on detecting AI-generated content.",
    ],
    experience: [
      {
        title: "IT Support Specialist, Columbia Global Centers",
        detail: "Nairobi, since 2019; led the Sophos Security Suite rollout",
      },
      {
        title: "Back End Developer, NEA Group of Global Giants",
        detail: "Remote, globally distributed team, 2023–2025",
      },
      {
        title: "Web Administrator, Kenya Data Hosting",
        detail: "Part-time, 2012–2021",
      },
    ],
    education: [
      {
        title: "MSc Artificial Intelligence",
        detail: "JKUAT, 2024–present",
      },
      {
        title: "BSc Computational Science",
        detail: "Maseno University, 2010–2014",
      },
      {
        title: "Certificate in Software Engineering",
        detail: "ALX Africa, 2022–2023",
      },
      { title: "AI Career Essentials", detail: "ALX Africa, 2024" },
    ],
    expertise: [
      "Python, FastAPI, Node.js, NestJS and TypeScript",
      "API design and performance",
      "PostgreSQL, MongoDB and Redis",
      "AWS, CI/CD, backups and disaster recovery",
      "Hosting, DNS, WordPress and web administration",
      "IT support and security",
      "Machine learning and AI",
    ],
    languages: "English, Kiswahili",
  },
];

const hemstone: {
  profiles: Profile[];
  experience: Credential[];
  skills: string[];
} = {
  profiles: [
    {
      network: "LinkedIn",
      url: "https://www.linkedin.com/in/hemstone-alumasa-software-engineer/",
    },
    { network: "GitHub", url: "https://github.com/stone-hem" },
  ],
  experience: [
    {
      title: "Software Engineer, Technaks",
      detail: "Self-employed, Nairobi, since August 2026",
    },
    {
      title: "Full Stack Engineer, Xtranet Communications",
      detail: "Laravel and Flutter, full-time since February 2024",
    },
    {
      title: "Freelance Software Engineer, Upwork",
      detail: "MERN stack and Laravel, 2023–2024",
    },
    {
      title: "Programming Tutor, Enlighten Computer College",
      detail: "SQL and Python, 2023–2024",
    },
    {
      title: "Full-stack Developer, Oaknet Business",
      detail: "Seasonal, 2022",
    },
  ],
  skills: [
    "Flutter (Android & iOS)",
    "Laravel (PHP)",
    "React and the MERN stack",
    "SQL and Python",
    "Full-stack development and software infrastructure",
  ],
};

const CredentialList = ({ items }: { items: Credential[] }) => (
  <ul className="team-detail-list">
    {items.map((item) => (
      <li key={item.title}>
        {item.to ? (
          <Link to={item.to}>
            {item.title} <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        ) : (
          <strong>{item.title}</strong>
        )}
        <span>{item.detail}</span>
      </li>
    ))}
  </ul>
);

const Team = () => (
  <main id="main-content">
    <section className="inner-hero">
      <div className="site-container">
        <p className="eyebrow">
          <span className="status-dot" /> THE PEOPLE BEHIND M’GLOBAL
        </p>
        <h1>
          Great work starts
          <br />
          with <span className="brand-accent-text">great people.</span>
        </h1>
        <p className="inner-intro">
          A small, senior team based in Nairobi. The people who plan your
          project are the people who build and support it, so you get one
          accountable contact and fast answers.
        </p>
      </div>
    </section>
    <section className="section-pad section-light">
      <div className="site-container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-index">01 /</span> LEADERSHIP TEAM
            </p>
            <h2>
              Expertise with
              <br />
              <span className="muted">a human touch.</span>
            </h2>
          </div>
        </Reveal>
        <div className="team-grid">
          {team.map((member) => (
            <Reveal key={member.name}>
              <article className="team-member">
                <div className="team-photo">
                  <img
                    src={member.image}
                    alt={member.name}
                    width="600"
                    height="675"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="team-info">
                  <p className="eyebrow brand-accent-text">{member.role}</p>
                  <h2>{member.name}</h2>
                  {member.email && (
                    <a href={`mailto:${member.email}`}>{member.email}</a>
                  )}
                  {member.profiles && (
                    <ProfileLinks
                      name={member.name}
                      profiles={member.profiles}
                    />
                  )}
                  <p className="team-meta">
                    Nairobi, Kenya · {member.languages}
                  </p>
                  <h3>{member.headline}</h3>
                  {member.description.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                  <div className="team-credentials">
                    <div>
                      <h4>Experience</h4>
                      <CredentialList items={member.experience} />
                    </div>
                    <div>
                      <h4>Education</h4>
                      <CredentialList items={member.education} />
                    </div>
                  </div>
                  <div className="team-expertise">
                    <h4>Expertise</h4>
                    <ul>
                      {member.expertise.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <article className="team-associate">
              <img
                className="team-associate-photo"
                src="/hemstone-alumasa.png"
                alt="Hemstone Alumasa"
                width="339"
                height="339"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="eyebrow brand-accent-text">
                  Full-stack & Mobile App Engineer
                </p>
                <h3>Hemstone Alumasa</h3>
                <ProfileLinks
                  name="Hemstone Alumasa"
                  profiles={hemstone.profiles}
                />
                <p>
                  Builds cross-platform mobile apps for Android and iOS with
                  Flutter, along with front ends, landing pages and themes on
                  M’Global projects. He works across Laravel (PHP), the MERN
                  stack, SQL and Python, runs his own software practice,
                  Technaks, and has been a full-stack engineer at Xtranet
                  Communications since 2024. He holds a Computer Science degree
                  from Machakos University and a Master’s in Artificial
                  Intelligence from JKUAT.
                </p>
                <div className="team-associate-experience">
                  <h4>Experience</h4>
                  <CredentialList items={hemstone.experience} />
                </div>
                <ul className="team-associate-tags">
                  {hemstone.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
    <section className="section-pad values-section">
      <div className="site-container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-index">02 /</span> WHAT DRIVES US
            </p>
            <h2>Better, together.</h2>
          </div>
        </Reveal>
        <div className="values-grid team-values">
          {[
            {
              title: "Collaborative spirit",
              description:
                "We believe in the power of teamwork and collaborative problem-solving to deliver exceptional results.",
            },
            {
              title: "Continuous learning",
              description:
                "Our engineers hold or are completing master’s degrees in Artificial Intelligence, and all of us keep learning on the job.",
            },
            {
              title: "Client success",
              description:
                "Every team member is committed to ensuring our clients achieve their business objectives.",
            },
          ].map((value) => (
            <article className="value-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    <div className="site-container inner-cta">
      <div>
        <h2>Your next team, right here.</h2>
        <p>Let’s find out what we can build together.</p>
      </div>
      <Link to="/#contact" className="button button-brand">
        Work with us <ArrowUpRight size={18} />
      </Link>
    </div>
  </main>
);

export default Team;
