import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { AppUiShowcase } from "@/features/home/AppUiShowcase";

export const metadata: Metadata = {
  title: "The App",
  description: "Local-first Dhritam V1 mobile app architecture.",
};

export default function AppPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Mobile Experience · V1"
          title="The digital experience behind Kavach X."
          description="Focused on dependable Bluetooth connection, packet parsing, explicit data gaps, and local-first device storage."
        />

        <section className="py-12">
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <Reveal>
              <AppUiShowcase />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
