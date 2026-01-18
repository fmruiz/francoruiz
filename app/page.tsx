import { Header } from "./components/Header"
import { About } from "./components/About"
import { Experience } from "./components/Experience"
import { Contact } from "./components/Contact"
import { Work } from "./components/Work"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-24 md:py-32">
        <Header />
        <About />
        <Experience />
        <Work />
        <Contact />
      </div>
    </main>
  )
}
