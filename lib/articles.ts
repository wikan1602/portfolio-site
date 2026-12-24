export type Article = {
  slug: string;
  title: string;
  // ISO date, formatted where it is shown.
  date: string;
  readingTime: string;
  tags: string[];
  excerpt: string;
  // Each block is a section of the post.
  body: { heading?: string; paragraphs: string[]; bullets?: string[] }[];
};

// Newest first.
export const articles: Article[] = [
  {
    slug: "when-to-use-n8n-vs-python-script",
    title: "When to Use n8n vs. Writing Your Own Python Scripts",
    date: "2026-05-31",
    readingTime: "5 min read",
    tags: ["n8n", "Python", "Architecture"],
    excerpt:
      "Choosing between visual workflow automation and custom scripting isn't about which tool is 'better'. It's about matching the tool to the shape of the problem.",
    body: [
      {
        paragraphs: [
          "Almost every automation project starts with the same question: do I wire this up in a visual tool like n8n, or do I just write a script? Both can move data from A to B. The difference shows up months later: in how much time you spend maintaining it, and how gracefully it handles the edge cases nobody thought about on day one.",
          "Here's the mental model I use when deciding.",
        ],
      },
      {
        heading: "Reach for n8n when the workflow is integration-heavy",
        paragraphs: [
          "n8n shines when the hard part of the job is talking to many services (a CRM, an email inbox, a spreadsheet, a webhook, a database) and the logic between them is relatively simple. The pre-built nodes handle authentication, pagination, and retries that you'd otherwise re-implement by hand.",
          "It's also the right call when non-developers need to see or tweak the flow. A visual canvas is documentation that can't drift out of date.",
        ],
        bullets: [
          "You're connecting 3+ third-party APIs with off-the-shelf nodes.",
          "The business logic is 'when X happens, do Y', not heavy computation.",
          "Someone other than you needs to understand or edit the workflow.",
          "You want built-in scheduling, retries, and execution history for free.",
        ],
      },
      {
        heading: "Write a Python script when the logic is the hard part",
        paragraphs: [
          "The moment the interesting work is in the transformation (parsing messy documents, running a model, doing non-trivial math, or branching through complex state), a script wins. You get real version control, real testing, and a debugger. Dragging boxes around a canvas stops being an advantage and starts being a cage.",
          "Custom code also wins on portability and cost at scale: there's no execution-count pricing, and you can run it anywhere from a cron job to a container to a serverless function.",
        ],
        bullets: [
          "The core work is data processing, ML inference, or custom algorithms.",
          "You need unit tests and code review to trust the result.",
          "Performance or cost per run actually matters at your volume.",
          "The logic is complex enough that a visual graph would become spaghetti.",
        ],
      },
      {
        heading: "The pattern that usually wins: use both",
        paragraphs: [
          "In practice, the strongest architectures don't pick a side. They let n8n do what it's best at (orchestration, scheduling, and glue between services) and hand off the genuinely hard computation to a Python service via a webhook or an HTTP node.",
          "n8n listens for the trigger, gathers the inputs, calls your script, and routes the result onward. Your Python code stays small, testable, and focused on the one thing that's actually difficult. You get the maintainability of code where it matters and the speed of a visual tool where it doesn't.",
        ],
      },
      {
        heading: "The bottom line",
        paragraphs: [
          "Don't ask 'which tool is better?' Ask 'where does the difficulty live?' If it's in the connections, reach for n8n. If it's in the logic, reach for Python. And when a workflow has both (which is most real projects), let each tool carry the part it was built for.",
        ],
      },
    ],
  },
];
