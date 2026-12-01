import Image from "next/image";
import ClientCarousel from "@/components/ClientCarousel";
import { AccentHeading, DottedDivider, Network, PillButton } from "@/components/ui";
import { industries, mission, vision } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#8d8a87] via-[#a29b93] to-[#6f6b68]">
        <div className="absolute inset-0 md:left-auto md:w-[55%]">
          <Image
            src="/images/hero-team.png"
            alt="Shivasa engineers reviewing project plans on site"
            fill
            preload
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#8f8a85] to-transparent" />
        </div>
        <div className="absolute inset-0 bg-[#8f8a85]/60 md:hidden" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-16 lg:min-h-[600px] lg:px-8">
          <div className="max-w-2xl rounded-[28px] bg-white p-8 shadow-xl sm:p-11">
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              <span className="text-brand">Shivasa,</span> Delivering Solutions Across Industries.
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed text-neutral-700">
              We are Shivasa, a leading staffing service provider in India, with more than five years of experience in
              the manpower sector. We have developed a strong reputation by concentrating on all facets of hiring and
              workforce management.
            </p>
            <div className="mt-10">
              <PillButton href="/contact">Inquire Now</PillButton>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="py-12">
        <DottedDivider side="left" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-2 lg:px-8">
          <div>
            <AccentHeading accent="O" rest="ur Vision" className="text-4xl" />
            <p className="mt-5 max-w-lg text-xl leading-relaxed">{vision}</p>
          </div>
          <div className="md:pt-4">
            <AccentHeading accent="O" rest="ur Mission" className="text-4xl" restAccent />
            <p className="mt-5 max-w-lg text-xl leading-relaxed">{mission}</p>
          </div>
        </div>
        <DottedDivider side="right" />
      </section>

      {/* Industries */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <AccentHeading accent="Industries" rest=" we serve" className="text-center text-4xl" />
          <ul className="mt-14 grid grid-cols-2 justify-items-center gap-x-6 gap-y-10 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 sm:gap-y-12">
            {industries.map((ind) => (
              <li key={ind.slug} className="flex w-36 flex-col items-center gap-4 sm:w-44">
                <div className="flex aspect-square w-full items-center justify-center rounded-[28px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-lg">
                  <Image
                    src={`/images/industries/${ind.slug}.png`}
                    alt=""
                    width={144}
                    height={144}
                    className="w-3/4"
                  />
                </div>
                <span className="text-center text-xl">{ind.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Clients */}
      <section className="relative pt-20 pb-12">
        <Network className="absolute top-0 left-1/2 w-[640px] -translate-x-1/2 opacity-15" />
        <h2 className="relative text-center text-4xl font-bold text-brand">Our clients</h2>
        <div className="relative mt-12">
          <ClientCarousel />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Interested in our end-to-end <span className="text-brand">work force services?</span>
        </h2>
        <div className="mt-10">
          <PillButton href="/contact">Get In Touch with Us</PillButton>
        </div>
      </section>
    </>
  );
}
