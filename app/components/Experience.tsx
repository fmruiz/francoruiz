import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    period: "2026 — Present",
    title: "Lead Forward Deployed Engineer",
    company: "Salesforce",
    url: "https://www.salesforce.com/",
    description:
      "Salesforce is the leading AI-powered CRM platform. It unifies data, applications, and intelligent agents so sales, service, marketing, commerce, and IT can operate as one, delivering more personalized customer experiences and more efficient customer management.",
    stack: [
      "Salesforce CRM",
      "Agentforce",
      "Einstein AI",
      "Apex",
      "Enterprise Automation",
      "Agent Orchestration",
      "Customer 360",
      "AI Governance",
      "Technical Leadership",
      "AI Agents",
    ],
  },
  {
    period: "2025 — 2026",
    title: "Software Engineer",
    company: "Amperity",
    url: "https://amperity.com/",
    description:
      "A leading AI-powered Customer Data Platform that helps global brands unify fragmented customer data into actionable insights and personalized experiences.",
    stack: [
      "Clojure",
      "ClojureScript",
      "Reagent",
      "Helix",
      "PostgreSQL",
      "Apache Spark",
      "Kafka",
    ],
  },
  {
    period: "2025 — 2025",
    title: "Founding Software Engineer",
    company: "FieldData",
    url: "https://www.fielddata.ag/",
    description:
      "Crafting LLM-Native Interfaces to elevate field workforce performance. AI-powered agricultural platform that streamlines field data capture and management by allowing workers to enter information via WhatsApp.",
    stack: [
      "Typescript",
      "Next.js",
      "React",
      "React Query",
      "Shadcn/UI",
      "MUI",
      "Tailwind",
      "NestJS",
    ],
  },
  {
    period: "2024 — 2025",
    title: "Senior Frontend Engineer",
    company: "Globant",
    url: "https://www.globant.com/",
    description:
      "Worked on airline frontend systems, building features that guided passengers through online check-in while handling complex route and connection regulations.",
    stack: [
      "Typescript",
      "React",
      "Redux",
      "Docker",
      "Jest",
      "RTL",
      "ArgoCD",
      "Datadog",
    ],
  },
  {
    period: "2023 — 2024",
    title: "Tech Lead",
    company: "Paisanos",
    url: "https://www.paisanos.io/",
    description:
      "Worked on a fintech web and mobile platform competing with regional digital wallets, supporting rapid expansion across Latin America through multi-market integrations.",
    stack: [
      "Javascript",
      "Typescript",
      "React",
      "React Native",
      "Expo",
      "Firebase",
      "Zustand",
      "Storybook",
      "AWS",
      "OpenShift",
      "Kubernetes",
      "Event-Driven Microservices Architecture",
    ],
  },
  {
    period: "2023 — 2023",
    title: "Senior Frontend Engineer",
    company: "Platzi",
    url: "https://platzi.com/",
    description:
      "Contributed to engagement systems, improving retention and premium conversion through KPI-driven UX decisions.",
    stack: [
      "Javascript",
      "Typescript",
      "React",
      "MicroFrontends",
      "Backstage",
      "Github Actions CI/CD",
      "Stylus",
      "Python",
      "Django",
    ],
  },
  {
    period: "2022 — 2023",
    title: "Software Engineer",
    company: "Mercadolibre",
    url: "https://www.mercadolibre.com.ar/",
    description:
      "Worked on anti–money laundering back-office systems, building tools used by analysts to detect user behavior patterns and support compliance decisions.",
    stack: [
      "Javascript",
      "React",
      "NodeJS",
      "Express",
      "RTL",
      "Jest",
      "Cucumber",
      "Server Side Rendering",
    ],
  },
  {
    period: "2023 — 2024",
    title: "Teaching Assistant",
    company: "Coderhouse",
    url: "https://www.coderhouse.com/",
    description:
      "Served as a Teaching Assistant, mentoring 20+ students in web development, resolving technical questions, and supporting classes through workshops and challenge reviews.",
    stack: ["Javascript", "Typescript", "React", "NodeJS"],
  },
  {
    period: "2021 — 2022",
    title: "Tech Lead",
    company: "WIP-IT",
    url: "https://www.linkedin.com/company/itwip/",
    description:
      "Led and coordinated the frontend team, defining technical standards, aligning goals, driving R&D initiatives, and ensuring high development quality through reviews and continuous feedback.",
    stack: [
      "Javascript",
      "Typescript",
      "React",
      "React Query",
      "ChakraUI",
      "Sass",
      "Redux",
      "Storybook",
      "GraphQL",
      "Apollo",
      "Cypress",
      "Jest",
    ],
  },
  {
    period: "2020 — 2021",
    title: "Software Engineer",
    company: "WIP-IT",
    url: "https://www.linkedin.com/company/itwip/",
    description:
      "Worked with clients across multiple industries to improve web and mobile applications, applying best practices and high engineering standards.",
    stack: [
      "Javascript",
      "Typescript",
      "React",
      "React Query",
      "ChakraUI",
      "Sass",
      "Redux",
      "Storybook",
      "GraphQL",
      "Apollo",
      "Cypress",
      "Jest",
    ],
  },
];

export function Experience() {
  return (
    <section className="mb-20">
      <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-muted">
        Experience
      </h2>
      <div className="space-y-10">
        {experiences.map((exp, i) => (
          <article
            key={i}
            className="group grid grid-cols-[120px_1fr] gap-6 md:gap-8"
          >
            <span className="text-sm text-muted tabular-nums">
              {exp.period}
            </span>
            <div>
              <h3 className="font-medium text-primary">
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-primary hover:text-accent transition-colors duration-200"
                >
                  {exp.title} — {exp.company}
                  <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </a>
              </h3>
              <p className="mt-2 text-foreground leading-relaxed">
                {exp.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {exp.stack.map((tech, j) => (
                  <span
                    key={j}
                    className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
