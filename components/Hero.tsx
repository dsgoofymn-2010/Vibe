"use client";

import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import Photograph from "./Photo";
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
      <div className="hero-photo" key={frame.key}>
        <Photograph photo={frame} priority />
      </div>
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <h1 id="hero-title">Where Chennai<br /><em>finds its rhythm.</em></h1>
        <p className="hero-copy">Cocktails at the bar, dinner under golden arches, and live music in the heart of <a href="#visit">T.&nbsp;Nagar</a>.</p>
        <div className="actions">
          <a className="button gold" href="#experience">Explore The Vibe</a>
          <a className="button ghost" href="#reservations">Reserve a Table</a>
        </div>
      </div>
      <div className="hero-foot wrap">
        <a href="#experience" className="scroll"><ChevronDown size={19} />Scroll to explore</a>
        <div className="frames">
          <div className="frame-caption" aria-live="polite" aria-atomic="true">
            <span>Concept imagery</span>
            <strong>{frame.title}</strong>
          </div>
          <button type="button" className="icon" aria-label="Previous hero photograph" onClick={() => advance(-1)}><ChevronLeft /></button>
          <button type="button" className="icon" aria-label="Next hero photograph" onClick={() => advance(1)}><ChevronRight /></button>
        </div>
      </div>
    </section>
  );
}
