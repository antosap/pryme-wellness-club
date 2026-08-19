import { ArrowUpRight } from "lucide-react";
import { services } from "../../data/services";
import { gallery } from "../../data/gallery";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { EditorialImage } from "../media/EditorialImage";

export function Method() {
  return (
    <Section id="method" className="method section-dark" dark>
      <div className="section-heading light">
        <Reveal><Eyebrow>02 · THE METHOD</Eyebrow></Reveal>
        <Reveal delay={80}>
          <h2>Less noise.<br /><em>More intention.</em></h2>
        </Reveal>
      </div>

      <div className="method-layout">
        <Reveal className="method-image">
          <EditorialImage src={gallery.training} alt="Allenamento in palestra" label="MOVEMENT / 01" />
        </Reveal>
        <div className="service-list">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 60} className="service-row">
              <span>{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <ArrowUpRight size={19} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}