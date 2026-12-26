import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PIPELINE_STEPS, SIGNAL_CHANNELS } from "@/data/dhritam";

export const metadata: Metadata = {
  title: "Technology",
  description: "Garment-integrated sensing, packet processing, and signal quality.",
};

export default function TechnologyPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Technology"
          title="Engineering physiological sensing into everyday clothing."
          description="Garment electrodes, embedded acquisition, wireless BLE transmission, and local-first mobile review."
        />

        <section className="py-12">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <h2 className="type-heading-lg text-[#111111]">Pipeline stages</h2>
            <div className="mt-6 grid border-t border-b border-[#cacacb] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#cacacb]">
              {PIPELINE_STEPS.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.05} className="h-full">
                  <div className="h-full rounded-none p-6 transition-colors duration-200 hover:bg-[#f5f5f5]/60">
                    <p className="font-mono text-[12px] text-[#707072]">{step.step}</p>
                    <h3 className="type-body-strong mt-2 text-[#111111]">{step.title}</h3>
                    <p className="type-caption-md mt-2 font-normal text-[#39393b]">
                      {step.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <h2 className="type-heading-lg text-[#111111]">Sensor library</h2>
            <div className="mt-6 grid gap-x-2 gap-y-8 md:grid-cols-2">
              {SIGNAL_CHANNELS.map((ch, idx) => (
                <Reveal key={ch.id} delay={(idx % 2) * 0.05}>
                  <article className="group rounded-none bg-[#ffffff] p-0">
                    <div className="relative flex aspect-[16/9] items-end rounded-none bg-[#f5f5f5] p-6 transition-colors duration-300 group-hover:bg-[#ededee]">
                      <div className="absolute top-3 left-3">
                        <StatusBadge status={ch.status} />
                      </div>
                      <span className="font-mono text-[12px] text-[#707072] transition-transform duration-300 group-hover:translate-x-0.5">
                        {ch.kind} · {ch.unit}
                      </span>
                    </div>
                    <div className="pt-2">
                      <h3 className="type-body-strong text-[#111111]">{ch.name}</h3>
                      <p className="type-caption-md mt-2 font-normal text-[#39393b]">
                        {ch.summary}
                      </p>
                      <p className="type-caption-sm mt-2 font-normal text-[#707072]">
                        Limitation: {ch.limitation}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
