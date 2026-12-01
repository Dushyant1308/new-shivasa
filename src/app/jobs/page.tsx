import type { Metadata } from "next";
import { Breadcrumb, PillButton } from "@/components/ui";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Current openings at Shivasa Enterprise.",
};

// The design leaves the Jobs page empty. Add openings here when there are some.
const jobs: { title: string; location: string; type: string }[] = [];

export default function JobsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-8">
      <Breadcrumb current="Job" />
      <h1 className="mt-8 text-center text-5xl font-bold tracking-tight sm:text-6xl">
        J<span className="text-brand">obs</span>
      </h1>

      {jobs.length === 0 ? (
        <div className="mx-auto mt-14 max-w-2xl rounded-3xl bg-mist px-8 py-14 text-center">
          <p className="text-2xl font-semibold">There are no open positions right now.</p>
          <p className="mt-4 text-lg leading-relaxed text-neutral-700">
            We are always looking for skilled engineers, technicians and professionals. Send your CV to{" "}
            <a href={`mailto:${company.email}`} className="text-brand underline underline-offset-4">
              {company.email}
            </a>{" "}
            and we will reach out when a suitable role opens up.
          </p>
          <div className="mt-8">
            <PillButton href="/contact">Get In Touch with Us</PillButton>
          </div>
        </div>
      ) : (
        <ul className="mx-auto mt-14 max-w-3xl divide-y divide-neutral-200">
          {jobs.map((j) => (
            <li key={j.title} className="py-6">
              <h2 className="text-xl font-bold text-brand">{j.title}</h2>
              <p className="mt-1 text-neutral-700">
                {j.location} · {j.type}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
