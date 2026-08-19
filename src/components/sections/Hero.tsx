import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { brand } from "../../data/brand";
import { gallery } from "../../data/gallery";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-image" style={{ backgroundImage: `url("${gallery.hero}")` }} />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-meta">
          <span>NAPOLI · ITALIA</span>
          <span>EST. 2024</span>
        </div>
        <div className="hero-title-wrap">
          <p className="hero-kicker">PRIVATE WELLNESS CLUB</p>
          <h1>
            Train.
            <br />
            <em>Recover.</em>
            <br />
            Evolve.
          </h1>
        </div>
        <div className="hero-bottom">
          <p>{brand.intro}</p>
          <Button href="#method" variant="light">Discover the method</Button>
        </div>
      </div>
      <a className="hero-scroll" href="#philosophy">
        <ArrowDownRight size={20} />
        <span>SCROLL TO EXPLORE</span>
      </a>
      <div className="hero-mark"><ArrowUpRight size={19} /></div>
    </section>
  );
}