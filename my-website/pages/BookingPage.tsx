// ds-page-plan: docs/plans/pages/Airbnb.md dc011626f6f5f0469edc426c163ad075ed5d83f1461c433d0f04b4c5990cd401
import { useState, useEffect, useRef } from "react";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./BookingPage.css";

export default function BookingPage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pageScale, setPageScale] = useState(1);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let raf = 0;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 1440;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPageScale(Math.min(2, Math.max(0.5, w / 1440))));
    });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const logoImg = imageUrl("home-airbnb-logo") ?? "";
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const title = params.get("title") || "Kalani's guesthouse TAHAA";
  const dates = params.get("dates") || "Oct 23 - 28";
  const guests = params.get("guests") || "1 guest";
  const price = Number(params.get("price") || 148);
  const was = params.get("was") ? Number(params.get("was")) : null;
  const nights = 5;
  const subtotal = (was ?? price) * nights;
  const discount = was ? subtotal - price * nights : 0;
  const cleaning = 200;
  const total = subtotal - discount + cleaning;

  return (
    <div ref={wrapRef} className="ds-booking-wrap">
      <div className="ds-booking" style={{ zoom: pageScale }}>
        <header className="ds-booking__nav" aria-label="Site header">
          <a className="ds-booking__brand" href="/" aria-label="Airbnb Home">
            <img src={logoImg} alt="Airbnb" width={102} height={32} />
          </a>
        </header>

        <main className="ds-booking__main">
          <div className="ds-booking__confirm">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-6" /></svg>
            <Text as="h1" children="Your reservation is confirmed" />
            <p className="ds-booking__sub">A confirmation email is on its way. We can't wait to host you.</p>
          </div>

          <div className="ds-booking__card">
            <Text as="h2" children={title} />
            <div className="ds-booking__row"><span>Dates</span><span>{dates}</span></div>
            <div className="ds-booking__row"><span>Guests</span><span>{guests}</span></div>
            <div className="ds-booking__row"><span>{was ?? price} x {nights} nights</span><span>${subtotal.toLocaleString()}</span></div>
            {was ? <div className="ds-booking__row"><span>Long stay discount</span><span className="ds-booking__discount">-${discount.toLocaleString()}</span></div> : null}
            <div className="ds-booking__row"><span>Cleaning fee</span><span>${cleaning}</span></div>
            <div className="ds-booking__row ds-booking__total"><span>Total (USD)</span><span>${total.toLocaleString()}</span></div>
          </div>

          <div className="ds-booking__actions">
            <a className="ds-booking__btn ds-booking__btn--primary" href="/">Back to home</a>
            <a className="ds-booking__btn" href={`/detail?title=${encodeURIComponent(title)}&price=${price}&was=${was ?? ""}&dates=${encodeURIComponent(dates)}`}>View listing</a>
          </div>
        </main>

        <footer className="ds-booking__footer">
          <div>© 2026 Airbnb, Inc.<span>·</span>Privacy<span>·</span>Terms<span>·</span>Your Privacy Choices</div>
        </footer>
      </div>
    </div>
  );
}
