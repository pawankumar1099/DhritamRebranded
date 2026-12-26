import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ANATOMY_COMPONENTS, SIGNAL_CHANNELS } from "@/data/dhritam";

export const metadata: Metadata = {
  title: "Kavach X",
  description: "Smart daily-wear undergarment with integrated physiological sensing.",
};

export default function KavachXPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Product"
          title="Meet Kavach X."
          description="A smart daily-wear undergarment designed to bring physiological sensing into everyday clothing."
          actions={
            <>
              <ButtonLink href="/early-access" variant="primary">
                Join early access
              </ButtonLink>
              <ButtonLink href="/technology" variant="secondary">
                Sensing architecture
              </ButtonLink>
            </>
          }
        />

        <section className="py-12">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <h2 className="type-heading-lg text-[#111111]">Component anatomy</h2>
            <div className="mt-6 grid gap-2 md:grid-cols-2">
              {ANATOMY_COMPONENTS.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <article className="group rounded-none bg-[#ffffff] p-0">
                    <div className="relative flex aspect-[16/9] items-end justify-between rounded-none bg-[#f5f5f5] p-6 transition-colors duration-300 group-hover:bg-[#ededee]">
                      <div className="absolute top-3 left-3">
                        <StatusBadge status={item.status} />
                      </div>
                      <span className="font-mono text-[12px] text-[#707072] transition-transform duration-300 group-hover:translate-x-0.5">
                        0{idx + 1} · {item.zone}
                      </span>
                    </div>
                    <div className="pt-2 pb-4">
                      <h3 className="type-body-strong text-[#111111]">{item.name}</h3>
                      <p className="type-caption-md mt-1 font-normal text-[#39393b]">
                        {item.summary}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto w-full max-w-[1440px] border-t border-[#cacacb] px-6 pt-12 sm:px-8 lg:px-12">
            <h2 className="type-heading-lg text-[#111111]">Supported channels</h2>
            <div className="mt-6 grid gap-x-2 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {SIGNAL_CHANNELS.map((ch, idx) => (
                <Reveal key={ch.id} delay={(idx % 3) * 0.05}>
                  <article className="group rounded-none bg-[#ffffff] p-0">
                    <div className="relative flex aspect-[16/10] items-end rounded-none bg-[#f5f5f5] p-5 transition-colors duration-300 group-hover:bg-[#ededee]">
                      <div className="absolute top-3 left-3">
                        <StatusBadge status={ch.status} />
                      </div>
                      <span className="font-mono text-[12px] text-[#707072] transition-transform duration-300 group-hover:translate-x-0.5">
                        {ch.unit}
                      </span>
                    </div>
                    <div className="pt-2">
                      <h3 className="type-body-strong text-[#111111]">{ch.name}</h3>
                      <p className="type-caption-md text-[#707072]">{ch.kind}</p>
                      <p className="type-caption-md mt-2 font-normal text-[#39393b]">
                        {ch.summary}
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
