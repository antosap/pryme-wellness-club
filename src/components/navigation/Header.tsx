import { Menu, X } from "lucide-react";
import { useState } from "react";
import { brand } from "../../data/brand";
import { navigation } from "../../data/navigation";
import { Button } from "../ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header" id="top">
      <div className="container header-inner">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>
          <strong>{brand.name}</strong>
          <span>{brand.descriptor}</span>
        </a>

        <nav className={`desktop-nav ${open ? "mobile-open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <Button href="#contact">Book a visit</Button>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Apri menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}