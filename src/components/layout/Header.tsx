import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../data/travelData";
import CtaButton from "../common/CtaButton";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Viatour home">
          Viatour.
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <CtaButton className="desktop-book" href="#contact" label="Book Now" popOnStart delay={0.2} />

        <button
          className={`menu-button ${menuOpen ? "open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <div className={`hamburger-icon ${menuOpen ? "open" : ""}`}>
            <span className="line line-1" />
            <span className="line line-2" />
            <span className="line line-3" />
          </div>
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: "circle(25px at calc(100% - 41px) 43px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 41px) 43px)" }}
            exit={{ opacity: 0, clipPath: "circle(25px at calc(100% - 41px) 43px)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <CtaButton href="#contact" label="Book Now" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}