import { About } from "./components/About"
import { CartDock } from "./components/CartDock"
import { Contact } from "./components/Contact"
import { Cursor } from "./components/Cursor"
import { Experience } from "./components/Experience"
import { Hero } from "./components/Hero"
import { HuntField } from "./components/HuntField"
import { Nav } from "./components/Nav"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { HuntProvider } from "./hunt"

export default function App() {
  return (
    <HuntProvider>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main className="page">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <HuntField />
      </main>
      <footer className="site-foot">
        <p>
          made with lace, react &amp; too many pinterest boards <span aria-hidden="true">♡</span> renee chen{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
      <CartDock />
    </HuntProvider>
  )
}
