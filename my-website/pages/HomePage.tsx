// ds-page-plan: docs/plans/pages/Airbnb.md dc011626f6f5f0469edc426c163ad075ed5d83f1461c433d0f04b4c5990cd401
import { useState, useCallback, useEffect, useRef } from "react";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";

export default function HomePage() {
  const privacyChoiceIcon = new URL("../../my-assets/icons/privacy-choice.svg", import.meta.url).href;
  const globeSmallIcon = new URL("../../my-assets/icons/globe-small.svg", import.meta.url).href;
  const facebookIcon = new URL("../../my-assets/icons/facebook.svg", import.meta.url).href;
  const socialXIcon = new URL("../../my-assets/icons/social-x.svg", import.meta.url).href;
  const instagramIcon = new URL("../../my-assets/icons/instagram.svg", import.meta.url).href;

  const STAYS = [
    { id: "S01", name: "Paper Lantern Loft", place: "Insadong, Seoul", dates: "Oct 23 - 28", rating: "4.93", was: null, now: 148 },
    { id: "S02", name: "Kiln House Studio", place: "Seongsu, Seoul", dates: "Oct 24 - 27", rating: "4.86", was: 180, now: 144 },
    { id: "S03", name: "Vinyl Shelf Flat", place: "Hongdae, Seoul", dates: "Oct 25 - 30", rating: "4.91", was: null, now: 126 },
    { id: "S04", name: "Garden Window Stay", place: "Yeonnam, Seoul", dates: "Oct 23 - 26", rating: "4.97", was: null, now: 172 },
    { id: "S05", name: "Hilltop Reading Room", place: "Itaewon, Seoul", dates: "Oct 26 - 30", rating: "4.88", was: null, now: 156 },
    { id: "S06", name: "Morning Market Loft", place: "Myeongdong, Seoul", dates: "Oct 24 - 29", rating: "4.90", was: 160, now: 128 },
    { id: "S07", name: "Lakeview Corner", place: "Jamsil, Seoul", dates: "Oct 25 - 28", rating: "4.95", was: null, now: 184 },
    { id: "S08", name: "Birch Desk Studio", place: "Gangnam, Seoul", dates: "Oct 27 - 31", rating: "4.84", was: null, now: 139 },
    { id: "S09", name: "Courtyard Tea House", place: "Insadong, Seoul", dates: "Nov 2 - 6", rating: "4.96", was: 210, now: 168 },
    { id: "S10", name: "Blue Tile Apartment", place: "Seongsu, Seoul", dates: "Nov 3 - 7", rating: "4.89", was: null, now: 151 },
    { id: "S11", name: "Record Shop Loft", place: "Hongdae, Seoul", dates: "Nov 1 - 4", rating: "4.92", was: null, now: 134 },
    { id: "S12", name: "Bookseller’s Studio", place: "Yeonnam, Seoul", dates: "Nov 4 - 8", rating: "4.94", was: null, now: 162 },
    { id: "S13", name: "Rooftop Breakfast Flat", place: "Itaewon, Seoul", dates: "Nov 2 - 5", rating: "4.85", was: null, now: 147 },
    { id: "S14", name: "Amber Alley Suite", place: "Myeongdong, Seoul", dates: "Nov 5 - 9", rating: "4.87", was: null, now: 176 },
    { id: "S15", name: "Willow Balcony", place: "Jamsil, Seoul", dates: "Nov 3 - 6", rating: "4.98", was: 200, now: 150 },
    { id: "S16", name: "Quiet Corner Loft", place: "Gangnam, Seoul", dates: "Nov 6 - 10", rating: "4.83", was: null, now: 142 },
    { id: "S17", name: "Inkstone Guest Room", place: "Insadong, Seoul", dates: "Nov 12 - 16", rating: "4.92", was: null, now: 154 },
    { id: "S18", name: "Loom Works Flat", place: "Seongsu, Seoul", dates: "Nov 13 - 17", rating: "4.94", was: null, now: 166 },
    { id: "S19", name: "Sunset Vinyl Studio", place: "Hongdae, Seoul", dates: "Nov 11 - 15", rating: "4.88", was: 150, now: 120 },
    { id: "S20", name: "Maple Kitchen Loft", place: "Yeonnam, Seoul", dates: "Nov 14 - 18", rating: "4.96", was: null, now: 171 },
    { id: "S21", name: "Terraced Garden Stay", place: "Itaewon, Seoul", dates: "Nov 12 - 15", rating: "4.90", was: null, now: 159 },
    { id: "S22", name: "Morning Light Flat", place: "Myeongdong, Seoul", dates: "Nov 15 - 19", rating: "4.86", was: null, now: 137 },
    { id: "S23", name: "Lakeside Writing Room", place: "Jamsil, Seoul", dates: "Nov 13 - 16", rating: "4.97", was: null, now: 188 },
    { id: "S24", name: "Brass Key Suite", place: "Gangnam, Seoul", dates: "Nov 16 - 20", rating: "4.91", was: 240, now: 192 },
  ];

  const SERVICE_TABS = [
    { label: "All", src: "/all.svg" },
    { label: "Home", src: "/homes.svg" },
    { label: "Hotels", src: "/hotels.svg" },
    { label: "Experiences", src: "/experiences.svg" },
    { label: "Services", src: "/services.svg" },
  ];

  const CATEGORIES = ["Hotels", "Motel", "Guesthouse", "Resort"];

  const INSPIRATION_TABS = [
    "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors",
    "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments",
  ];

  const DESTINATIONS = [
    { place: "Washington", type: "Apartment rentals" },
    { place: "West Palm Beach", type: "Cottage rentals" },
    { place: "Savannah", type: "Villa rentals" },
    { place: "Manhattan", type: "Vacation rentals" },
    { place: "Kansas City", type: "Apartment rentals" },
    { place: "Destin", type: "House rentals" },
    { place: "Amsterdam", type: "Cabin rentals" },
    { place: "St. Petersburg", type: "Vacation rentals" },
    { place: "Las Vegas", type: "House rentals" },
    { place: "Cartagena", type: "Villa rentals" },
    { place: "Milan", type: "Condo rentals" },
    { place: "Pocono Mountains", type: "Monthly Rentals" },
    { place: "Sacramento", type: "Apartment rentals" },
    { place: "Jersey City", type: "House rentals" },
    { place: "Broken Bow", type: "Cottage rentals" },
    { place: "Osaka", type: "House rentals" },
    { place: "Sarasota", type: "House rentals" },
  ];

  const PAGE_SIZE = 8;
  const money = (n: number) => "$" + n.toLocaleString("en-US");
  const heartPath = "M11.5 19.9333C16.9944 16.1884 22.4889 11.5886 22.4889 6.04989C22.4889 4.63194 21.9528 3.21481 20.8798 2.13317C19.8068 1.05232 18.401 0.511111 16.9944 0.511111C15.5887 0.511111 14.1821 1.05232 13.1099 2.13317L11.5 3.75603L9.89089 2.13317C8.81794 1.05232 7.41211 0.511111 6.00556 0.511111C4.59977 0.511111 3.19319 1.05232 2.12099 2.13317C1.048 3.21481 0.511111 4.63194 0.511111 6.04989C0.511111 11.5886 6.00556 16.1884 11.5 19.9333Z";

  const cardImg = imageUrl("home-listing-cabin") ?? "";
  const statusImg = imageUrl("home-status-building") ?? "";
  const logoImg = imageUrl("home-airbnb-logo") ?? "";

  const STATUS_RECORDS = [
    { name: "Kiln House Studio", code: "DEMO-S02" },
    { name: "Courtyard Tea House", code: "DEMO-S09" },
    { name: "Sunset Vinyl Studio", code: "DEMO-S19" },
  ];

  const [selectedService, setSelectedService] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("Hotels");
  const [selectedInspTab, setSelectedInspTab] = useState("Popular");
  const [searchDraft, setSearchDraft] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [favourites, setFavourites] = useState<Set<string>>(new Set());

  const filteredStays = STAYS.filter((s) => !submittedQuery || s.place.toLowerCase().includes(submittedQuery.toLowerCase()));
  const totalPages = Math.ceil(filteredStays.length / PAGE_SIZE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));
  const visibleStays = filteredStays.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearchSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedQuery(searchDraft.trim());
    setCurrentPage(1);
  }, [searchDraft]);

  const handleFav = useCallback((id: string) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }, []);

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

  const heroSearchRef = useRef<HTMLFormElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const el = heroSearchRef.current;
      if (!el) return;
      const above = el.getBoundingClientRect().bottom <= 0;
      setShowSticky(above);
      el.inert = above;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div ref={wrapRef} className="ds-home-wrap">
    <div className="ds-home" style={{ zoom: pageScale }}>
      <a className="ds-home__skip" href="#stays">Skip to stays</a>
      <main>
        {/* Hero + Header */}
        <section className="ds-home__hero" aria-labelledby="hero-title">
          <header className="ds-home__mast shell" aria-label="Site header">
            <a className="ds-home__brand" href="/" aria-label="Airbnb Home">
              <img src={logoImg} alt="Airbnb" width={102} height={32} />
            </a>
            <div className="ds-home__host-utilities">
              <button className="ds-home__host-label" type="button">Become a Host</button>
              <button className="ds-home__globe-btn" type="button" aria-label="Language">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <button className="ds-home__menu-btn" type="button" aria-label="Menu and profile">
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 .75h14M0 4.75h14M0 8.75h14" stroke="currentColor" strokeWidth="1.5" /></svg>
                <span className="ds-home__avatar-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="currentColor" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor" /></svg>
                </span>
              </button>
            </div>
          </header>

          <h1 id="hero-title" className="ds-home__hero-title">Start Your Trip with Airbnb</h1>

          <div className="ds-home__services" role="group" aria-label="Services">
            {SERVICE_TABS.map((tab) => (
              <button key={tab.label} type="button" className={`ds-home__service${selectedService === tab.label ? " ds-home__service--selected" : ""}`} aria-pressed={selectedService === tab.label} onClick={() => setSelectedService(tab.label)}>
                <img src={tab.src} alt={tab.label} width={160} height={160} />
              </button>
            ))}
          </div>

          <form ref={heroSearchRef} className="ds-home__expanded-search" role="search" aria-label="Hero listing search" onSubmit={handleSearchSubmit}>
            <label className="ds-home__where">
              <b>Where</b>
              <input type="search" placeholder="Search destinations" autoComplete="off" value={searchDraft} onChange={(e) => setSearchDraft(e.target.value)} />
            </label>
            <div className="ds-home__field"><b>Check-in</b><span>Add dates</span></div>
            <div className="ds-home__field"><b>Check-out</b><span>Add dates</span></div>
            <div className="ds-home__field"><b>Who</b><span>Add guests</span></div>
            <button type="submit" className="ds-home__round-submit" aria-label="Search stays">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </form>
        </section>

        {/* Sticky search */}
        <div className="ds-home__sticky-search" hidden={!showSticky}>
          <form className="ds-home__expanded-search" role="search" aria-label="Fixed listing search" onSubmit={handleSearchSubmit}>
            <label className="ds-home__where">
              <b>Where</b>
              <input type="search" placeholder="Search destinations" autoComplete="off" value={searchDraft} onChange={(e) => setSearchDraft(e.target.value)} />
            </label>
            <div className="ds-home__field"><b>Check-in</b><span>Add dates</span></div>
            <div className="ds-home__field"><b>Check-out</b><span>Add dates</span></div>
            <div className="ds-home__field"><b>Who</b><span>Add guests</span></div>
            <button type="submit" className="ds-home__round-submit" aria-label="Search stays">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </form>
        </div>

        {/* Status (display-only) */}
        <section className="ds-home__status-section shell" aria-labelledby="status-title">
          <div className="ds-home__section-top">
            <h2 id="status-title">Status</h2>
            <div className="ds-home__arrows" aria-hidden="true">
              <span className="ds-home__arrow ds-home__arrow--muted">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 14L4.35 8.35C4.26 8.26 4.21 8.13 4.21 8c0-.13.05-.26.14-.35L10 2" stroke="currentColor" strokeWidth="1.5" /></svg>
              </span>
              <span className="ds-home__arrow">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 2l5.65 5.65c.09.09.14.22.14.35 0 .13-.05.26-.14.35L6 14" stroke="currentColor" strokeWidth="1.5" /></svg>
              </span>
            </div>
          </div>
          <div className="ds-home__status-grid">
            {STATUS_RECORDS.map((r) => (
              <div key={r.code} className="ds-home__callout">
                <img src={statusImg} alt={r.name} width={160} height={104} />
                <div>
                  <p className="ds-home__callout-status">Canceled</p>
                  <p title={r.name}>{r.name}</p>
                  <p>Reservation code:</p>
                  <p>{r.code}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stay in Seoul */}
        <section className="ds-home__stays shell" id="stays" aria-labelledby="stays-title">
          <h2 id="stays-title">Stay in Seoul</h2>
          <div className="ds-home__list-tools">
            <div className="ds-home__chips" role="group" aria-label="Room category">
              {CATEGORIES.map((c) => (
                <button key={c} type="button" aria-pressed={selectedCategory === c} onClick={() => setSelectedCategory(c)}>{c}</button>
              ))}
            </div>
            <nav className="ds-home__pager" aria-label="Listing pages">
              <button type="button" className="ds-home__pager-arrow" aria-label="Previous page" disabled={safePage <= 1} onClick={() => setCurrentPage(safePage - 1)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 14L4.35 8.35C4.26 8.26 4.21 8.13 4.21 8c0-.13.05-.26.14-.35L10 2" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
              <div className="ds-home__pager-nums">
                {totalPages > 0 && Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button key={n} type="button" aria-label={`Page ${n}`} aria-current={n === safePage ? "page" : undefined} onClick={() => setCurrentPage(n)}>{n}</button>
                ))}
              </div>
              <button type="button" className="ds-home__pager-arrow" aria-label="Next page" disabled={safePage >= totalPages} onClick={() => setCurrentPage(safePage + 1)}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 2l5.65 5.65c.09.09.14.22.14.35 0 .13-.05.26-.14.35L6 14" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
            </nav>
          </div>
          <p className="ds-home__sr-only" aria-live="polite">
            {filteredStays.length > 0 ? `Page ${safePage} of ${totalPages}. ${visibleStays.length} of ${filteredStays.length} stays.` : "No stays found."}
          </p>
          <div className="ds-home__stay-grid">
            {visibleStays.map((stay) => (
              <article key={stay.id} className="ds-home__card" aria-label={stay.name}>
                <div className="ds-home__card-photo">
                  <img src={cardImg} alt={stay.name} width={296} height={240} loading="lazy" />
                  <div className="ds-home__card-badges">
                    <span>Superhost</span>
                    <span><svg className="ds-home__star" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg> {stay.rating}</span>
                  </div>
                  <div className="ds-home__card-dots" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                  <button type="button" className="ds-home__card-heart" aria-label={`${favourites.has(stay.id) ? "Unsave" : "Save"} ${stay.name}`} aria-pressed={favourites.has(stay.id)} onClick={() => handleFav(stay.id)}>
                    <svg className="ds-home__heart-svg" viewBox="0 0 23 21" aria-hidden="true"><path d={heartPath} /></svg>
                  </button>
                </div>
                <div className="ds-home__card-body">
                  <h3>{stay.name}</h3>
                  <p>{stay.place}</p>
                  <div className="ds-home__card-meta">
                    <span>{stay.dates}</span>
                    <span className="ds-home__prices">
                      {stay.was ? (
                        <>
                          <del aria-label={`Original price ${money(stay.was)}`}>{money(stay.was)}</del>
                          <strong className="ds-home__price--discount" aria-label={`Current price ${money(stay.now)}`}>{money(stay.now)}</strong>
                        </>
                      ) : (
                        <strong aria-label={`Price ${money(stay.now)}`}>{money(stay.now)}</strong>
                      )}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filteredStays.length === 0 && <p className="ds-home__no-results">No stays found.</p>}
        </section>
      </main>

      {/* Inspiration */}
      <div className="ds-home__endmatter">
        <section className="ds-home__inspiration" aria-labelledby="insp-title">
          <h2 id="insp-title">Inspiration for future getaways</h2>
          <div className="ds-home__places-tabs" role="group" aria-label="Inspiration category">
            {INSPIRATION_TABS.map((t) => (
              <button key={t} type="button" aria-pressed={selectedInspTab === t} onClick={() => setSelectedInspTab(t)}>{t}</button>
            ))}
          </div>
          <ul className="ds-home__destinations">
            {DESTINATIONS.map((d) => (
              <li key={d.place}><span>{d.place}</span><span>{d.type}</span></li>
            ))}
            <li className="ds-home__more-destinations">Show more<span aria-hidden="true">⌄</span></li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="ds-home__footer">
          <div className="ds-home__footer-columns">
            <section>
              <h3>Support</h3>
              <ul><li>Help Center</li><li>Get help with a safety issue</li><li>AirCover</li><li>Travel insurance</li><li>Anti-discrimination</li><li>Disability support</li><li>Cancellation options</li><li>Report neighborhood concern</li></ul>
            </section>
            <section>
              <h3>Hosting</h3>
              <ul><li>Airbnb your home</li><li>Airbnb your hotel</li><li>Airbnb your experience</li><li>Airbnb your service</li><li>AirCover for Hosts</li><li>Earnings Protection</li><li>Hosting resources</li><li>Community Center</li><li>Hosting responsibly</li><li>Airbnb-friendly apartments</li><li>Join a free hosting class</li><li>Find a co‑host</li><li>Refer a host</li></ul>
            </section>
            <section>
              <h3>Airbnb</h3>
              <ul><li>2026 Summer Release</li><li>Newsroom</li><li>Careers</li><li>Investors</li><li>Gift cards</li><li>Airbnb.org emergency stays</li></ul>
            </section>
          </div>
          <div className="ds-home__legal">
            <div>© 2026 Airbnb, Inc.<span>·</span>Privacy<span>·</span>Terms<span>·</span>Your Privacy Choices<img className="ds-home__privacy-mark" src={privacyChoiceIcon} alt="" width={30} height={14} /></div>
            <div className="ds-home__locale">
              <img className="ds-home__locale-globe" src={globeSmallIcon} alt="" width={16} height={16} />
              English (US)<span>₩ &nbsp;KRW</span>
              <span className="ds-home__socials">
                <img src={facebookIcon} alt="Facebook" width={16} height={16} />
                <img src={socialXIcon} alt="X" width={16} height={16} />
                <img src={instagramIcon} alt="Instagram" width={16} height={16} />
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
    </div>
  );
}
