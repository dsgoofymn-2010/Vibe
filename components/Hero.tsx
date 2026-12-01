"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Photograph from "./Photo";
import BrassToken from "./BrassToken";
import { photos } from "../lib/venue";

const frames = [photos[0], photos[3], photos[1]];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const frame = frames[index];

  function advance(step: number) {
    setIndex(previous => (previous + step + frames.length) % frames.length);
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="scene-card">
        <div className="scene-window">{frames.map((item, i) => <div className="hero-photo" key={item.key} data-visible={i === index} aria-hidden={i !== index}>
          <Photograph photo={item} priority={i === 0} sizes="100vw" />
        </div>)}</div>
      </div>
      <div className="hero-content wrap">
        <BrassToken />
        <a className="location-line" href="#visit"><MapPin size={15} /> T. Nagar, Chennai</a>
        <h1 id="hero-title">An evening<br /><em>at The Vibe.</em></h1>
        <p className="hero-copy">Settle into a booth under the golden arches for cocktails, dinner and the first notes of live music.</p>
        <div className="actions">
          <a className="button gold" href="#reservations">Reserve a Table <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#menu">Explore the menu</a>
        </div>
      </div>
      <div className="hero-foot wrap">
        <div className="frames">
          <div className="frame-caption" aria-live="polite" aria-atomic="true">
            <span>Room study · 0{index + 1} / 03</span>
            <strong>{frame.title}</strong>
          </div>
          <button type="button" className="icon" aria-label="Previous hero photograph" onClick={() => advance(-1)}><ChevronLeft /></button>
          <button type="button" className="icon" aria-label="Next hero photograph" onClick={() => advance(1)}><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}
