import EmailReveal from "@/components/EmailReveal";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta(
  "Contact",
  "Email Wikan Priambudi about an automation, data or private AI project. Replies within 24 hours.",
  "/contact",
);

const HELPFUL = [
  "What the process looks like today, and who does it",
  "Which systems and databases are involved",
  "Roughly how much data or how many requests",
  "Anything that must stay on your own servers",
];

export default function ContactPage() {
  return (
    <>
      <section className="on-field bg-field text-on-field">
        <div className="shell pb-[clamp(56px,7vw,104px)] pt-[clamp(48px,7vw,104px)]">
          <h1 className="max-w-[16ch] text-[clamp(38px,6vw,80px)] font-bold leading-none tracking-[-0.04em]">
            Tell me what’s slowing your team down.
          </h1>
          <p className="mb-10 mt-7 max-w-[54ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-on-field-muted">
            Email is best. I read every message and reply within 24 hours.
          </p>
          <EmailReveal className="break-all text-[clamp(21px,3.4vw,46px)] font-bold tracking-[-0.03em]" />
        </div>
      </section>
      <section className="shell grid gap-x-16 gap-y-12 py-[clamp(56px,7vw,104px)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="mb-5 text-2xl font-bold tracking-[-0.025em]">Useful to mention</h2>
          <ul className="border-b border-line">
            {HELPFUL.map((h) => <li key={h} className="border-t border-line py-4 text-lg">{h}</li>)}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <h2 className="mb-4 text-2xl font-bold tracking-[-0.025em]">Elsewhere</h2>
          <ul className="text-lg">
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">LinkedIn: wikan-priambudi</a></li>
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">GitHub: wikan1602</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
