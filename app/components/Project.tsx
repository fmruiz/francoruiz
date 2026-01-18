import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Test",
    url: "https://test.com",
    description: "Test",
  },
]

export function Projects() {
  return (
    <section className="mb-20">
      <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-muted">Projects</h2>
      <div className="space-y-6">
        {projects.map((project, i) => (
          <a key={i} href={project.url} target="_blank" rel="noopener noreferrer" className="group block">
            <h3 className="inline-flex items-center gap-1 font-medium text-primary hover:text-accent transition-colors duration-200">
              {project.title}
              <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            </h3>
            <p className="mt-1 text-foreground leading-relaxed">{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
