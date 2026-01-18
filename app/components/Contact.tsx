import { ArrowUpRight } from "lucide-react"

const links = [
  { platform: "Github", handle: "@fmruiz", url: "https://github.com" },
  { platform: "LinkedIn", handle: "@francomruiz", url: "https://www.linkedin.com/in/francomruiz/" },
  { platform: "Email", handle: "x.francoruiz@gmail.com", url: "mailto:x.francoruiz@gmail.com" },
]

export function Contact() {
  return (
    <section>
      <h2 className="mb-8 text-sm font-medium uppercase tracking-widest text-muted">Contact</h2>
      <div className="flex flex-col gap-4">
        {links.map((link, i) => (
          <div key={i} className="grid grid-cols-[120px_1fr] items-baseline gap-8">
            <span className="text-sm text-muted">{link.platform}</span>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-foreground hover:text-accent transition-colors duration-200"
            >
              {link.handle}
              <ArrowUpRight className="size-3.5 translate-x-0 translate-y-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
