export interface Testimonial {
  quote: string;
  name: string;
  organisation?: string;
  /** Public website of the client organisation, so a reader can verify it. */
  url?: string;
  location: string;
  service: string;
}

// Only named clients who can be contacted as references. Keep each entry tied
// to a real organisation and, where it has one, its live website.
export const testimonials: Testimonial[] = [
  {
    quote:
      "M'Global took AgriFlock360 from an idea to working hardware in farmers' hands. They designed our smart brooder boards, handled fabrication with the manufacturers, tested every unit, and built the app and admin panel that run it all, even where connectivity is poor.",
    name: "Peter Krahenbuhl",
    organisation: "AgriFlock360",
    url: "https://www.agriflock360.com/",
    location: "USA",
    service: "IoT & Systems",
  },
  {
    quote:
      "M'Global built the whole TRUKFLOW platform with us: the website, the driver and customer mobile app, and the admin panel that gives us real-time visibility of every shipment. They understood logistics, delivered reliably, and still run our social media today.",
    name: "Abisai Nandi",
    organisation: "TRUKFLOW",
    url: "https://www.trukflow.com/",
    location: "Kenya",
    service: "Platform Development",
  },
  {
    quote:
      "M'Global Business Consultancy transformed our online presence with a stunning website that perfectly captures our brand. Their attention to detail is unmatched!",
    name: "Pst. Barnabas Gari",
    organisation: "Deliverance Church International Nyansiongo",
    url: "https://deliverancechurchinternationalnyansiongo.org/",
    location: "Kenya",
    service: "Website Development",
  },
  {
    quote:
      "M'Global's creative, professional e-cards help us connect deeply with our congregation. A true blessing to our ministry.",
    name: "Pst. Laban Isaiya",
    location: "Nairobi, Kenya",
    service: "Graphic Design",
  },
];
