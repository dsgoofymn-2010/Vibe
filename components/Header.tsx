"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Brand from "./Brand";
import { sections } from "../lib/venue";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [overHero, setOverHero] = useState(true);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const destinations = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    let scheduled = 0;
    function update() {
      const line = (header.current?.offsetHeight ?? 80) + 24;
      const section = destinations.filter(element => element.getBoundingClientRect().top <= line).at(-1);
      setActive(section?.id ?? "home");
      setOverHero(window.scrollY < 20);
      scheduled = 0;
    }
    function schedule() {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    }
    const desktop = window.matchMedia("(min-width: 901px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(scheduled);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", resize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead" data-solid={!overHero || open}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <div className="nav-inner wrap">
        <Brand onNavigate={() => setOpen(false)} />
        <a className="nav-book mobile-book" href="#reservations" onClick={() => setOpen(false)}>Reserve a Table</a>
        <button type="button" className="menu-toggle icon" ref={toggle}
          aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="main-nav"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main navigation" id="main-nav" className={open ? "links open" : "links"}>
          {sections.filter(name => name !== "Home").map(name => {
            const id = name.toLowerCase();
            return <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => {
                if (open) document.getElementById(id)?.focus({ preventScroll: true });
                setOpen(false);
              }}>{name}</a>;
          })}
        </nav>
        <a className="nav-book desktop-book" href="#reservations" onClick={() => setOpen(false)}>
          Reserve a Table <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
