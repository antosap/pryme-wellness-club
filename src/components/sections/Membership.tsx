import { ArrowUpRight, Check } from "lucide-react";
import { memberships } from "../../data/memberships";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

export function Membership() {
  return (
    <Section id="membership" className="membership section-dark" dark>
      <div className="section-heading membership-heading light">
        <Reveal><Eyebrow>05 · MEMBERSHIP</Eyebrow></Reveal>
        <Reveal delay={80}>
          <h2>Choose your<br /><em>standard.</em></h2>
        </Reveal>
      </div>
      <div className="membership-grid">
        {memberships.map((item, index) => (
          <Reveal key={item.number} delay={index * 70} className="membership-card">
            <div className="membership-number">{item.number}</div>
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <ul>
                {item.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}
              </ul>
            </div>
            <a href="#contact" aria-label={`Scopri ${item.name}`}><ArrowUpRight size={21} /></a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}