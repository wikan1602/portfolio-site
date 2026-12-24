import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "About",
  "Wikan Priambudi studied biomedical engineering at ITB and now builds secure backends, private AI and automation in Bandung.",
  "/about",
);

const RECORD = [
  {
    title: "1st place, West Java Health Tech Innovation Competition 2025",
    text: "Led the machine learning for a tool that screens for pulmonary arterial hypertension with a pulse sensor.",
    href: "/portfolio/pah-detection-bi-lstm",
    link: "Read the PAH case study",
  },
  {
    title: "Research presented at ISPACS 2025",
    text: "A comparison of four models that predict type 2 diabetes from vascular stiffness.",
    href: "/portfolio/diabetes-prediction-hemodynamic",
    link: "Read the diabetes case study",
  },
  { title: "Biomedical Engineering, Institut Teknologi Bandung", text: "The training behind the clinical work above." },
];

const STACK = [
  { title: "Backend", items: "Go, Python with FastAPI, Node.js. REST APIs and PostgreSQL." },
  { title: "AI", items: "Local LLMs with Qwen, Ollama and vLLM. RAG with LangChain. Python." },
  { title: "Automation", items: "n8n, Docker, Linux servers." },
  { title: "Data", items: "SQL Server, ETL pipelines, change data capture, database migration." },
  { title: "Software", items: "C# and .NET Core, ASP.NET Web Forms, Next.js, TypeScript." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="A biomedical engineer who builds software." />

      <section className="shell grid gap-x-16 pb-[clamp(64px,8vw,120px)] lg:grid-cols-12">
        <div className="flex max-w-[60ch] flex-col gap-5 font-serif text-[clamp(20px,1.7vw,24px)] leading-[1.6] lg:col-span-8 lg:col-start-5">
          <p>
            I&apos;m Wikan Priambudi. I trained as a biomedical engineer at ITB and work as a backend and AI engineer, connecting the systems organizations already run with newer automation and AI.
          </p>
          <p>
            I&apos;m as comfortable talking to a clinician about a problem as I am building the pipeline that solves it. My base is backend development: APIs in Go and Python on top of PostgreSQL.
          </p>
          <p>
            I host models and workflows on the client&apos;s own servers, so sensitive data stays under their control. The point is to take the boring work off people, so they can get on with the rest.
          </p>
        </div>
      </section>

      <section className="bg-surface py-[clamp(56px,7vw,104px)]">
        <div className="shell grid gap-x-16 gap-y-9 lg:grid-cols-12">
          <h2 className="text-[clamp(28px,3.4vw,48px)] font-bold tracking-[-0.035em] lg:col-span-4">Record</h2>
          <ul className="border-b border-line lg:col-span-8">
            {RECORD.map((r) => (
              <li key={r.title} className="border-t border-line py-6">
                <h3 className="text-[clamp(20px,1.8vw,25px)] font-bold leading-snug tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-muted">{r.text}</p>
                {r.href && <Link href={r.href} className="link mt-1 inline-flex min-h-11 items-center font-semibold">{r.link}</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-9 py-[clamp(56px,7vw,112px)] lg:grid-cols-12">
        <h2 className="text-[clamp(28px,3.4vw,48px)] font-bold tracking-[-0.035em] lg:col-span-4">What I work with</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {STACK.map((s) => (
            <div key={s.title}>
              <dt className="text-xl font-bold tracking-[-0.02em]">{s.title}</dt>
              <dd className="m-0 mt-1.5 text-[17px] leading-relaxed text-muted">{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
