// Neutral grey leaves the middle unchanged. Red and green ramps bend the
// backdrop inward at each edge, independently of the lettering above it.
const map = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="x"><stop stop-color="#ff8000"/><stop offset=".055" stop-color="#808000"/><stop offset=".945" stop-color="#808000"/><stop offset="1" stop-color="#008000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#80ff00"/><stop offset=".065" stop-color="#808000" stop-opacity="0"/><stop offset=".935" stop-color="#808000" stop-opacity="0"/><stop offset="1" stop-color="#800000"/></linearGradient></defs><rect width="100" height="100" fill="url(#x)"/><rect width="100" height="100" fill="url(#y)"/></svg>`;

export default function GlassOptics() {
  return <svg width="0" height="0" aria-hidden="true" focusable="false" style={{position:'absolute',pointerEvents:'none'}}>
    <defs><filter id="liquid-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feImage href={'data:image/svg+xml,'+encodeURIComponent(map)} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="rim" />
      <feDisplacementMap in="SourceGraphic" in2="rim" scale="22" xChannelSelector="R" yChannelSelector="G" />
    </filter></defs>
  </svg>;
}
