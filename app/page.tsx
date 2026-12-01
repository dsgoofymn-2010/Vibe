import { CalendarDays, MapPin, Phone } from "lucide-react";
import Brand from "../components/Brand";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Photograph from "../components/Photo";
import Reveal from "../components/Reveal";
import { photos, sections, venue } from "../lib/venue";

function Address() {
  return (
    <address>22/23, Venkatanarayana Road,<br />
      T. Nagar, Chennai,<br />Tamil Nadu 600017, India.</address>
  );
}

function Experience() {
  return (
    <section className="section wrap experience" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
      <figure className="arch-figure" data-reveal>
        <div className="arch-photo"><Photograph photo={photos[1]} sizes="(max-width: 700px) 85vw, 42vw" /></div>
        <figcaption>Lounge study · Concept imagery</figcaption>
      </figure>
      <div className="experience-text">
        <h2 id="experience-title" data-reveal>Under the<br /><em>golden arches.</em></h2>
        <p data-reveal>Gold light traces the ceiling. Black and white stretch across the floor. Pull up a chair at the bar or slip into an upholstered booth as the room turns from amber to plum.</p>
        <p data-reveal>Start with a cocktail. Stay for dinner and the first notes of live music.</p>
        <a href="#menu" className="text-link" data-reveal>Explore the kitchen &amp; bar</a>
      </div>
    </section>
  );
}

const categories = [
  { title: "Kitchen", photo: photos[2], copy: "Italian, Continental and bar food.", size: "53vw" },
  { title: "Cocktails & Bar", photo: photos[3], copy: "Cocktails, spirits and beverages.", size: "37vw" }
];

function MenuPreview() {
  return (
    <section className="menu-section" id="menu" aria-labelledby="menu-title" tabIndex={-1}>
      <div className="section wrap">
        <div className="section-intro" data-reveal>
          <h2 id="menu-title">Food &amp; cocktails.</h2>
          <a className="button dark-outline" href={venue.menu}>View Menu</a>
        </div>
        <div className="menu-grid">
          {categories.map(category => (
            <a className="menu-feature" href={venue.menu} key={category.title}
              aria-label={category.title + " — view the published menu on Zomato"} data-reveal>
              <div className="menu-img">
                <Photograph photo={category.photo} sizes={"(max-width: 700px) 90vw, " + category.size} />
              </div>
              <div className="menu-caption"><h3>{category.title}</h3><p>{category.copy}</p></div>
            </a>
          ))}
        </div>
        <p className="image-note">Illustrative imagery. Explore the current food and drinks menus on Zomato.</p>
      </div>
    </section>
  );
}

function Nightlife() {
  return (
    <section className="night" id="events" aria-labelledby="events-title" tabIndex={-1}>
      <div className="night-image"><Photograph photo={photos[4]} /></div>
      <div className="night-shade" />
      <div className="night-copy wrap">
        <h2 id="events-title" data-reveal>When the<br /><em>music starts.</em></h2>
        <p data-reveal>Under the low lights, the conversation makes room for live sound. Call The Vibe for the evening’s line-up.</p>
        <a className="button ghost" href={venue.call} data-reveal><Phone size={16} />Enquire about events</a>
        <small>Upcoming dates await venue confirmation.</small>
      </div>
    </section>
  );
}

function Reservations() {
  return (
    <section id="reservations" className="reservation" aria-labelledby="reservation-title" tabIndex={-1}>
      <div className="wrap res-inner">
        <div data-reveal>
          <h2 id="reservation-title">Reserve a table.</h2>
          <p>Check availability on Zomato, or call The Vibe to plan your evening.</p>
        </div>
        <div className="res-actions" data-reveal>
          <a className="button gold" href={venue.book}><CalendarDays size={17} />Book on Zomato</a>
          <a className="call-link" href={venue.call}><Phone size={16} />{venue.phone}</a>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="section wrap visit" id="visit" aria-labelledby="visit-title" tabIndex={-1}>
      <div data-reveal>
        <h2 id="visit-title">Meet us in<br /><em>T. Nagar.</em></h2>
      </div>
      <div className="visit-info" data-reveal>
        <h3>The Vibe Restobar</h3>
        <Address />
        <a className="phone" href={venue.call}>{venue.phone}</a>
        <a href={venue.maps} className="text-link"><MapPin size={16} />Get directions on Google Maps</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-main">
          <Brand />
          <nav aria-label="Footer navigation">{sections.map(name =>
            <a href={"#" + name.toLowerCase()} key={name}>{name}</a>
          )}</nav>
          <div><Address /><a href={venue.call}>{venue.phone}</a></div>
        </div>
        <details className="photo-credits">
          <summary>Image credits</summary>
          <p>Illustrative photography under the <a href="https://www.pexels.com/license/">Pexels License</a>. Original AI-generated concept artwork is shown while photographs are loading or unavailable.</p>
          <ul>{photos.map(item => <li key={item.key}>{item.title} · <a href={item.source}>{item.credit}</a></li>)}</ul>
        </details>
        <div className="credits">
          <small>Independent website concept — Not the official website.</small>
          <a href={venue.studio}>Website Concept by Menefides</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero /><Experience /><MenuPreview /><Nightlife /><Gallery /><Reservations /><Visit />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
