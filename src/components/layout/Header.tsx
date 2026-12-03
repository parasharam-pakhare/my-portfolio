import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigation } from "../../data/navigation";
import { personalInfo } from "../../data/personalInfo";
import { useActiveSection } from "../../hooks/useActiveSection";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-container">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to homepage">
          <span className="brand-mark">P</span>
          <span>{personalInfo.name.split(" ")[0]}<small>portfolio</small></span>
        </a>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => {
            const sectionId = item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === sectionId ? "active" : ""}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}
          <ThemeSwitcher />
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}