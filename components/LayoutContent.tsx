"use client";

import { usePathname } from "next/navigation";
import Navigation from "@/components/Navigation";

export default function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showNav = pathname !== "/login" && pathname !== "/signup";

  return (
    <>
      {showNav && <Navigation />}
      {children}
    </>
  );
}

