"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { photos } from "../lib/venue";
import Photograph from "./Photo";

const gallery = [photos[0], photos[3], photos[4], photos[2], photos[1]];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);
  const [opened, setOpened] = useState(false);
  const photo = gallery[current];

  function show(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setCurrent(index);
    setOpened(true);
    dialog.current?.showModal();
  }

  function advance(step: number) {
    setCurrent(index => (index + step + gallery.length) % gallery.length);
  }

  return (
    <section className="section wrap" id="gallery" aria-labelledby="gallery-title" tabIndex={-1}>
      <div className="section-intro" data-reveal>
        <h2 id="gallery-title">The gallery.</h2>
        <p>Concept imagery exploring the room, the table and the music.</p>
      </div>
      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <button type="button" key={item.key} className="gallery-tile" aria-label={"Enlarge " + item.title}
            onClick={event => show(index, event.currentTarget)} data-reveal>
            <Photograph photo={item} sizes="(max-width: 650px) 92vw, 35vw" />
            <span>{item.title}</span><Expand size={17} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label="Concept image gallery"
        onClose={() => { setOpened(false); opener.current?.focus({ preventScroll: true }); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            advance(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="viewer-inner">
          <div className="viewer-top">
            <span>Gallery <span className="viewer-context">/ Concept imagery</span></span>
            <button type="button" className="icon" aria-label="Close image viewer" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div className="viewer-photo">{opened && <Photograph key={photo.key} photo={photo} priority />}</div>
          <div className="viewer-bar">
            <button type="button" className="icon" aria-label="Previous gallery photograph" onClick={() => advance(-1)}><ChevronLeft /></button>
            <p aria-live="polite" aria-atomic="true">{photo.title} · {current + 1} of {gallery.length}</p>
            <button type="button" className="icon" aria-label="Next gallery photograph" onClick={() => advance(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
