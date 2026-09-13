import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Header() {
  return (
    <header className="mb-20">
      <div className="flex items-center gap-5">
        <div className="relative w-36 h-36 shrink-0 group">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-muted">
            <Image
              src="/profile.png"
              alt="Avatar"
              fill
              className="object-cover transition-all duration-700 ease-in-out group-hover:grayscale-100"
            />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-primary">
            Franco Ruiz
          </h1>
          <p className="mt-0.5 text-muted-foreground max-w-sm">
            Lead Forward Deployed Engineer | Enterprise AI, Technical Delivery &
            Customer Outcomes
          </p>
          <a
            href="https://www.linkedin.com/in/francomruiz/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-0.5 text-sm text-muted hover:text-accent transition-colors duration-200 inline-flex items-center gap-1 group"
          >
            @francomruiz
            <ArrowUpRight className="size-3 translate-x-0 translate-y-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </a>
        </div>
      </div>
    </header>
  );
}
