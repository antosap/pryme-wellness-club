import { ArrowUpRight, MapPin } from "lucide-react";
import { club, openingHours } from "../../data/club";
import { gallery } from "../../data/gallery";
import { Section } from "../layout/Section";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";
import { EditorialImage } from "../media/EditorialImage";

export function Club() {
  return (
    <Section id="club" className="club section-dark" dark>
      <div className="club-grid">
        <Reveal className="club-copy">
          <Eyebrow>07 · THE CLUB</Eyebrow>
          <h2>Come for<br /><em>the training.</em><br />Stay for the feeling.</h2>
          <a className="location" href={club.maps} target="_blank" rel="noreferrer">
            <MapPin size={17} />
            <span>{club.address}<br />{club.city}</span>
            <ArrowUpRight size={17} />
          </a>
        </Reveal>
        <Reveal className="club-image" delay={100}>
          <EditorialImage src={gallery.club} alt={club.name} label="NAPOLI / ITALIA" />
        </Reveal>
      </div>
      <div className="hours-grid">
        <Eyebrow>OPENING HOURS</Eyebrow>
        <div>
          {openingHours.map(([day, hours]) => (
            <div className="hour-row" key={day}><span>{day}</span><span>{hours}</span></div>
          ))}
        </div>
      </div>
    </Section>
  );
}