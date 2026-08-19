import { ArrowUpRight } from "lucide-react";
import { brand } from "../../data/brand";
import { club } from "../../data/club";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">{brand.name}</div>
          <p>{brand.descriptor}</p>
        </div>
        <div>
          <span className="footer-label">VISIT</span>
          <a href={club.maps} target="_blank" rel="noreferrer">{club.address}</a>
          <span>{club.city}</span>
        </div>
        <div>
          <span className="footer-label">CONTACT</span>
          <a href={`mailto:${club.email}`}>{club.email}</a>
          <a href={`tel:${club.phone.replace(/\s/g, "")}`}>{club.phone}</a>
        </div>
        <a className="footer-top" href="#top" aria-label="Torna in alto">
          <ArrowUpRight size={20} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} PRYME Wellness Club</span>
        <span>PERSONAL TRAINING · PERFORMANCE · RECOVERY</span>
      </div>
    </footer>
  );
}