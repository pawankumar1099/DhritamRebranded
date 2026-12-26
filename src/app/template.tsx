import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="route-fade-in flex min-h-full flex-1 flex-col">
      {children}
    </div>
  );
}
