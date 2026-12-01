import type { Metadata } from "next";
import Image from "next/image";
import { AccentHeading, Breadcrumb, Network } from "@/components/ui";
import { mission, vision, whyShivasa } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description: "Shivasa is a leading staffing service provider in India with more than five years in the manpower sector.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Network className="absolute top-8 -right-6 w-72 opacity-90" />
        <Network className="absolute top-24 -left-24 w-64 -scale-x-100 opacity-90" />
        <div className="relative mx-auto max-w-7xl px-6 pt-8 pb-14 lg:px-8">
          <Breadcrumb current="About" />
          <h1 className="mt-8 text-center text-6xl font-bold tracking-tight sm:text-7xl">
            A<span className="text-brand">bout</span> u<span className="text-brand">s</span>
          </h1>
        </div>
      </section>

      <section className="relative bg-white shadow-[0_-6px_18px_rgba(0,0,0,0.06),0_10px_18px_rgba(0,0,0,0.08)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-8 lg:grid-cols-2 lg:px-8">
          <p className="text-justify text-[17px] leading-loose">
            We are Shivasa, a leading staffing service provider in India, with more than five years of experience in the
            manpower sector. We have developed a strong reputation by concentrating on all facets of hiring and workforce
            management. Our comprehensive range of services includes requirement, candidate sourcing, assessment,
            selection, onboarding, payroll management, and compliance with all statutory regulations. We are committed to
            delivering exceptional service and maintaining the highest standards in our industry.
          </p>
          <Image
            src="/images/about-team.png"
            alt="The Shivasa team"
            width={672}
            height={422}
            className="w-full rounded-[32px] shadow-xl"
            preload
          />
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <Network className="absolute top-16 -right-10 w-56" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 lg:px-8">
          <Image
            src="/images/why-collage.png"
            alt="Planning, quality and benefits: what Shivasa gives you"
            width={465}
            height={460}
            className="mx-auto w-full max-w-md"
          />
          <div>
            <AccentHeading accent="W" rest="hy Shivasa?" className="text-4xl" />
            <ul className="mt-5 list-disc space-y-1.5 pl-6 text-xl">
              {whyShivasa.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-12 md:grid-cols-2 lg:px-8">
        <div className="md:order-1">
          <AccentHeading as="h2" accent="O" rest="ur Mission" className="text-4xl" restAccent />
          <p className="mt-5 max-w-lg text-xl leading-relaxed">{mission}</p>
        </div>
        <Image
          src="/images/mission.png"
          alt="A hand holding a connected network of people"
          width={638}
          height={378}
          className="w-full md:order-2"
        />
      </section>

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 md:grid-cols-2 lg:px-8">
        <Image src="/images/vision.png" alt="Shivasa team members giving thumbs up" width={638} height={382} className="w-full" />
        <div>
          <AccentHeading accent="O" rest="ur Vision" className="text-4xl" />
          <p className="mt-5 max-w-lg text-xl leading-relaxed">{vision}</p>
        </div>
      </section>
    </>
  );
}
