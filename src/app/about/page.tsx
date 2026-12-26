import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About Dhritam and our mission in smart clothing.",
};

export default function AboutPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="About Dhritam"
          title="Bringing physiological sensing closer to everyday life."
          description="Hardware, textile engineering, software, and research aligned around dependable signal acquisition."
        />

        <section className="py-12">
          <div className="mx-auto grid w-full max-w-[1440px] gap-2 px-6 sm:px-8 md:grid-cols-3 lg:px-12">
            {[
              {
                title: "Our mission",
                body: "Integrate physiological sensing naturally into daily-wear clothing without adhesive patches or fragmented apps.",
              },
              {
                title: "Our principle",
                body: "Connection before intelligence: verify hardware contact and packet integrity before derived insights.",
              },
              {
                title: "Verified team assets",
                body: "Founder and team portraits, roles, and approved institutional affiliations will be published upon sign-off.",
              },
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 0.06} className="h-full">
                <div className="h-full rounded-none bg-[#f5f5f5] p-8 transition-colors duration-200 hover:bg-[#ededee]">
                  <h2 className="type-heading-lg text-[#111111]">{card.title}</h2>
                  <p className="type-body-md mt-3 text-[#39393b]">{card.body}</p>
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
