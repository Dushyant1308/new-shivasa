import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Breadcrumb } from "@/components/ui";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with Shivasa Enterprise, Jamnagar, Gujarat.",
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  "Kamdar Colony Road, Kamdar Colony, Jamnagar, Gujarat 361006",
)}&output=embed`;

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex gap-5 text-lg sm:text-xl">
      <span className="mt-1 h-7 w-7 shrink-0">{icon}</span>
      <div>{children}</div>
    </div>
  );
}

const iconProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, className: "h-7 w-7", "aria-hidden": true } as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-8">
      <Breadcrumb current="Contact us" />
      <h1 className="sr-only">Contact us</h1>

      <section className="mt-10 rounded-[36px] bg-mist px-6 pt-8 pb-40 sm:px-12">
        <h2 className="text-xl font-bold text-brand sm:px-24">{company.name}</h2>
        <div className="mt-8 space-y-8 sm:px-24">
          <Row
            icon={
              <svg {...iconProps}>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
              </svg>
            }
          >
            {company.phones.map((p, i) => (
              <span key={p}>
                {i > 0 && <span className="px-1.5">|</span>}
                <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-brand">
                  {p}
                </a>
              </span>
            ))}
          </Row>
          <Row
            icon={
              <svg {...iconProps}>
                <path d="M12 21s-6-5.5-6-11a6 6 0 1112 0c0 5.5-6 11-6 11z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
            }
          >
            <address className="not-italic">{company.address}</address>
          </Row>
          <Row
            icon={
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="M3 6l9 7 9-7" />
              </svg>
            }
          >
            <a href={`mailto:${company.email}`} className="underline underline-offset-4 hover:text-brand">
              {company.email}
            </a>
          </Row>
        </div>

        <div className="mt-10 bg-white p-2.5 shadow-md">
          <iframe
            src={mapSrc}
            title="Shivasa Enterprise location map"
            className="h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <div className="relative -mt-32 grid items-center gap-12 sm:px-12 md:grid-cols-[minmax(0,460px)_1fr] md:pl-40">
        <ContactForm />
        <div className="flex justify-center">
          <a
            href="#enquiry"
            className="flex h-44 w-44 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white ring-1 ring-brand ring-offset-[6px] transition hover:bg-brand-dark"
          >
            Inquire Now
          </a>
        </div>
      </div>
    </div>
  );
}
