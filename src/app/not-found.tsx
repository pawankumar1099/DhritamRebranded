import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <>
      <TopNav />
      <main className="flex flex-1 items-center justify-center bg-[#ffffff] px-6 py-24">
        <div className="max-w-md rounded-none bg-[#f5f5f5] p-8">
          <p className="type-caption-md text-[#707072]">404 · Not Found</p>
          <h1 className="type-heading-xl mt-2 text-[#111111]">Page not found</h1>
          <p className="type-body-md mt-3 text-[#39393b]">
            The requested route does not exist on Dhritam.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary">
              Return home
            </ButtonLink>
            <ButtonLink href="/kavach-x" variant="secondary">
              Kavach X
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
