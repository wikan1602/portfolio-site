"use client";

import { usePathname } from "next/navigation";

// The contact page already is the invitation, so the footer doesn't repeat it there.
export default function FooterInvite({ children }: { children: React.ReactNode }) {
  return usePathname() === "/contact" ? <div /> : <div>{children}</div>;
}
