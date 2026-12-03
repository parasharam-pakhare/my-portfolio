import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";

const themes = [
  { id: "midnight", name: "Midnight Neon", description: "Navy + Cyan + Violet", background: "#040816", accent: "#1BCBFD", border: "#1c2f53" },
  { id: "arctic", name: "Arctic Blue", description: "White + Ice Blue", background: "#F7FAFF", accent: "#2463EB", border: "#dfe7f4" },
  { id: "emerald", name: "Emerald Matrix", description: "Forest + Emerald", background: "#0A1915", accent: "#38D6A0", border: "#244b40" },
  { id: "aurora", name: "Aurora", description: "Plum + Pink + Violet", background: "#1B101B", accent: "#F472B6", border: "#563047" },
  { id: "warm", name: "Warm Elegance", description: "Ivory + Terracotta", background: "#F5F0E8", accent: "#9B593D", border: "#e7dace" },
] as const;

type ThemeId = (typeof themes)[number]["id"];
const STORAGE_KEY = "parasharam-portfolio-theme";

function getInitialTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return themes.some((theme) => theme.id === saved) ? (saved as ThemeId) : "midnight";
  } catch { return "midnight"; }
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>(getInitialTheme);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch { /* Theme remains active for this visit. */ }
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const closeOnOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(".theme-switcher")) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnOutside);
    return () => { document.removeEventListener("keydown", closeOnEscape); document.removeEventListener("click", closeOnOutside); };
  }, [open]);

  return (
    <div className="theme-switcher">
      <button className="theme-trigger" type="button" aria-label="Choose colour theme" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen((value) => !value)}>
        <Palette size={18} /><span className="theme-trigger-label">Theme</span>
      </button>
      {open && <div className="theme-popover" role="dialog" aria-label="Choose a colour theme">
        <div className="theme-popover-heading"><strong>Choose a theme</strong><span>Personalise the colours</span></div>
        <div className="theme-options">
          {themes.map((option) => <button className={`theme-option${theme === option.id ? " is-selected" : ""}`} type="button" key={option.id} onClick={() => { setTheme(option.id); setOpen(false); }} aria-pressed={theme === option.id}>
            <span className="theme-swatches" aria-hidden="true"><span style={{ background: option.background, borderColor: option.border }} /><span style={{ background: option.accent }} /></span>
            <span className="theme-option-copy"><strong>{option.name}</strong><small>{option.description}</small></span>
            {theme === option.id && <Check className="theme-check" size={17} />}
          </button>)}
        </div>
      </div>}
    </div>
  );
}
