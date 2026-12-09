// ds-page-plan: docs/plans/pages/Airbnb.md 7a0f2ff15a6aac8b035686f672fb2c2ffe40813218c75a3d2b0a41698064b5b1
import { useState } from "react";
import { Text } from "@/components/Text";
import { imageUrl } from "@/assets/images";
import "./DetailPage.css";

const cardImg = imageUrl("home-listing-cabin") ?? "";
const logoImg = imageUrl("home-airbnb-logo") ?? "";

export default function DetailPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="ds-detail">
      <a className="ds-detail__skip" href="#main-content">Skip to content</a>

      {/* Navigation */}
      <header className="ds-detail__nav shell" aria-label="Site header">
        <a className="ds-detail__brand" href="/" aria-label="Airbnb Home">
          <img src={logoImg} alt="Airbnb" width={102} height={32} />
        </a>
        <div className="ds-detail__host-utilities">
          <span className="ds-detail__host-label">Become a Host</span>
          <button className="ds-detail__globe-btn" type="button" aria-label="Language">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button className="ds-detail__menu-btn" type="button" aria-label="Menu and profile">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 .75h14M0 4.75h14M0 8.75h14" stroke="currentColor" strokeWidth="1.5" /></svg>
            <span className="ds-detail__avatar-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="currentColor" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor" /></svg></span>
          </button>
        </div>
      </header>

      {/* Title bar */}
      <div className="ds-detail__title-bar shell">
        <Text as="h1" children="Kalani's guesthouse TAHAA" />
        <div className="ds-detail__actions">
          <button type="button" className="ds-detail__action-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Share
          </button>
          <button type="button" className="ds-detail__action-btn" aria-pressed={saved} onClick={() => setSaved(!saved)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="ds-detail__gallery shell">
        <div className="ds-detail__gallery-main">
          <img src={cardImg} alt="Listing photo 1" />
        </div>
        <div className="ds-detail__gallery-side">
          <img src={cardImg} alt="Listing photo 2" />
          <img src={cardImg} alt="Listing photo 3" />
        </div>
        <div className="ds-detail__gallery-right">
          <img src={cardImg} alt="Listing photo 4" />
          <img src={cardImg} alt="Listing photo 5" />
        </div>
      </div>

      {/* Main content */}
      <div className="ds-detail__main shell" id="main-content">
        <div className="ds-detail__content">
          {/* Listing info */}
          <section className="ds-detail__section">
            <Text as="h2" children="Entire home in Gangneung-si, South Korea" />
            <p className="ds-detail__summary">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
          </section>

          {/* Highlights */}
          <section className="ds-detail__section">
            <div className="ds-detail__highlight-row">
              <div className="ds-detail__highlight-badge">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--color-primary)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                <div>
                  <Text as="h3" children="Guest favourite" />
                  <p>One of the most loved homes on Airbnb, according to guests</p>
                </div>
              </div>
              <div className="ds-detail__rating">
                <Text as="span" children="4.98" />
                <div className="ds-detail__stars">
                  {[1,2,3,4,5].map((n) => (
                    <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  ))}
                </div>
                <span>487 reviews</span>
              </div>
            </div>
          </section>

          {/* Feature highlights */}
          <section className="ds-detail__section">
            <div className="ds-detail__features">
              <div className="ds-detail__feature">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>
                <div><Text as="h3" children="Top 10% of homes" /><p>This home is highly ranked based on ratings, reviews, and reliability</p></div>
              </div>
              <div className="ds-detail__feature">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                <div><Text as="h3" children="Near Anmok Beach" /><p>Anmok Beach is about an 8-min walk away</p></div>
              </div>
              <div className="ds-detail__feature">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M18 6H6c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 10H6V8h12v8z" /></svg>
                <div><Text as="h3" children="Roomy home with a full kitchen" /><p>A roomy private home with a full kitchen gives you space to cook and relax</p></div>
              </div>
              <div className="ds-detail__feature">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="var(--color-text)"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                <div><Text as="h3" children="Guests praise the cleanliness" /><p>Guests repeatedly praise the spotless rooms and the attention to detail</p></div>
              </div>
            </div>
          </section>

          {/* Host */}
          <section className="ds-detail__section ds-detail__host-section">
            <div className="ds-detail__host-avatar">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="var(--color-text)"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-7 8-7s8 3 8 7" /></svg>
            </div>
            <div>
              <Text as="h3" children="Hosted by 준구" />
              <p>Superhost · 6 years hosting</p>
            </div>
          </section>

          {/* Where you'll sleep */}
          <section className="ds-detail__section">
            <Text as="h2" children="Where you'll sleep" />
            <div className="ds-detail__bedrooms">
              <div className="ds-detail__bedroom">
                <img src={cardImg} alt="Bedroom 1" />
                <Text as="h3" children="Bedroom 1" />
                <p>1 queen bed</p>
              </div>
              <div className="ds-detail__bedroom">
                <img src={cardImg} alt="Bedroom 2" />
                <Text as="h3" children="Bedroom 2" />
                <p>1 queen bed</p>
              </div>
            </div>
          </section>

          {/* Description */}
          <section className="ds-detail__section">
            <p className="ds-detail__translate-note">Some info has been automatically translated. <a href="#show-original">Show original</a></p>
            <div className="ds-detail__description">
              <p>Inbyulgram | @stay_2572 This is 'stay 2572', located in a quiet residential area. It is a private detached house with no stairs, perfect for a peaceful getaway. The house has a full kitchen and can accommodate up to 8 guests. Anmok Beach is about an 8-minute walk away.</p>
            </div>
            <a href="#show-more" className="ds-detail__show-more">Show more</a>
          </section>
        </div>

        {/* Booking card */}
        <aside className="ds-detail__booking">
          <div className="ds-detail__booking-card">
            <div className="ds-detail__booking-header">
              <span className="ds-detail__booking-price">$148 <span>night</span></span>
              <span className="ds-detail__booking-rating">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                4.98 · 487 reviews
              </span>
            </div>
            <div className="ds-detail__booking-dates">
              <div className="ds-detail__booking-field"><b>Check-in</b><span>Add dates</span></div>
              <div className="ds-detail__booking-field"><b>Checkout</b><span>Add dates</span></div>
            </div>
            <div className="ds-detail__booking-guests">
              <b>Guests</b><span>1 guest</span>
            </div>
            <button type="button" className="ds-detail__reserve-btn">Reserve</button>
            <p className="ds-detail__booking-note">You won't be charged yet</p>
            <div className="ds-detail__booking-breakdown">
              <div><span>$148 x 5 nights</span><span>$740</span></div>
              <div><span>Airbnb service fee</span><span>$112</span></div>
              <div className="ds-detail__booking-total"><span>Total before taxes</span><span>$852</span></div>
            </div>
          </div>
          <button type="button" className="ds-detail__report-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" /></svg>
            Report this listing
          </button>
        </aside>
      </div>

      {/* Footer */}
      <div className="ds-detail__endmatter">
        <footer className="ds-detail__footer shell">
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
  );
}
