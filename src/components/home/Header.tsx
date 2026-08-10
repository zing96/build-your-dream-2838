import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";

const LIGHT_LOGO = "/lumena-mark-monochrome.svg";
const DARK_LOGO = "/lumena-mark-reverse.svg";
const THEME_STORAGE_KEY = "lumena-theme";

type Theme = "light" | "dark";

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Device preference remains a useful fallback when storage is unavailable.
  }

  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function ThemeToggle({
  theme,
  onToggle,
  className = "",
  showLabel = false,
}: {
  theme: Theme;
  onToggle: () => void;
  className?: string;
  showLabel?: boolean;
}) {
  const isDark = theme === "dark";
  const actionLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border px-2.5 text-foreground transition-colors hover:border-ring/60 hover:bg-secondary ${className}`}
      aria-label={actionLabel}
      aria-pressed={isDark}
      title={actionLabel}
      onClick={onToggle}
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      <span className={showLabel ? "text-xs font-medium" : "hidden text-xs font-medium xl:inline"}>
        {isDark ? "Light mode" : "Dark mode"}
      </span>
      <span className="sr-only">Currently using {isDark ? "dark" : "light"} mode.</span>
    </button>
  );
}

function BrandMark() {
  return (
    <span className="relative inline-flex h-9 w-9 shrink-0" aria-hidden="true">
      <img
        src={LIGHT_LOGO}
        alt=""
        className="logo-breathe absolute inset-0 h-full w-full object-contain dark:hidden"
        width={36}
        height={36}
      />
      <img
        src={DARK_LOGO}
        alt=""
        className="logo-breathe absolute inset-0 hidden h-full w-full object-contain dark:block"
        width={36}
        height={36}
      />
    </span>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setTheme(getInitialTheme());
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // The theme still applies for this visit when browser storage is unavailable.
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-border/80 bg-background/95 shadow-sm backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="section-max section-pad flex h-[4.5rem] items-center justify-between">
        <a href="#top" className="focus-ring group flex items-center gap-3 rounded-md">
          <BrandMark />
          <span className="text-[13px] font-medium uppercase tracking-[0.32em] text-foreground sm:text-sm">Lumena</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-1 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle theme={theme} onToggle={toggleTheme} className="hidden md:inline-flex" />
          <a
            href="#contact"
            className="focus-ring hidden rounded-md bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md sm:inline-flex"
          >
            Book a Strategy Session
          </a>
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-ring/60 hover:bg-secondary lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <nav id="mobile-navigation" className="section-pad flex flex-col gap-1 py-4" aria-label="Mobile">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring rounded-md px-2 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="focus-ring mt-2 rounded-md bg-primary px-4 py-3.5 text-center text-sm font-medium text-primary-foreground shadow-sm"
              >
                Book a Strategy Session
              </a>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-4 md:hidden">
                <span className="text-sm text-muted-foreground">Appearance</span>
                <ThemeToggle theme={theme} onToggle={toggleTheme} showLabel />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
