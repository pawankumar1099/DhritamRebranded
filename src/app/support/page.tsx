import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Support",
  description: "Pairing, signal-quality checks, and local data export/deletion.",
};

export default function SupportPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Support"
          title="Setup & troubleshooting."
          description="V1 app pairing, contact checks, and local data management."
          actions={
            <ButtonLink href="/contact" variant="primary">
              Contact support
            </ButtonLink>
          }
        />

        <section className="py-12">
          <div className="mx-auto grid w-full max-w-[1440px] gap-2 px-6 sm:px-8 md:grid-cols-2 lg:px-12">
            {[
              {
                title: "Bluetooth pairing",
                body: "Enable Bluetooth permissions, ensure the module is charged, and select Kavach X from the Devices scan screen.",
              },
              {
                title: "Signal quality",
                body: "Inspect text-based contact quality indicators and adjust garment fit so torso electrodes sit flat against the skin.",
              },
              {
                title: "Local export & deletion",
                body: "Use App Settings to export recorded sessions locally or permanently wipe local storage.",
              },
              {
                title: "Garment care",
                body: "Final laundering and electronics-removal instructions will be published prior to hardware shipment.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 2) * 0.06} className="h-full">
                <div className="h-full rounded-none bg-[#f5f5f5] p-8 transition-colors duration-200 hover:bg-[#ededee]">
                  <h2 className="type-heading-lg text-[#111111]">{item.title}</h2>
                  <p className="type-body-md mt-2 text-[#39393b]">{item.body}</p>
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
