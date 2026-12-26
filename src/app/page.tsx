import { ScrollytellingHome } from "@/features/home/ScrollytellingHome";

export default function HomePage() {
  return (
    <div className="h-svh w-full overflow-hidden bg-[#111111]">
      <main className="h-full w-full overflow-hidden">
        <ScrollytellingHome />
      </main>
    </div>
  );
}
