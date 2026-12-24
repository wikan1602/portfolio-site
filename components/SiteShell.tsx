import Link from "next/link";
import Navbar from "@/components/Navbar";
import FooterInvite from "@/components/FooterInvite";
import EmailReveal from "@/components/EmailReveal";
import { NAV, site } from "@/lib/site";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-signal focus:px-4 focus:py-3 focus:font-semibold focus:text-ink">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="grow outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}

// The footer is the contact section on every page, so pages don't repeat a CTA block.
function Footer() {
  const item = "flex min-h-11 items-center text-on-field-muted transition-colors hover:text-on-field";
  return (
    <footer className="on-field bg-field text-on-field">
      <div className="shell grid gap-12 pb-10 pt-[clamp(56px,8vw,112px)] lg:grid-cols-[1fr_auto] lg:gap-24">
        <FooterInvite>
          <h2 className="max-w-[18ch] text-[clamp(30px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.03em]">
            Tell me what’s slowing your team down.
          </h2>
          <p className="mb-7 mt-5 max-w-[52ch] text-[17px] leading-relaxed text-on-field-muted">
            Your stack, your scale and the part that hurts is enough to start. I read every message and reply within 24 hours.
          </p>
          <EmailReveal className="break-all text-[clamp(19px,2.2vw,26px)] font-semibold" />
        </FooterInvite>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 text-[15px] lg:self-end">
          <ul>
            {[...NAV, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={item}>{n.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className={item}>GitHub</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={item}>LinkedIn</a></li>
          </ul>
        </nav>
      </div>
      <div className="shell">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-field-line py-5 text-sm text-on-field-muted">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Bandung, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
