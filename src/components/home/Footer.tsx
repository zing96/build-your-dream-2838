const LIGHT_LOGO = "/lumena-mark-monochrome.svg";
const DARK_LOGO = "/lumena-mark-reverse.svg";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;



function BrandMark() {
  return (
    <span className="relative inline-flex h-9 w-9 shrink-0" aria-hidden="true">
      <img src={LIGHT_LOGO} alt="" className="logo-breathe absolute inset-0 h-full w-full object-contain dark:hidden" width={36} height={36} />
      <img src={DARK_LOGO} alt="" className="logo-breathe absolute inset-0 hidden h-full w-full object-contain dark:block" width={36} height={36} />
    </span>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 sm:py-16">
      <div className="section-max section-pad">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <a href="#top" className="focus-ring inline-flex items-center gap-3 rounded-md">
              <BrandMark />
              <span className="text-[13px] font-medium uppercase tracking-[0.32em] sm:text-sm">Lumena</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              I help companies turn AI from experimentation into measurable operating results. AI doesn&apos;t need another strategy. It needs an owner.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-2">
              {LINKS.map((link) => (
                <li key={link.href}><a href={link.href} className="focus-ring rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground">{link.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>LinkedIn <span className="text-xs text-muted-foreground/60">coming soon</span></li>
              <li><a href="#contact" onClick={(event) => { event.preventDefault(); window.location.href = "mailto:" + String.fromCharCode(103,97,118,105,110,46,122,105,110,103,115,104,101,105,109,64,103,109,97,105,108,46,99,111,109); }} className="focus-ring rounded-sm transition-colors hover:text-foreground">Email</a></li>
              <li>Phone <span className="text-xs text-muted-foreground/60">coming soon</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.14em]">© {new Date().getFullYear()} Lumena</p>
          <p>Privacy <span className="text-xs text-muted-foreground/60">coming soon</span></p>
        </div>
      </div>
    </footer>
  );
}
