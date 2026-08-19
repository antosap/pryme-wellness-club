import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

export function Philosophy() {
  return (
    <Section id="philosophy" className="philosophy">
      <div className="philosophy-grid">
        <Reveal>
          <Eyebrow>01 · PHILOSOPHY</Eyebrow>
        </Reveal>
        <Reveal delay={100} className="philosophy-copy">
          <h2>
            Your body is not
            <br />
            <em>a project.</em>
          </h2>
          <p>
            È il luogo in cui vivi. Per questo PRYME non propone semplicemente
            allenamenti: crea un sistema personale fatto di movimento, forza,
            recupero e attenzione.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}