import type { Metadata } from "next";
import { EarlyAccessForm } from "@/components/forms/EarlyAccessForm";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Early Access",
  description: "Follow Kavach X development milestones.",
};

export default function EarlyAccessPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Early Access"
          title="Follow Kavach X development."
          description="Register to receive milestone updates. Registration does not imply a guaranteed device, price, or delivery date."
        />

        <section className="py-12">
          <div className="mx-auto max-w-xl px-6 sm:px-8">
            <Reveal>
              <EarlyAccessForm />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
