import { useState, useCallback, useEffect, useRef } from "react";
import "../components/Navigation/Navigation.css";
import "../components/ServiceTab/ServiceTab.css";
import "../components/ServiceIcon/ServiceIcon.css";
import "../components/Card/Card.css";
import "../components/Callouts/Callouts.css";
import "../components/Category/Category.css";
import "../components/LeftRight/LeftRight.css";
import "./Home.css";

import { Navigation } from "../components/Navigation";
import { ServiceTab } from "../components/ServiceTab";
import { ServiceIcon } from "../components/ServiceIcon";
import { Card } from "../components/Card";
import { Callouts } from "../components/Callouts";
import { Category } from "../components/Category";
import { LeftRight } from "../components/LeftRight";

import cardImage from "../components/Card/assets/card-image.png";
import statusImage from "../../my-assets/images/home-status-building.jpg";

type ServiceName = "All" | "Home" | "Hotels" | "Experiences" | "Services";

interface Stay {
  id: string;
  name: string;
  place: string;
  dates: string;
  rating: string;
  was: number | null;
  now: number;
}

const STAYS: Stay[] = [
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
  { id: "S12", name: "Bookseller's Studio", place: "Yeonnam, Seoul", dates: "Nov 4 - 8", rating: "4.94", was: null, now: 162 },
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

const SERVICE_TABS: { label: ServiceName; variant: "all" | "homes" | "hotels" | "experiences" | "services" }[] = [
  { label: "All", variant: "all" },
  { label: "Home", variant: "homes" },
  { label: "Hotels", variant: "hotels" },
  { label: "Experiences", variant: "experiences" },
  { label: "Services", variant: "services" },
];

const CATEGORIES = ["Hotels", "Motel", "Guesthouse", "Resort"];

const INSPIRATION_TABS = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

const DESTINATIONS: { place: string; type: string }[] = [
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

export function Home() {
  const [selectedService, setSelectedService] = useState<ServiceName>("All");
  const [selectedCategory, setSelectedCategory] = useState("Hotels");
  const [selectedInspirationTab, setSelectedInspirationTab] = useState("Popular");
  const [searchDraft, setSearchDraft] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [favourites, setFavourites] = useState<Set<string>>(new Set());

  const heroSearchRef = useRef<HTMLFormElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  const filteredStays = STAYS.filter((stay) => {
    if (!submittedQuery) return true;
    return stay.place.toLowerCase().includes(submittedQuery.toLowerCase());
  });

  const totalPages = Math.max(1, Math.ceil(filteredStays.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleStays = filteredStays.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const query = searchDraft.trim();
      setSubmittedQuery(query);
      setCurrentPage(1);
    },
    [searchDraft],
  );

  const handleSyncSearch = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const input = form.querySelector("input") as HTMLInputElement;
      const query = input.value.trim();
      setSearchDraft(query);
      setSubmittedQuery(query);
      setCurrentPage(1);
    },
    [],
  );

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleFavoriteClick = useCallback((id: string, isFav: boolean) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (isFav) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroSearchRef.current) return;
      const rect = heroSearchRef.current.getBoundingClientRect();
      setShowSticky(rect.bottom <= 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="ds-home">
      <a className="ds-home__skip" href="#stays">
        Skip to stays
      </a>

      <main>
        {/* Hero + Header */}
        <section className="ds-home__hero" aria-labelledby="hero-title">
          <header className="ds-home__mast shell" aria-label="Site header">
            <a className="ds-home__brand" href="/" aria-label="Airbnb Home">
              <img
                src="/src/components/Logo/assets/logo.png"
                alt="Airbnb"
                width={102}
                height={32}
              />
            </a>
            <div className="ds-home__host-utilities">
              <span>Become a Host</span>
              <svg className="ds-home__globe-art" width="56" height="56" viewBox="0 0 24 24" fill="none" aria-label="Language">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <button className="ds-home__profile-btn" type="button" aria-label="Menu and profile">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="ds-home__avatar">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" fill="currentColor" />
                    <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor" />
                  </svg>
                </span>
              </button>
            </div>
          </header>

          <h1 id="hero-title" className="ds-home__hero-title">
            Start Your Trip with Airbnb
          </h1>

          <div className="ds-home__services" role="group" aria-label="Services">
            {SERVICE_TABS.map((tab) => (
              <ServiceTab
                key={tab.label}
                label={tab.label}
                selected={selectedService === tab.label}
                icon={<ServiceIcon variant={tab.variant} />}
                onClick={() => setSelectedService(tab.label)}
              />
            ))}
          </div>

          <form
            ref={heroSearchRef}
            className="ds-home__expanded-search"
            role="search"
            aria-label="Hero listing search"
            onSubmit={handleSearchSubmit}
          >
            <label className="ds-home__where">
              <b>Where</b>
              <input
                type="search"
                name="where"
                placeholder="Search destinations"
                autoComplete="off"
                value={searchDraft}
                onChange={(e) => setSearchDraft(e.target.value)}
              />
            </label>
            <div className="ds-home__field">
              <b>Check-in</b>
              <span>Add dates</span>
            </div>
            <div className="ds-home__field">
              <b>Check-out</b>
              <span>Add dates</span>
            </div>
            <div className="ds-home__field">
              <b>Who</b>
              <span>Add guests</span>
            </div>
            <button type="submit" className="ds-home__round-submit" aria-label="Search stays">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </section>

        {/* Sticky search */}
        <div className="ds-home__sticky-search" ref={stickyRef} hidden={!showSticky}>
          <form
            className="ds-home__expanded-search"
            role="search"
            aria-label="Fixed listing search"
            onSubmit={handleSyncSearch}
          >
            <label className="ds-home__where">
              <b>Where</b>
              <input
                type="search"
                name="where"
                placeholder="Search destinations"
                autoComplete="off"
                defaultValue={searchDraft}
              />
            </label>
            <div className="ds-home__field">
              <b>Check-in</b>
              <span>Add dates</span>
            </div>
            <div className="ds-home__field">
              <b>Check-out</b>
              <span>Add dates</span>
            </div>
            <div className="ds-home__field">
              <b>Who</b>
              <span>Add guests</span>
            </div>
            <button type="submit" className="ds-home__round-submit" aria-label="Search stays">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>

        {/* Status */}
        <section className="ds-home__status-section shell" aria-labelledby="status-title">
          <div className="ds-home__section-top">
            <h2 id="status-title">Status</h2>
            <LeftRight leftDisabled rightDisabled={false} />
          </div>
          <div className="ds-home__status-grid">
            <Callouts image={statusImage} status="Canceled" propertyName="Kiln House Studio" reservationCode="DEMO-S02" />
            <Callouts image={statusImage} status="Canceled" propertyName="Courtyard Tea House" reservationCode="DEMO-S09" />
            <Callouts image={statusImage} status="Canceled" propertyName="Sunset Vinyl Studio" reservationCode="DEMO-S19" />
          </div>
        </section>

        {/* Stay in Seoul */}
        <section className="ds-home__stays shell" id="stays" aria-labelledby="stays-title">
          <h2 id="stays-title">Stay in Seoul</h2>
          <div className="ds-home__list-tools">
            <Category
              categories={CATEGORIES}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
          <p className="ds-home__sr-only" aria-live="polite">
            {filteredStays.length > 0
              ? `Page ${safePage} of ${totalPages}. ${visibleStays.length} of ${filteredStays.length} stays.`
              : "No stays found."}
          </p>
          <div className="ds-home__stay-grid">
            {visibleStays.map((stay) => (
              <Card
                key={stay.id}
                image={cardImage}
                title={stay.name}
                subtitle={stay.place}
                dates={stay.dates}
                price={money(stay.now)}
                originalPrice={stay.was ? money(stay.was) : undefined}
                rating={stay.rating}
                isSuperhost
                isFavorite={favourites.has(stay.id)}
                onFavoriteClick={(isFav) => handleFavoriteClick(stay.id, isFav)}
              />
            ))}
          </div>
          {filteredStays.length === 0 && (
            <p className="ds-home__no-results">No stays found.</p>
          )}
        </section>
      </main>

      {/* Inspiration + Footer */}
      <div className="ds-home__endmatter">
        <section className="ds-home__inspiration" aria-labelledby="inspiration-heading">
          <h2 id="inspiration-heading">Inspiration for future getaways</h2>
          <div className="ds-home__places-tabs" role="group" aria-label="Inspiration category">
            {INSPIRATION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={selectedInspirationTab === tab}
                onClick={() => setSelectedInspirationTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <ul className="ds-home__destinations">
            {DESTINATIONS.map((dest) => (
              <li key={dest.place}>
                <span>{dest.place}</span>
                <span>{dest.type}</span>
              </li>
            ))}
            <li className="ds-home__more-destinations">
              Show more
              <span aria-hidden="true">⌄</span>
            </li>
          </ul>
        </section>

        <footer className="ds-home__footer">
          <div className="ds-home__footer-columns">
            <section>
              <h3>Support</h3>
              <ul>
                <li>Help Center</li>
                <li>Get help with a safety issue</li>
                <li>AirCover</li>
                <li>Travel insurance</li>
                <li>Anti-discrimination</li>
                <li>Disability support</li>
                <li>Cancellation options</li>
                <li>Report neighborhood concern</li>
              </ul>
            </section>
            <section>
              <h3>Hosting</h3>
              <ul>
                <li>Airbnb your home</li>
                <li>Airbnb your hotel</li>
                <li>Airbnb your experience</li>
                <li>Airbnb your service</li>
                <li>AirCover for Hosts</li>
                <li>Earnings Protection</li>
                <li>Hosting resources</li>
                <li>Community Center</li>
                <li>Hosting responsibly</li>
                <li>Airbnb-friendly apartments</li>
                <li>Join a free hosting class</li>
                <li>Find a co‑host</li>
                <li>Refer a host</li>
              </ul>
            </section>
            <section>
              <h3>Airbnb</h3>
              <ul>
                <li>2026 Summer Release</li>
                <li>Newsroom</li>
                <li>Careers</li>
                <li>Investors</li>
                <li>Gift cards</li>
                <li>Airbnb.org emergency stays</li>
              </ul>
            </section>
          </div>
          <div className="ds-home__legal">
            <div>
              © 2026 Airbnb, Inc.
              <span>·</span>
              Privacy
              <span>·</span>
              Terms
              <span>·</span>
              Your Privacy Choices
            </div>
            <div className="ds-home__locale">
              English (US)
              <span>₩ &nbsp;KRW</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
