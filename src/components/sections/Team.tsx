import { team } from "../../data/team";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

export function Team() {
  return (
    <Section className="team">
      <div className="team-heading">
        <Reveal><Eyebrow>06 · THE PEOPLE</Eyebrow></Reveal>
        <Reveal delay={80}><h2>Good coaching<br /><em>changes everything.</em></h2></Reveal>
      </div>
      <div className="team-grid">
        {team.map((person, index) => (
          <Reveal key={person.number} delay={index * 100} className="team-card">
            <div className="team-photo"><img src={person.image} alt={person.name} loading="lazy" /></div>
            <div className="team-info">
              <span>{person.number}</span>
              <div><h3>{person.name}</h3><p>{person.role}</p><small>{person.specialty}</small></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}