import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

// Facts per site were checked against the live websites (December 2026).
// Keep them verifiable: an evaluator should be able to open each link and see
// what is described here.
interface Site {
  organisation: string;
  sector: string;
  url: string;
  host: string;
  caseStudy?: string;
  referee?: string;
  scope: string;
  platform: string;
  content: string;
  seo: string;
  accessibility: string;
  legal?: string;
}

const sites: Site[] = [
  {
    organisation: "Mercy Hand Kenya Trust",
    sector: "Non-profit: dementia and elderly care, Kenya",
    url: "https://mercyhandkenyatrust.org/",
    host: "mercyhandkenyatrust.org",
    caseStudy: "/projects/mercy-hand",
    scope:
      "Website design and build, including an online giving flow for one-time and monthly donations.",
    platform:
      "React website served through Cloudflare, pre-rendered so content arrives as full HTML for search engines and supporters on slow connections.",
    content:
      "About us, Our mission, Your impact, Gallery, Stories and Contact sections; a three-step donation flow (amount, details, payment) with suggested gifts from Ksh 200 to Ksh 15,000 or any amount, paid by M-Pesa.",
    seo: "Schema.org structured data identifying the Trust as an NGO, keyword-focused title and description, Open Graph tags and a dedicated social preview image.",
    accessibility:
      "Skip-to-content link, a single main heading and page language declared.",
  },
  {
    organisation: "Deliverance Church International Nyansiongo",
    sector: "Faith-based organisation, Kenya",
    url: "https://deliverancechurchinternationalnyansiongo.org/",
    host: "deliverancechurchinternationalnyansiongo.org",
    caseStudy: "/projects/church-website",
    referee: "Pst. Barnabas Gari",
    scope:
      "Website design and build, sermon audio, video embedding, ongoing social media management on Facebook, Instagram and X.",
    platform:
      "Static website on GitHub Pages: no database or plugins to patch, fast on mobile data, low running cost.",
    content:
      "Home, About us, Sermons and Articles sections; sermon audio player; events carousel; YouTube channel embedded in privacy-enhanced (no-cookie) mode.",
    seo: "XML sitemap, Open Graph tags for link previews and schema.org structured data.",
    accessibility:
      "Skip-to-content link, labelled navigation landmarks, descriptive alternative text on event images, page language declared.",
  },
  {
    organisation: "AgriFlock360",
    sector: "Agritech platform for smallholder poultry farmers",
    url: "https://www.agriflock360.com/",
    host: "agriflock360.com",
    caseStudy: "/projects/agriflock360",
    referee: "Peter Krahenbuhl",
    scope:
      "Website, mobile app, admin panel and IoT hardware; ongoing social media management.",
    platform:
      "React web application served through Cloudflare.",
    content:
      "14 indexed pages including features, pricing, vaccination and feeding guides, analytics, a knowledge base, download and contact pages.",
    seo: "XML sitemap covering all public pages, unique page titles and descriptions, Open Graph tags and structured data.",
    accessibility:
      "Semantic page structure with a single main heading per page and page language declared.",
    legal: "Published privacy policy.",
  },
  {
    organisation: "SmartDrop (TRUKFLOW Ventures)",
    sector: "Logistics: smart parcel lockers, Nairobi",
    url: "https://smartdrop.africa/",
    host: "smartdrop.africa",
    caseStudy: "/projects/smartdrop",
    referee: "Abisai Nandi",
    scope:
      "Website and platform for a smart parcel locker network, with merchant onboarding and partnership enquiries.",
    platform:
      "React website served through Cloudflare, pre-rendered so pages arrive as full HTML for search engines and slow connections.",
    content:
      "Home, Merchant app, Partnerships and Contact pages, plus a privacy notice, terms and conditions and a service level agreement.",
    seo: "XML sitemap, keyword-focused page titles (for example “Smart Parcel Lockers in Nairobi, Kenya”), Open Graph tags and structured data.",
    accessibility:
      "Semantic page structure with landmarks and a single main heading per page, page language declared.",
    legal:
      "Privacy notice written to Kenya’s Data Protection Act, 2019, terms and conditions, and a service level agreement.",
  },
];

