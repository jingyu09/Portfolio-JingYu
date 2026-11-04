import "./Background.css";

// A calm warm background: three soft glows drifting slowly on warm black.
// (The old /bg.jpg photo was removed on 2026-11-05: small text was hard to read on top of it.)
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-glow g1" />
      <div className="bg-glow g2" />
      <div className="bg-glow g3" />
    </div>
  );
}
