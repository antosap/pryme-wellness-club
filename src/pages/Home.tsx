import { Hero } from "../components/sections/Hero";
import { Philosophy } from "../components/sections/Philosophy";
import { Method } from "../components/sections/Method";
import { Experience } from "../components/sections/Experience";
import { About } from "../components/sections/About";
import { Membership } from "../components/sections/Membership";
import { Team } from "../components/sections/Team";
import { Club } from "../components/sections/Club";
import { Stories } from "../components/sections/Stories";
import { Contact } from "../components/sections/Contact";

export function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Method />
      <Experience />
      <About />
      <Membership />
      <Team />
      <Club />
      <Stories />
      <Contact />
    </main>
  );
}