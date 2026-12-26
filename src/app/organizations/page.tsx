import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "For Organizations",
  description: "Research collaborations and privacy-first organizational pilots.",
};

export default function OrganizationsPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Organizations"
          title="Privacy-first research & wellness pilots."
          description="Organizations do not receive individual employee physiological data or surveillance dashboards."
          actions={
            <ButtonLink href="/contact" variant="primary">
              Pilot enquiry
            </ButtonLink>
          }
        />

        <section className="py-12">
          <div className="mx-auto max-w-3xl px-6 sm:px-8">
            <Reveal>
              <div className="rounded-none bg-[#f5f5f5] p-8 transition-colors duration-200 hover:bg-[#ededee]">
                <h2 className="type-heading-lg text-[#111111]">
                  Non-surveillance commitment
                </h2>
                <p className="type-body-md mt-3 text-[#39393b]">
                  Individual physiological traces belong to the wearer. Organizational
                  collaborations require voluntary participant consent and strict privacy
                  review.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
