import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import { brand } from "../../data/brand";
import { club } from "../../data/club";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";

export function Contact() {
  return (
    <Section id="contact" className="contact">
      <Reveal>
        <Eyebrow>09 · START HERE</Eyebrow>
      </Reveal>
      <div className="contact-grid">
        <Reveal className="contact-title" delay={80}>
          <h2>Ready to<br /><em>move differently?</em></h2>
        </Reveal>
        <Reveal className="contact-copy" delay={150}>
          <p>Il primo passo è una conversazione. Raccontaci dove sei e dove vuoi arrivare.</p>
          <Button href="https://skipres.com/prymewellnessclub">Prenota un appuntamento</Button>
          <div className="contact-links">
            <a href={`mailto:${club.email}`}><Mail size={17} />{club.email}</a>
            <a href={`tel:${club.phone.replace(/\s/g, "")}`}><Phone size={17} />{club.phone}</a>
            <a href={brand.instagram} target="_blank" rel="noreferrer"><Instagram size={17} />Instagram <ArrowUpRight size={14} /></a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
