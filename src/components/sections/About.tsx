import { gallery } from "../../data/gallery";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { EditorialImage } from "../media/EditorialImage";

export function About() {
  return (
    <Section className="about">
      <div className="about-top">
        <Reveal><Eyebrow>04 · WHY PRYME</Eyebrow></Reveal>
        <Reveal delay={80}><span className="about-index">BUILT AROUND YOU</span></Reveal>
      </div>
      <div className="about-grid">
        <Reveal className="about-image">
          <EditorialImage src={gallery.detail} alt="Dettaglio di allenamento" />
        </Reveal>
        <Reveal className="about-copy" delay={120}>
          <h2>Un club.<br /><em>Non una palestra.</em></h2>
          <div className="about-stat">
            <strong>01</strong>
            <p>Assessment prima del programma.</p>
          </div>
          <div className="about-stat">
            <strong>02</strong>
            <p>Progressione prima della quantità.</p>
          </div>
          <div className="about-stat">
            <strong>03</strong>
            <p>Recovery integrato, non aggiunto.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}