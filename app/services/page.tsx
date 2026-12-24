import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getPublishedProjects } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Services",
  "Workflow automation, data pipelines and private AI built on your own servers, from first look to handover.",
  "/services",
);

export const revalidate = 300;

const OFFERS = [
  {
    title: "Automation and data pipelines",
    lede: "For teams still copying data between systems by hand.",
    jobs: [
      "Read invoices from email and file them in your internal database",
      "Keep several platforms in sync through their APIs",
      "Move Zapier workflows to a setup you host yourself",
    ],
    tools: "n8n, Python, PostgreSQL, Docker",
    proof: ["hospital-data-warehouse-cdc", "autonomous-finance-analyst"],
  },
  {
    title: "Private AI and language models",
    lede: "For organizations whose data can't go to a public AI service.",
    jobs: [
      "Search your internal documents and get answers with RAG",
      "Run language models such as Qwen on your own hardware for sensitive records",
      "Connect chatbots and agents to your management system",
    ],
    tools: "LangChain, Qwen, Ollama, vLLM",
    proof: ["on-premise-clinical-rag-system", "cloud-api-to-local-inference"],
  },
];

const PROCESS = [
  { title: "Find the bottleneck", text: "We walk through how the work happens today and agree on what the system has to do." },
  { title: "Build and test", text: "I build in short rounds and test for speed along the way, so you can correct course early." },
  { title: "Hand it over", text: "It goes live on your servers, with documentation and a walkthrough for your team." },
];

export default async function ServicesPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <PageHeader title="Services">
        <p>Two kinds of work, often in the same project. Both end with a system that runs on your servers and that your team understands.</p>
      </PageHeader>

      {OFFERS.map((o, i) => (
        <section key={o.title} className={`py-[clamp(48px,6vw,96px)] ${i % 2 === 0 ? "bg-surface" : ""}`}>
          <div className="shell grid gap-x-16 gap-y-9 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.05] tracking-[-0.035em]">{o.title}</h2>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-muted">{o.lede}</p>
            </div>
            <div className="lg:col-span-7">
              <ul className="border-b border-line">
                {o.jobs.map((j) => (
                  <li key={j} className="border-t border-line py-4 text-[clamp(18px,1.5vw,21px)] font-medium leading-snug">{j}</li>
                ))}
              </ul>
              <dl className="mt-7 grid gap-6 leading-relaxed sm:grid-cols-2">
                <div>
                  <dt className="font-semibold">Usual tools</dt>
                  <dd className="m-0 mt-1 text-muted">{o.tools}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Done before</dt>
                  {projects
                    .filter((p) => o.proof.includes(p.slug))
                    .map((p) => (
                      <dd key={p.slug} className="m-0 text-muted">
                        {p.problem ? (
                          <Link href={`/portfolio/${p.slug}`} className="link inline-block py-1.5">{p.title}</Link>
                        ) : (
                          <a href={p.externalUrl!} target="_blank" rel="noopener noreferrer" className="link inline-block py-1.5">{p.title}</a>
                        )}
                      </dd>
                    ))}
                </div>
              </dl>
            </div>
          </div>
        </section>
      ))}

      <section className="shell grid gap-x-16 gap-y-9 border-t border-line py-[clamp(56px,7vw,112px)] lg:grid-cols-12">
        <h2 className="text-[clamp(28px,3.4vw,48px)] font-bold leading-[1.05] tracking-[-0.035em] lg:col-span-5">How a project runs</h2>
        <ol className="flex flex-col gap-8 lg:col-span-7">
          {PROCESS.map((p) => (
            <li key={p.title}>
              <h3 className="text-xl font-bold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-1.5 max-w-[58ch] text-[17px] leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
