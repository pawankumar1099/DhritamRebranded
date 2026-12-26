import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms",
  description: "Website terms and non-medical wellness limitations.",
};

export default function TermsPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Terms"
          title="Terms & non-medical boundaries."
          description="Structural draft pending legal counsel review prior to public release."
        />

        <section className="py-12">
          <Reveal className="mx-auto max-w-3xl divide-y divide-[#cacacb] border-t border-b border-[#cacacb] px-6 sm:px-8">
            <div className="rounded-none py-[24px]">
              <h2 className="type-heading-md text-[#111111]">
                Non-medical wellness scope
              </h2>
              <p className="type-body-md mt-2 text-[#39393b]">
                Kavach X prototypes and website materials are not intended for medical
                diagnosis, treatment, cure, or clinical decision-making.
              </p>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