const approach = [
  {
    title: "Choosing the right platform",
    body: "We recommend a platform from how often staff will publish and who will do it. WordPress suits teams that publish news, reports and events every week; a static or React site suits organisations that want speed, security and almost no maintenance. Our team builds in WordPress, PHP/Laravel, React and plain HTML/CSS/JavaScript, so the recommendation is not tied to one tool.",
  },
  {
    title: "Content migration",
    body: "We start with an inventory of every existing page, document and media file, agree with your team what moves, what is merged and what is retired, then move content with its titles, descriptions, images and alternative text. Links are checked before launch so nothing points to a missing page.",
  },
  {
    title: "SEO and redirects",
    body: "Every old address is mapped to its new page and redirected permanently (301), so search rankings and shared links keep working. Each site launches with an XML sitemap, canonical addresses, unique titles and descriptions, and is resubmitted to Google Search Console.",
  },
  {
    title: "Accessibility",
    body: "WCAG 2.1 AA is our working target on every build: keyboard navigation, skip links, labelled landmarks, sufficient colour contrast, alternative text, captions or transcripts for audio and video, and lightweight pages for users on constrained connections.",
  },
  {
    title: "Staff training and handover",
    body: "Your staff are trained to publish and update content themselves, with written guides to keep. Domains, hosting and accounts stay in your organisation’s name and code is documented, so you are never locked in to us.",
  },
  {
    title: "Data protection and safe releases",
    body: "Personal data is handled under Kenya’s Data Protection Act, 2019 and your instructions, and we sign a data processing agreement where we process data for you. Changes are tested on staging before release, and backups are taken first.",
  },
];

const OrganisationWebsites = () => (
  <main id="main-content" className="project-page">
    <div className="site-container">
      <Link to="/#portfolio" className="text-link project-back">
        <ArrowLeft size={16} /> Back to our work
      </Link>
    </div>
    <div className="max-w-6xl mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
        Websites for Organisations
      </h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {["Organisation Websites", "Content Migration", "SEO & Redirects", "Accessibility", "Staff Training"].map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="prose prose-lg max-w-none mb-12">
        <p className="text-muted-foreground leading-relaxed mb-6">
          Four live websites we designed, built and continue to support for
          organisations in Kenya and beyond. Each one can be opened and checked
          today, and each client can be contacted as a reference on request.
          Below the sites, we set out how we run website projects for
          non-profits, faith-based organisations and businesses: platform
          choice, content migration, SEO redirects, accessibility and staff
          training.
        </p>
      </div>

      <div className="org-sites mb-14">
        {sites.map((site) => (
          <article key={site.url} className="org-site">
            <header>
              <p className="eyebrow">{site.sector}</p>
              <h2>{site.organisation}</h2>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {site.host} <ArrowUpRight size={15} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </header>
            <dl>
              <div>
                <dt>Our scope</dt>
                <dd>{site.scope}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{site.platform}</dd>
              </div>
              <div>
                <dt>Content</dt>
                <dd>{site.content}</dd>
              </div>
              <div>
                <dt>SEO</dt>
                <dd>{site.seo}</dd>
              </div>
              <div>
                <dt>Accessibility</dt>
                <dd>{site.accessibility}</dd>
              </div>
              {site.legal && (
                <div>
                  <dt>Legal pages</dt>
                  <dd>{site.legal}</dd>
                </div>
              )}
              {site.referee && (
                <div>
                  <dt>Reference</dt>
                  <dd>{site.referee}, contact details on request</dd>
                </div>
              )}
            </dl>
            {site.caseStudy && (
              <Link to={site.caseStudy} className="text-link">
                Read the project case study <ArrowUpRight size={15} />
              </Link>
            )}
          </article>
        ))}
      </div>

      <div className="prose prose-lg max-w-none mb-8">
        <h2 className="text-3xl font-bold mb-4 text-foreground">
          How We Deliver Websites for Organisations
        </h2>
      </div>
      <div className="org-approach mb-14">
        {approach.map((step, index) => (
          <section key={step.title} aria-labelledby={`approach-${index}`}>
            <span className="section-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 id={`approach-${index}`}>{step.title}</h3>
            <p>{step.body}</p>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/?service=Website%20for%20our%20organisation#contact"
          className="button button-brand"
        >
          Discuss your organisation’s website <ArrowUpRight size={17} />
        </Link>
        <Link to="/privacy" className="button button-outline">
          Read our privacy notice
        </Link>
      </div>
    </div>
  </main>
);

export default OrganisationWebsites;
