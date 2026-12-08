import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const LIVE_URL = "https://mercyhandkenyatrust.org/";

const MercyHand = () => (
  <div className="min-h-screen bg-background">
    <main id="main-content" className="project-page">
      <div className="site-container">
        <Link to="/#portfolio" className="text-link project-back">
          <ArrowLeft size={16} /> Back to our work
        </Link>
      </div>
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
          Mercy Hand Kenya Trust: Non-Profit Website & Online Giving
        </h1>

        <div className="flex flex-wrap gap-2 mb-8">
          {["Non-Profit", "Online Donations", "M-Pesa", "Web Development"].map(
            (tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
              >
                {tag}
              </span>
            ),
          )}
        </div>

        <img
          src="/previews/mercyhand.jpg"
          alt="Mercy Hand Kenya Trust homepage with the mission headline, a community event photograph and the three-step donation form"
          width="1600"
          height="920"
          className="w-full h-auto rounded-lg shadow-2xl mb-12"
        />

        <div className="prose prose-lg max-w-none mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Project Overview
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Mercy Hand Kenya Trust is a Kenyan non-profit that supports older
            people aged 75 and above who live with dementia and in poverty. It
            provides home care and essentials such as adult diapers, food,
            shelter and blankets, and trains family caregivers. We built a
            website that tells that story clearly and lets supporters give in a
            few taps, in Kenya shillings, with M-Pesa.
          </p>

          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Key Features
          </h2>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>
              Three-step donation flow (amount, details, payment) placed beside
              the mission on the first screen
            </li>
            <li>
              One-time or monthly giving, with suggested gifts from Ksh 200 to
              Ksh 15,000 or any other amount
            </li>
            <li>M-Pesa payments for donors in Kenya</li>
            <li>
              About us, Our mission, Your impact, Gallery, Stories and Contact
              sections that show the work through real photographs from the
              community
            </li>
            <li>Phone contact visible at the top of every visit</li>
          </ul>

          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Built to Be Found and Shared
          </h2>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>
              Pre-rendered pages, so the content arrives as full HTML for search
              engines and supporters on slow connections
            </li>
            <li>
              Schema.org structured data that identifies the Trust as an NGO,
              with its contact details and area served
            </li>
            <li>
              Open Graph tags and a dedicated social preview image, so shared
              links look right on WhatsApp, Facebook and X
            </li>
            <li>
              Skip-to-content link, a single main heading and page language
              declared, as part of our WCAG 2.1 AA working target
            </li>
          </ul>
        </div>

        <div className="flex gap-4">
          <Button asChild size="lg">
            <a href={LIVE_URL} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-5 w-5" />
              View Live Website
            </a>
          </Button>
        </div>
      </div>
    </main>
  </div>
);

export default MercyHand;
