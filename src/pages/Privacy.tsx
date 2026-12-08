import { Link } from "react-router-dom";
import { COMPANY } from "@/lib/company";

const EFFECTIVE_DATE = "8 December 2026";

const Privacy = () => (
  <main id="main-content" className="project-page legal-page">
    <div className="max-w-6xl mx-auto px-6">
      <p className="eyebrow mb-4">LEGAL</p>
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
        Privacy Notice
      </h1>
      <p className="text-muted-foreground mb-10">
        Effective date: {EFFECTIVE_DATE}. Last updated: {EFFECTIVE_DATE}.
      </p>

      <div className="prose prose-lg max-w-3xl">
        <h2>1. Introduction</h2>
        <p>
          {COMPANY.tradingName} (“M’Global”, “we”, “our”, “us”) respects your
          privacy. This notice explains how we collect, use, share, store and
          protect personal data when you visit{" "}
          <a href={COMPANY.website}>{COMPANY.domain}</a>, contact us, or work
          with us as a client. It is written to comply with Kenya’s Data
          Protection Act, 2019 and the Data Protection (General) Regulations,
          2021.
        </p>

        <h2>2. Who we are</h2>
        <p>
          {COMPANY.tradingName} is the trading name of{" "}
          {COMPANY.registeredName}, a business name registered in Kenya under
          the Registration of Business Names Act (Cap. 499), registration No.{" "}
          {COMPANY.registrationNumber}. Our office is at {COMPANY.office}.
        </p>
        <p>
          For personal data collected through this website and in running our
          business, we are the <strong>data controller</strong>. When we build,
          host or maintain websites, apps and systems for a client and process
          personal data on that client’s behalf, the client is the data
          controller and we act as its <strong>data processor</strong> (see
          section 9).
        </p>

        <h2>3. Who this notice applies to</h2>
        <ul>
          <li>Visitors to our website</li>
          <li>
            People who contact us through the contact form, by email, phone or
            social media
          </li>
          <li>Representatives of our clients, prospective clients and suppliers</li>
          <li>People who apply to work with us</li>
        </ul>

        <h2>4. Personal data we collect</h2>
        <h3>4.1 Information you give us</h3>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, the
            subject of your enquiry and your message.
          </li>
          <li>
            <strong>Correspondence:</strong> the contents of emails, calls and
            messages you send us, with your contact details.
          </li>
          <li>
            <strong>Client engagements:</strong> names, job titles and business
            contact details of client staff, project instructions, and billing
            information such as invoices and M-Pesa or bank payment
            references. We do not store payment card numbers.
          </li>
          <li>
            <strong>Job applications:</strong> your CV and the details in your
            application.
          </li>
        </ul>
        <h3>4.2 Information collected automatically</h3>
        <ul>
          <li>
            <strong>Usage and device information:</strong> pages viewed, time
            on page, referring site, approximate location (country or city),
            browser, device type and operating system, collected through Google
            Analytics only if you accept analytics cookies (see section 10).
          </li>
          <li>
            <strong>Server logs:</strong> our hosting provider records
            technical data such as IP address, browser and the time of each
            request, to deliver and secure the website.
          </li>
        </ul>
        <p>
          We do not ask for sensitive personal data through this website.
          Please do not include it in your message.
        </p>

        <h2>5. How and why we use your data</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Purpose</th>
              <th scope="col">Lawful basis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Replying to your enquiry and preparing quotes or proposals</td>
              <td>Steps taken at your request before entering a contract; our legitimate interests</td>
            </tr>
            <tr>
              <td>Delivering and supporting the services we have agreed with you</td>
              <td>Performance of a contract</td>
            </tr>
            <tr>
              <td>Invoicing, record-keeping and tax</td>
              <td>Legal obligation</td>
            </tr>
            <tr>
              <td>Understanding how the website is used so we can improve it</td>
              <td>Your consent, given through our cookie banner</td>
            </tr>
            <tr>
              <td>Keeping the website, our systems and client systems secure</td>
              <td>Our legitimate interests; legal obligation</td>
            </tr>
            <tr>
              <td>Considering job applications</td>
              <td>Steps taken at your request; our legitimate interests</td>
            </tr>
            <tr>
              <td>Sending news or marketing about our services</td>
              <td>Your consent, which you can withdraw at any time</td>
            </tr>
          </tbody>
        </table>
        <p>
          We do not sell personal data, and we do not use your data for any
          purpose that is incompatible with the reason it was collected.
        </p>

        <h2>6. Who we share data with</h2>
        <p>We share personal data only where needed, with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who process it for us under
            contract: Web3Forms, which delivers contact form messages to our
            inbox; Netlify, which hosts this website; Google, which provides
            website analytics; and our business email provider.
          </li>
          <li>
            <strong>Our team and subcontractors</strong> working on your
            project, who are bound by confidentiality obligations.
          </li>
          <li>
            <strong>Professional advisers</strong> such as accountants,
            auditors and lawyers.
          </li>
          <li>
            <strong>Authorities</strong>, including the Kenya Revenue
            Authority and law enforcement, where the law, a court order or a
            regulator requires it.
          </li>
        </ul>

        <h2>7. International transfers</h2>
        <p>
          Some of our service providers, including Web3Forms, Netlify and
          Google, process data on servers outside Kenya. Where data is
          transferred outside Kenya, we rely on providers that offer
          appropriate safeguards for personal data, such as contractual
          protections and encryption, as required by sections 48 to 50 of the
          Data Protection Act, 2019.
        </p>

        <h2>8. How long we keep data</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Data</th>
              <th scope="col">How long</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enquiries that do not lead to an engagement</td>
              <td>Up to 24 months after our last contact</td>
            </tr>
            <tr>
              <td>Client project records and correspondence</td>
              <td>The length of the engagement plus 3 years</td>
            </tr>
            <tr>
              <td>Invoices, payment and tax records</td>
              <td>At least 5 years, as required by Kenyan tax law</td>
            </tr>
            <tr>
              <td>Job applications that are not successful</td>
              <td>Up to 12 months</td>
            </tr>
            <tr>
              <td>Google Analytics data</td>
              <td>14 months, after which Google deletes it</td>
            </tr>
          </tbody>
        </table>
        <p>
          We may keep data longer where it is needed for an active dispute,
          investigation or legal claim. When data is no longer needed, we
          delete it securely or anonymise it.
        </p>

        <h2>9. Data we process for our clients</h2>
        <p>
          When we build or run a website, app or system that holds personal
          data for a client, we process that data only on the client’s
          documented instructions, under a data processing agreement. In
          particular, we:
        </p>
        <ul>
          <li>keep it confidential during and after the engagement;</li>
          <li>
            give access only to team members who need it for the project;
          </li>
          <li>
            register domains, hosting and accounts in the client’s name, not
            ours;
          </li>
          <li>
            tell the client without delay if we become aware of a personal
            data breach;
          </li>
          <li>
            help the client respond to requests from the people whose data it
            holds; and
          </li>
          <li>
            return or delete the data at the end of the engagement, as the
            client instructs.
          </li>
        </ul>
        <p>
          Our data processing agreement is available on request. If you want
          to exercise your rights over data held in a client’s system, please
          contact that organisation first; we will support it in responding.
        </p>

        <h2>10. Cookies and analytics</h2>
        <p>
          When you first visit, we ask whether you accept analytics cookies.
          Google Analytics 4 is not loaded, and no analytics cookies are set,
          unless you choose “Accept analytics”. If you accept, it sets cookies
          (named <code>_ga</code> and <code>_ga_*</code>) to tell visits apart
          and measure how the site is used; these last up to two years. We use
          the reports only in aggregate, to understand which pages are useful,
          and we do not use them to identify you. We do not use advertising
          cookies.
        </p>
        <p>
          We remember your choice on your device. You can change it at any time
          through “Cookie settings” in the website footer; if you withdraw
          consent, we stop analytics and delete its cookies. You can also block
          or delete cookies in your browser settings, or install Google’s{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
          >
            Analytics opt-out add-on
          </a>
          . The rest of the site works without cookies.
        </p>

        <h2>11. How we protect data</h2>
        <p>
          We use technical and organisational measures appropriate to the
          risk, including encrypted connections (HTTPS) across our website,
          access limited to people who need it, multi-factor authentication on
          our key accounts, testing changes on staging before release, backups
          before changes to client systems, and confidentiality obligations
          for everyone who works with us.
        </p>

        <h2>12. Your rights</h2>
        <p>Under the Data Protection Act, 2019, you have the right to:</p>
        <ul>
          <li>be informed of how your personal data is used;</li>
          <li>access the personal data we hold about you;</li>
          <li>have inaccurate or misleading data corrected;</li>
          <li>have false, misleading or unnecessary data deleted;</li>
          <li>object to all or part of the processing of your data;</li>
          <li>have your data provided to you or another organisation in a portable format;</li>
          <li>withdraw your consent at any time, where we rely on consent; and</li>
          <li>not be subject to decisions based solely on automated processing.</li>
        </ul>
        <p>
          To exercise any of these rights, email us at the address in section
          16. We may need to confirm your identity first. We will respond
          within the time limits set by the Data Protection (General)
          Regulations, 2021, and free of charge in most cases.
        </p>

        <h2>13. Personal data breaches</h2>
        <p>
          If a breach of personal data we control is likely to put your rights
          and freedoms at risk, we will notify the Office of the Data
          Protection Commissioner within 72 hours of becoming aware of it, and
          tell you without undue delay where the law requires it.
        </p>

        <h2>14. Children</h2>
        <p>
          Our website and services are intended for adults and organisations.
          We do not knowingly collect personal data from children. If you
          believe a child has sent us personal data, please contact us and we
          will delete it.
        </p>

        <h2>15. Complaints</h2>
        <p>
          If you have a concern about how we handle your data, please contact
          us first and we will try to resolve it. You also have the right to
          complain to the Office of the Data Protection Commissioner (ODPC),
          Kenya, at{" "}
          <a
            href="https://www.odpc.go.ke"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.odpc.go.ke
          </a>
          .
        </p>

        <h2>16. Contact us</h2>
        <p>
          Data protection contact: {COMPANY.dataProtectionContact},{" "}
          {COMPANY.tradingName}
          <br />
          Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <br />
          Phone: <a href={`tel:${COMPANY.phoneE164}`}>{COMPANY.phone}</a>
          <br />
          Office: {COMPANY.office}
          <br />
          Postal address: {COMPANY.postalAddress}
        </p>

        <h2>17. Changes to this notice</h2>
        <p>
          We may update this notice from time to time. The current version is
          always on this page, with its effective date at the top. Where a
          change materially affects how we use your data, we will tell you
          directly if we have your contact details.
        </p>
      </div>

      <div className="mt-12">
        <Link to="/#contact" className="text-link">
          Back to contact
        </Link>
      </div>
    </div>
  </main>
);

export default Privacy;
