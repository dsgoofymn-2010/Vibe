"use client";

import { useState } from "react";

export default function BrassToken() {
  const [back, setBack] = useState(false);
  return <button type="button" className="token-stage" aria-label="Show reverse of The Vibe brass token" aria-pressed={back} onClick={() => setBack(v => !v)}>
    <span className="brass-token" aria-hidden="true">
      {Array.from({length:7},(_,i)=><span className="token-edge" key={i} style={{transform:`translateZ(${i-3}px)`}} />)}
      <span className="token-face token-front"><small>The Vibe</small>
        <svg viewBox="0 0 44 48" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 44V24a19 19 0 0 1 38 0v20M9 44V24a13 13 0 0 1 26 0v20M15 44V24a7 7 0 0 1 14 0v20"/></svg>
        <small>Restobar</small></span>
      <span className="token-face token-back"><small>Chennai</small><b>22/23</b><small>T. Nagar</small></span>
    </span>
  </button>;
}
