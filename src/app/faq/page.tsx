import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ_ITEMS } from "@/data/dhritam";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Kavach X and the Dhritam app.",
};

export default function FaqPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="FAQ"
          title="Frequently asked questions."
          description="Confirmed product and V1 local-first app details."
        />

        <section className="py-12">
          <div className="mx-auto max-w-3xl px-6 sm:px-8">
            <Reveal>
              <FaqAccordion items={FAQ_ITEMS} />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
