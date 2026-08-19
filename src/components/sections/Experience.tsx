import { ArrowUpRight } from "lucide-react";
import { gallery } from "../../data/gallery";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { EditorialImage } from "../media/EditorialImage";

export function Experience() {
  return (
    <Section id="experience" className="experience">
      <div className="experience-grid">
        <Reveal className="experience-copy">
          <Eyebrow>03 · THE EXPERIENCE</Eyebrow>
          <h2>Premium is<br /><em>how it feels.</em></h2>
          <p>
            Dalla luce alla musica, dagli strumenti alla privacy: ogni dettaglio
            è progettato per togliere attrito e lasciare spazio alla performance.
          </p>
          <a className="text-link" href="#club">Explore the club <ArrowUpRight size={16} /></a>
        </Reveal>
        <Reveal className="experience-image" delay={120}>
          <EditorialImage src={gallery.club} alt="Interior di un wellness club" label="THE CLUB / 02" />
        </Reveal>
      </div>
    </Section>
  );
}