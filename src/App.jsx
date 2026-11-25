import { useCallback, useEffect, useState } from "react";
import "./App.css";
import Background from "./components/Background";
import SiteNav from "./components/SiteNav";
import SiteMenu from "./components/SiteMenu";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Skills from "./components/Skills";
import { Education, Experience } from "./components/Timeline";
import Contact from "./components/Contact";
import SiteFooter from "./components/SiteFooter";
import ContactTicket from "./components/ContactTicket";

// One long editorial page: Hero, then 01–06. The tear-off ticket is the only "play" moment.
export default function App() {
  const [ticketOpen, setTicketOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // A link straight to a section (e.g. /#work): the browser tries to jump before React has drawn
  // the page, so jump once the sections exist.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openTicket = useCallback(() => setTicketOpen(true), []);
  const closeTicket = useCallback(() => setTicketOpen(false), []);

  return (
    <>
      <Background />
      <SiteNav onMenu={openMenu} menuOpen={menuOpen} />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact onOpenTicket={openTicket} />
      </main>
      <SiteFooter />

      <SiteMenu open={menuOpen} onClose={closeMenu} />
      {ticketOpen ? <ContactTicket onClose={closeTicket} /> : null}
    </>
  );
}
