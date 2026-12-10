// ds-page-plan: docs/plans/pages/Airbnb.md dc011626f6f5f0469edc426c163ad075ed5d83f1461c433d0f04b4c5990cd401
import { useState, useEffect, useRef } from "react";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./DetailPage.css";

export default function DetailPage() {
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

  const cardImg = imageUrl("home-listing-cabin") ?? "";
  const logoImg = imageUrl("home-airbnb-logo") ?? "";
  const detailMainImg = "/assets/hotels/hotel-1.jpg";
  const detailImg2 = "/assets/hotels/hotel-2.jpg";
  const detailImg3 = "/assets/hotels/hotel-3.png";
  const detailImg4 = "/assets/hotels/hotel-4.jpg";
  const detailImg5 = "/assets/hotels/hotel-5.jpg";
  const bedroom1Img = imageUrl("detail-bedroom-one") ?? "";
  const bedroom2Img = imageUrl("detail-bedroom-two") ?? "";

  const FULL_DESCRIPTION = `Inbyulgram | @stay_2572

This is 'stay 2572', located on the way to Anmok Coffee Street. We will try to provide a complete 'rest' for our guests.

Stay 2572 provides a 40-pyeong space used by the host as a private house. (This is for 4 people)

The space is designed with a warm, natural aesthetic featuring wooden furniture and large windows that let in plenty of natural light. The fully equipped kitchen allows guests to prepare their own meals, and the comfortable living area is perfect for relaxing after a day of exploring the nearby Anmok Beach.`;

  const SHORT_DESCRIPTION = `Inbyulgram | @stay_2572

This is 'stay 2572', located on the way to Anmok Coffee Street. We will try to provide a complete 'rest' for our guests.

Stay 2572 provides a 40-pyeong space used by the host as a private house. (This is for 4 people)`;

  const [saved, setSaved] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const qPrice = params.get("price");
  const qWas = params.get("was");
  const qDates = params.get("dates");
  const qRating = params.get("rating");
  const qTitle = params.get("title");
  const nightPrice = qPrice ? Number(qPrice) : 440;
  const origPrice = qWas ? Number(qWas) : 500;
  const nights = 5;
  const subtotal = origPrice * nights;
  const discount = qWas ? subtotal - nightPrice * nights : 300;
  const cleaning = 200;
  const total = subtotal - discount + cleaning;
  const listingTitle = qTitle || "Kalani's guesthouse TAHAA";
  const rating = qRating || "4.99";
  const datesLabel = qDates || "2/6/2023 - 2/11/2023";

  return (
    <div ref={wrapRef} className="ds-detail-wrap">
    <div className="ds-detail" style={{ zoom: pageScale }}>
      <a className="ds-detail__skip" href="#main-content">Skip to content</a>

      {/* Navigation - 1312x80 pill */}
      <header className="ds-detail__nav" data-reveal aria-label="Site header">
        <div className="ds-detail__nav-left">
          <a className="ds-detail__brand" href="/" aria-label="Airbnb Home">
            <img src={logoImg} alt="Airbnb" width={102} height={32} />
          </a>
          <div className="ds-detail__nav-search">
            <button type="button" className="ds-detail__nav-search-btn">Anywhere</button>
            <span className="ds-detail__nav-divider" />
            <button type="button" className="ds-detail__nav-search-btn">Any week</button>
            <span className="ds-detail__nav-divider" />
            <button type="button" className="ds-detail__nav-search-btn ds-detail__nav-search-btn--muted">Add guests</button>
            <button type="button" className="ds-detail__nav-search-icon" aria-label="Search">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="white" strokeWidth="3"/><path d="M20 20l-4-4" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>
            </button>
          </div>
        </div>
        <div className="ds-detail__nav-right">
          <button className="ds-detail__host-label" type="button">Become a Host</button>
          <button className="ds-detail__globe-btn" type="button" aria-label="Language">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.5"/></svg>
          </button>
          <button className="ds-detail__menu-btn" type="button" aria-label="Menu and profile">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 .75h14M0 4.75h14M0 8.75h14" stroke="currentColor" strokeWidth="1.5"/></svg>
            <span className="ds-detail__avatar-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor"/></svg></span>
          </button>
        </div>
      </header>

      {/* Title bar */}
      <div className="ds-detail__title-bar">
        <Text as="h1" children={listingTitle} />
        <div className="ds-detail__actions">
          <button type="button" className="ds-detail__action-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>
            Share
          </button>
          <button type="button" className="ds-detail__action-btn" aria-pressed={saved} onClick={() => setSaved(!saved)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="ds-detail__gallery">
        <div className="ds-detail__gallery-main">
          <img src={detailMainImg} alt="Listing main photo" />
        </div>
        <div className="ds-detail__gallery-col">
          <img src={detailImg2} alt="Listing photo 2" />
          <img src={detailImg3} alt="Listing photo 3" />
        </div>
        <div className="ds-detail__gallery-col">
          <img src={detailImg4} alt="Listing photo 4" />
          <img src={detailImg5} alt="Listing photo 5" />
        </div>
      </div>

      {/* Main content + Booking */}
      <div className="ds-detail__main" id="main-content">
        <div className="ds-detail__content">
          <section className="ds-detail__listing-info">
            <Text as="h2" children="Entire home in Gangneung-si, South Korea" />
            <p className="ds-detail__summary">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
          </section>

          <section className="ds-detail__intro-row">
            <div className="ds-detail__intro-badge">
              <span className="ds-detail__laurel">
                <img src="/assets/detail/guest-favourite-image.svg" alt="" width={24} height={48} />
                <span className="ds-detail__laurel-text">Guest<br />favourite</span>
                <img src="/assets/detail/guest-favourite-wheat.svg" alt="" width={24} height={48} />
              </span>
              <p className="ds-detail__intro-desc">One of the most loved homes on Airbnb, according to guests</p>
            </div>
            <div className="ds-detail__intro-chips">
              <div className="ds-detail__intro-stat">
                <Text as="span" children="487" />
                <Text as="span" children="Reviews" />
              </div>
              <div className="ds-detail__intro-stat">
                <Text as="span" children="4.98" />
                <div className="ds-detail__stars">
                  {[1,2,3,4,5].map((n) => (
                    <svg key={n} width="14" height="14" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="ds-detail__features">
            <div className="ds-detail__feature">
              <img className="ds-detail__feature-icon" src="/assets/detail/details-top.svg" alt="" width={56} height={56} />
              <div><Text as="h3" children="Top 10% of homes" /><p>This home is highly ranked based on ratings, reviews and reliability.</p></div>
            </div>
            <div className="ds-detail__feature">
              <img className="ds-detail__feature-icon" src="/assets/detail/details-beach.svg" alt="" width={56} height={56} />
              <div><Text as="h3" children="Near Anmok Beach" /><p>Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.</p></div>
            </div>
            <div className="ds-detail__feature">
              <img className="ds-detail__feature-icon" src="/assets/detail/details-kitchen.svg" alt="" width={56} height={56} />
              <div><Text as="h3" children="Roomy home with a full kitchen" /><p>A roomy private home with a full kitchen gives your group space to cook and settle in.</p></div>
            </div>
            <div className="ds-detail__feature">
              <img className="ds-detail__feature-icon" src="/assets/detail/details-cleanliness.svg" alt="" width={56} height={56} />
              <div><Text as="h3" children="Guests praise the cleanliness" /><p>Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.</p></div>
            </div>
          </section>

          <section className="ds-detail__host-section">
            <div className="ds-detail__host-avatar" aria-label="Host Lily">L</div>
            <div>
              <Text as="h3" children="Hosted by Lily" />
              <p>Superhost · 6 years hosting</p>
            </div>
          </section>

          <section className="ds-detail__learn-more">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--color-text-secondary)"><circle cx="8" cy="8" r="7" stroke="var(--color-text-secondary)" strokeWidth="1.5" fill="none"/><path d="M8 7V11" stroke="var(--color-text-secondary)" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="5" r="0.75" fill="var(--color-text-secondary)"/></svg>
            <a href="#learn-more" className="ds-detail__learn-more-link">Learn more about summaries</a>
          </section>

          <section className="ds-detail__bedrooms-section">
            <Text as="h2" children="Where you'll sleep" />
            <div className="ds-detail__bedrooms">
              <div className="ds-detail__bedroom">
                <img src={bedroom1Img} alt="Bedroom 1" />
                <Text as="h3" children="Bedroom 1" />
                <p>1 queen bed</p>
              </div>
              <div className="ds-detail__bedroom">
                <img src={bedroom2Img} alt="Bedroom 2" />
                <Text as="h3" children="Bedroom 2" />
                <p>1 queen bed</p>
              </div>
            </div>
          </section>

          <section className="ds-detail__description-section">
            <p className="ds-detail__translate-note">Some info has been automatically translated. <a href="#show-original" className="ds-detail__show-original">Show original</a></p>
            <div className="ds-detail__description">
              <p>{showFull ? FULL_DESCRIPTION : SHORT_DESCRIPTION}</p>
            </div>
            <button type="button" className="ds-detail__show-more-btn" onClick={() => setShowFull(!showFull)}>
              {showFull ? "Show less" : "Show more"}
            </button>
          </section>
        </div>

        <aside className="ds-detail__booking">
          <div className="ds-detail__booking-sticky">
          <div className="ds-detail__booking-card">
            <div className="ds-detail__booking-header">
              <div className="ds-detail__booking-price-row">
                <span className="ds-detail__booking-price">${nightPrice} <span>night</span></span>
                {qWas ? <span className="ds-detail__booking-original-price">${origPrice}</span> : null}
              </div>
              <span className="ds-detail__booking-rating">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                {rating}
              </span>
            </div>
            <div className="ds-detail__booking-dates">
              <div className="ds-detail__booking-field"><b>Check-in</b><span>{datesLabel.split(" - ")[0] || "2/6/2023"}</span></div>
              <div className="ds-detail__booking-field"><b>Checkout</b><span>{datesLabel.split(" - ")[1] || "2/11/2023"}</span></div>
            </div>
            <div className="ds-detail__booking-guests">
              <b>Guest</b><span>1 guest</span>
            </div>
            <button type="button" className="ds-detail__reserve-btn" onClick={() => { window.location.href = `/booking?title=${encodeURIComponent(listingTitle)}&price=${nightPrice}&was=${qWas ?? ""}&dates=${encodeURIComponent(datesLabel)}&guests=1%20guest`; }}>Reserve</button>
            <p className="ds-detail__booking-note">You won't be charged yet</p>
            <div className="ds-detail__booking-breakdown">
              <div><span>${origPrice} x {nights} nights</span><span>${subtotal.toLocaleString()}</span></div>
              {qWas ? <div><span>Long stay discount</span><span className="ds-detail__discount">-${discount.toLocaleString()}</span></div> : null}
              <div><span>Cleaning fee</span><span>${cleaning}</span></div>
              <div><span>Service fee</span><span>$0</span></div>
              <div className="ds-detail__booking-total"><span>Total before taxes</span><span>${total.toLocaleString()}</span></div>
            </div>
          </div>
          <button type="button" className="ds-detail__report-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
            Report listing
          </button>
          </div>
        </aside>
      </div>

      <div className="ds-detail__endmatter">
        <section className="ds-detail__inspiration">
          <h2>Inspiration for future getaways</h2>
          <div className="ds-detail__insp-tabs">
            {["Popular","Arts & culture","Beach","Mountains","Outdoors","Things to do","Travel tips & inspiration","Airbnb-friendly apartments"].map((t) => (
              <button key={t} type="button">{t}</button>
            ))}
          </div>
          <ul className="ds-detail__destinations">
            {[
              {place:"Washington",type:"Apartment rentals"},{place:"West Palm Beach",type:"Cottage rentals"},
              {place:"Savannah",type:"Villa rentals"},{place:"Manhattan",type:"Vacation rentals"},
              {place:"Kansas City",type:"Apartment rentals"},{place:"Destin",type:"House rentals"},
              {place:"Amsterdam",type:"Cabin rentals"},{place:"St. Petersburg",type:"Vacation rentals"},
              {place:"Las Vegas",type:"House rentals"},{place:"Cartagena",type:"Villa rentals"},
              {place:"Milan",type:"Condo rentals"},{place:"Pocono Mountains",type:"Monthly Rentals"},
              {place:"Sacramento",type:"Apartment rentals"},{place:"Jersey City",type:"House rentals"},
              {place:"Broken Bow",type:"Cottage rentals"},{place:"Osaka",type:"House rentals"},
              {place:"Sarasota",type:"House rentals"},
            ].map((d) => (
              <li key={d.place}><span>{d.place}</span><span>{d.type}</span></li>
            ))}
            <li className="ds-detail__more-destinations">Show more<span aria-hidden="true">⌄</span></li>
          </ul>
        </section>

        <footer className="ds-detail__footer">
          <div className="ds-detail__footer-cols">
            <section>
              <Text as="h3" children="Support" />
              <ul><li>Help Center</li><li>Get help with a safety issue</li><li>AirCover</li><li>Travel insurance</li><li>Anti-discrimination</li><li>Disability support</li><li>Cancellation options</li><li>Report neighborhood concern</li></ul>
            </section>
            <section>
              <Text as="h3" children="Hosting" />
              <ul><li>Airbnb your home</li><li>Airbnb your hotel</li><li>Airbnb your experience</li><li>Airbnb your service</li><li>AirCover for Hosts</li><li>Earnings Protection</li><li>Hosting resources</li><li>Community Center</li><li>Hosting responsibly</li><li>Airbnb-friendly apartments</li><li>Join a free hosting class</li><li>Find a co‑host</li><li>Refer a host</li></ul>
            </section>
            <section>
              <Text as="h3" children="Airbnb" />
              <ul><li>2026 Summer Release</li><li>Newsroom</li><li>Careers</li><li>Investors</li><li>Gift cards</li><li>Airbnb.org emergency stays</li></ul>
            </section>
          </div>
          <div className="ds-detail__legal">
            <div>© 2026 Airbnb, Inc.<span>·</span>Privacy<span>·</span>Terms<span>·</span>Your Privacy Choices</div>
            <div className="ds-detail__locale">English (US)<span>₩ &nbsp;KRW</span></div>
          </div>
        </footer>
      </div>
    </div>
    </div>
  );
}
