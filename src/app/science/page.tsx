import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { RESEARCH_PRINCIPLES } from "@/data/dhritam";

export const metadata: Metadata = {
  title: "Science & Research",
  description: "Evidence-led methodology and responsible physiological sensing.",
};

export default function SciencePage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Science & Research"
          title="Built on signals. Guided by evidence."
          description="Measurement quality, repeatability, and transparent limitations precede derived metrics."
        />

        <section className="py-12">
          <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 sm:px-8 md:grid-cols-3 lg:px-12">
            {RESEARCH_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="rounded-none border-t border-[#cacacb] pt-4 transition-colors duration-200 hover:border-[#111111]">
                  <h2 className="type-heading-md text-[#111111]">{item.title}</h2>
                  <p className="type-caption-md mt-2 font-normal text-[#39393b]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
