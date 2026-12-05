import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  Boxes,
  ChevronDown,
  Linkedin,
  Smartphone,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

const CATEGORY_ICONS = {
  systems: <Boxes className="w-5 h-5 text-primary" />,
  mobile: <Smartphone className="w-5 h-5 text-primary" />,
} as const;

/** Scroll to a section on the home page, navigating there first if needed. */
export function useGoToHomeSection() {
  const [location, navigate] = useLocation();
  return (id: string) => {
    if (location === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  };
}

function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Close when clicking outside (for touch devices, where there is no hover).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-2.5 transition-colors ${
          open ? "text-white" : "text-muted-foreground hover:text-white"
        }`}
      >
        Products
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        role="menu"
        className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[22rem] max-w-[calc(100vw-2rem)] transition-all duration-200 ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="rounded-xl border border-border bg-card/95 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-2">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="group flex items-start gap-3 rounded-lg p-3 hover:bg-primary/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                {CATEGORY_ICONS[cat.slug]}
              </div>
              <div className="flex-1">
                <p className="font-display font-semibold text-white flex items-center gap-2">
                  {cat.navLabel}
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {cat.navDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteNav({ onDemoOpen }: { onDemoOpen: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const goTo = useGoToHomeSection();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border/50 py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            <Boxes className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-white">
              P2P Technologies
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Business Systems Engineering
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <ProductsMenu />
          {/* View Demo button hidden for now
          <a
            href="http://54.145.72.107"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex text-sm font-medium px-4 py-2.5 rounded-full border border-border/60 text-muted-foreground hover:text-white hover:border-border transition-colors"
          >
            View Demo
          </a>
          */}
          <button
            onClick={() => goTo("contact")}
            className="hidden lg:inline-flex text-sm font-medium px-4 py-2.5 rounded-full border border-border/60 text-muted-foreground hover:text-white hover:border-border transition-colors"
          >
            Tell Us What You Need
          </button>
          <button
            onClick={onDemoOpen}
            className="text-sm font-medium px-4 sm:px-5 py-2.5 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            Request a Demo
          </button>
        </div>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 px-6 bg-background">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-primary/20 flex items-center justify-center border border-primary/30">
            <Boxes className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-semibold tracking-tight text-white">
            P2P Technologies Inc
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className="hover:text-white transition-colors"
            >
              {cat.navLabel}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/company/perfectus-technologies-inc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="P2P Technologies on LinkedIn"
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} P2P Technologies Inc. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
