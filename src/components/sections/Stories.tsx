import { testimonials } from "../../data/testimonials";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

export function Stories() {
  return (
    <Section className="stories">
      <div className="stories-heading">
        <Reveal><Eyebrow>08 · MEMBER STORIES</Eyebrow></Reveal>
      </div>
      <div className="stories-grid">
        {testimonials.map(([number, quote, author], index) => (
          <Reveal key={number} delay={index * 70} className="story">
            <span>{number}</span>
            <blockquote>“{quote}”</blockquote>
            <cite>{author}</cite>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}