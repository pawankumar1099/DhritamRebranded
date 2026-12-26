import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "General, partnership, research, and support enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <TopNav />
      <main className="flex-1 bg-[#ffffff]">
        <PageHeader
          eyebrow="Contact"
          title="Contact the team."
          description="Send general, partnership, research, or support enquiries."
        />

        <section className="py-12">
          <div className="mx-auto max-w-xl px-6 sm:px-8">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
