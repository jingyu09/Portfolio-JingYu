import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import { profile, sections } from "./data/portfolio";
import Background from "./components/Background";
import Carousel from "./components/Carousel";
import FlowPage from "./components/FlowPage";
import Workbench from "./components/Workbench";
import SectionModal from "./components/SectionModal";
import QuickRead from "./components/QuickRead";
import ContactTicket from "./components/ContactTicket";
import SiteNav from "./components/SiteNav";
import Hero from "./components/Hero";
import LogoLoop from "./components/LogoLoop";
import PixelMenu from "./components/PixelMenu";
import { logos } from "./data/logos";

const STORAGE_KEY = "jingyu-portfolio-viewed";

// True on phone-sized screens, where the page is one long scroll instead of the carousel.
function useCompact() {
  const query = "(max-width: 640px)";
  const [compact, setCompact] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setCompact(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compact;
}

function loadViewed() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    return {};
  }
}

export default function App() {
  const compact = useCompact();
  const [index, setIndex] = useState(0);
  const [viewed, setViewed] = useState(loadViewed);
  const [openId, setOpenId] = useState(null);
  const [popId, setPopId] = useState(null);
  const [quickOpen, setQuickOpen] = useState(false);
  const [crafting, setCrafting] = useState(false);
  const [crafted, setCrafted] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const craftTimer = useRef(null);
  const popTimer = useRef(null);

  const count = sections.filter((s) => viewed[s.id]).length;
  const ready = count === sections.length;
  const modalOpen = openId !== null || quickOpen || ticketOpen || menuOpen;
  const openData = sections.find((s) => s.id === openId) || null;

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(viewed));
    } catch (error) {
      // storage unavailable (private mode): progress just won't survive a refresh
    }
  }, [viewed]);

  useEffect(
    () => () => {
      clearTimeout(craftTimer.current);
      clearTimeout(popTimer.current);
    },
    []
  );

  // Expanding a card is what counts as "seen".
  const openSection = useCallback((id) => {
    setOpenId(id);
    setViewed((previous) => (previous[id] ? previous : { ...previous, [id]: true }));
  }, []);

  // Phone layout: scrolling a section into view is what counts as "seen".
  const markSeen = useCallback((id) => {
    setViewed((previous) => (previous[id] ? previous : { ...previous, [id]: true }));
  }, []);

  // The workbench slot pops once the card is closed, so the visitor actually sees it.
  const closeSection = useCallback(() => {
    setPopId(openId);
    clearTimeout(popTimer.current);
    popTimer.current = setTimeout(() => setPopId(null), 1400);
    setOpenId(null);
  }, [openId]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const craft = () => {
    if (crafting || crafted) return;
    setCrafting(true);
    craftTimer.current = setTimeout(() => {
      setCrafting(false);
      setCrafted(true);
      setTicketOpen(true);
    }, 1500);
  };

  return (
    <>
      <Background />
      <SiteNav onMenu={() => setMenuOpen(true)} onContact={() => setTicketOpen(true)} menuOpen={menuOpen} />
      <Hero />

      {/* Transitional: the old card layout stays below the new hero until each section is
          rebuilt in redesign step 3, then it is removed in step 4. */}
      <div className={`app${compact ? " app--flow" : ""}`}>
        <main className="stage">
          {compact ? (
            <FlowPage
              sections={sections}
              viewed={viewed}
              onSeen={markSeen}
              crafting={crafting}
              crafted={crafted}
              onCraft={craft}
              onOpenTicket={() => setTicketOpen(true)}
            />
          ) : (
            <>
              <p className="stage-hint">
                {ready
                  ? "All five items collected. Time to craft!"
                  : "Open every card to collect all five items for the workbench."}
              </p>
              <Carousel
                items={sections}
                index={index}
                onChange={setIndex}
                viewed={viewed}
                onOpen={openSection}
                openId={openId}
                active={!modalOpen}
              />
            </>
          )}
        </main>

        {compact ? null : (
          <>
            <footer className="dock">
              <Workbench
                sections={sections}
                viewed={viewed}
                hintId={sections[index].id}
                popId={popId}
                ready={ready}
                crafting={crafting}
                crafted={crafted}
                onCraft={craft}
                onOpenTicket={() => setTicketOpen(true)}
              />
            </footer>

            <LogoLoop logos={logos} />
          </>
        )}
      </div>

      <PixelMenu
        open={menuOpen}
        onClose={closeMenu}
        crafted={crafted}
        showQuick={!compact}
        onPickSection={(id) => {
          setMenuOpen(false);
          if (compact) {
            // on a phone the sections are on the page itself, so just scroll there
            setTimeout(() => {
              const el = document.getElementById(`sec-${id}`);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 350);
            return;
          }
          setIndex(sections.findIndex((x) => x.id === id));
          openSection(id);
        }}
        onQuickRead={() => {
          setMenuOpen(false);
          setQuickOpen(true);
        }}
        onTicket={() => {
          setMenuOpen(false);
          if (compact && !crafted) {
            setTimeout(() => {
              const el = document.getElementById("flow-ticket");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 350);
            return;
          }
          setTicketOpen(true);
        }}
      />

      {openData ? <SectionModal section={openData} onClose={closeSection} /> : null}
      {quickOpen ? <QuickRead onClose={() => setQuickOpen(false)} /> : null}
      {ticketOpen ? <ContactTicket onClose={() => setTicketOpen(false)} /> : null}
    </>
  );
}
