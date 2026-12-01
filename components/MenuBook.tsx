"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { photos, venue } from "../lib/venue";
import Photograph from "./Photo";

const leaves = [
  { label: "Kitchen", title: "Dinner at the table.", description: "Italian and Continental cooking, with bar food for those who’d rather share a few plates over drinks.", image: photos[2] },
  { label: "Bar", title: "A seat at the bar.", description: "Browse the cocktails, spirits and other drinks before you settle into a booth for the evening.", image: photos[3] }
];

export default function MenuBook() {
  const [index, setIndex] = useState(0);
  const leaf = leaves[index];
  return <section className="menu-section" id="menu" aria-labelledby="menu-title" tabIndex={-1}>
    <div className="section wrap">
      <div className="section-intro"><h2 id="menu-title">Kitchen <em>&amp; bar.</em></h2>
        <fieldset className="menu-switch"><legend className="sr-only">Menu preview</legend>{leaves.map((item,i) => <button key={item.label} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}>{item.label}</button>)}</fieldset>
      </div>
      <div className="menu-book"><div className="book-photo" key={leaf.image.key}><Photograph photo={leaf.image} sizes="(max-width:700px) 90vw, 55vw" /></div>
        <div className="book-leaf"><div aria-live="polite" aria-atomic="true"><h3>{leaf.title}</h3><p>{leaf.description}</p></div>
        <a href={venue.menu} className="text-link">Full menu on Zomato <ArrowUpRight size={17}/></a></div>
      </div>
    </div>
  </section>;
}
