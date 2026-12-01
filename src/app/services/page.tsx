import type { Metadata } from "next";
import ServicesNav from "@/components/ServicesNav";
import { Breadcrumb } from "@/components/ui";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "What We Offer",
  description:
    "Engineering services, manpower outsourcing, shutdown manpower, payroll outsourcing and labour-law compliance management from Shivasa.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-8 pb-12 lg:px-8">
        <Breadcrumb current="Services" />
        <h1 className="mt-8 text-center text-5xl font-bold tracking-tight sm:text-6xl">
          W<span className="text-brand">hat</span> W<span className="text-brand">e</span> O<span className="text-brand">ffer</span>
        </h1>
      </div>

      <div className="bg-mist">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[300px_1fr] lg:px-8">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <ServicesNav />
          </aside>
          <div className="space-y-16">
            {services.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="text-2xl font-bold uppercase text-brand sm:text-3xl">{s.title}</h2>
                <div className="mt-4 space-y-4 text-justify text-[17px] leading-loose">
                  {s.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {s.list && (
                  <>
                    <p className="mt-3 text-[17px] font-semibold text-brand">{s.listIntro}</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-7 text-[17px] font-semibold text-brand">
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
