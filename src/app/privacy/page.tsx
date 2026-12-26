import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Local-first V1 data handling and website enquiry privacy.",
};

export default function PrivacyPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Privacy"
          title="Local-first data architecture."
          description="Draft structural privacy overview reflecting the V1 mobile baseline. Subject to legal review prior to commercial launch."
        />

        <section className="py-12">
          <Reveal className="mx-auto max-w-3xl divide-y divide-[#cacacb] border-t border-b border-[#cacacb] px-6 sm:px-8">
            <div className="rounded-none py-[24px]">
              <h2 className="type-heading-md text-[#111111]">On-device storage</h2>
              <p className="type-body-md mt-2 text-[#39393b]">
                In the V1 engineering baseline, physiological sessions are stored
                locally on your phone with user-initiated export and deletion.
              </p>
            </div>
            <div className="rounded-none py-[24px]">
              <h2 className="type-heading-md text-[#111111]">Website enquiries</h2>
              <p className="type-body-md mt-2 text-[#39393b]">
                Details submitted through Early Access or Contact forms are used only to
                respond or send consented updates.
              </p>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
