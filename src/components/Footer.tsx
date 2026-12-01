import Image from "next/image";
import Link from "next/link";
import { company, complianceActs } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[1.6fr_1fr] lg:px-8">
        <div className="space-y-8 text-[17px] leading-relaxed">
          <Image src="/images/footer-logo.png" alt="" width={80} height={80} className="h-16 w-16" />
          <p>
            {company.name}
            <br />
            {company.tagline}
          </p>
          <p className="max-w-md">{company.address}</p>
          <div className="space-y-4">
            <p>
              Email :{" "}
              <a href={`mailto:${company.email}`} className="underline underline-offset-2 hover:text-brand-light">
                {company.email}
              </a>
            </p>
            <p>
              Contact us :{" "}
              {company.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && <span className="px-2">|</span>}
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-brand-light">
                    {p}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold">
            <Link href="/services#compliance-management" className="hover:text-brand-light">
              Services
            </Link>
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[17px] font-medium marker:text-white">
            {complianceActs.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-sm text-white/80">
        © {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
