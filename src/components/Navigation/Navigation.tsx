import { forwardRef } from "react";
import "./Navigation.css";
import { Logo } from "../Logo";

export type NavigationVariant = "main" | "detail" | "stays" | "expanded";

export interface NavigationProps {
  variant?: NavigationVariant;
  className?: string;
  onSearchClick?: () => void;
  onGlobeClick?: () => void;
  onMenuClick?: () => void;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { variant = "main", className, onSearchClick, onGlobeClick, onMenuClick },
  ref,
) {
  if (variant === "main" || variant === "detail") {
    return (
      <nav
        ref={ref}
        className={`ds-navigation ds-navigation--${variant}${className ? ` ${className}` : ""}`}
        data-testid="ds-navigation"
      >
        <Logo />
        <div className="ds-navigation__search">
          <button className="ds-navigation__search-btn" onClick={onSearchClick} type="button">
            <span className="ds-navigation__search-text">Anywhere</span>
            <svg className="ds-navigation__chevron" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="ds-navigation__search-divider" />
            <span className="ds-navigation__search-text">Any week</span>
            <svg className="ds-navigation__chevron" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="ds-navigation__search-divider" />
            <span className="ds-navigation__search-text ds-navigation__search-text--muted">Add guests</span>
          </button>
          <button className="ds-navigation__search-icon" aria-label="Search" onClick={onSearchClick} type="button">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M11 11L7.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="ds-navigation__right">
          <a href="#" className="ds-navigation__host">Become a Host</a>
          <button className="ds-navigation__globe" aria-label="Language" onClick={onGlobeClick} type="button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button className="ds-navigation__menu" aria-label="Menu" onClick={onMenuClick} type="button">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="ds-navigation__avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" fill="currentColor"/>
                <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor"/>
              </svg>
            </span>
          </button>
        </div>
      </nav>
    );
  }

  if (variant === "stays") {
    return (
      <nav
        ref={ref}
        className={`ds-navigation ds-navigation--stays${className ? ` ${className}` : ""}`}
        data-testid="ds-navigation"
      >
        <span className="ds-navigation__search-text">Anywhere</span>
        <span className="ds-navigation__search-divider" />
        <span className="ds-navigation__search-text">Any week</span>
        <span className="ds-navigation__search-divider" />
        <span className="ds-navigation__search-text ds-navigation__search-text--muted">Add guests</span>
        <button className="ds-navigation__search-icon" aria-label="Search" onClick={onSearchClick} type="button">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M11 11L7.5 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </nav>
    );
  }

  // Expanded Stays Navigation
  return (
    <nav
      ref={ref}
      className={`ds-navigation ds-navigation--expanded${className ? ` ${className}` : ""}`}
      data-testid="ds-navigation"
    >
      <div className="ds-navigation__field ds-navigation__field--where">
        <span className="ds-navigation__field-label">Where</span>
        <span className="ds-navigation__field-placeholder">Search destinations</span>
      </div>
      <span className="ds-navigation__field-divider" />
      <div className="ds-navigation__field">
        <span className="ds-navigation__field-label">Check-in</span>
        <span className="ds-navigation__field-placeholder">Add dates</span>
      </div>
      <span className="ds-navigation__field-divider" />
      <div className="ds-navigation__field">
        <span className="ds-navigation__field-label">Check-out</span>
        <span className="ds-navigation__field-placeholder">Add dates</span>
      </div>
      <span className="ds-navigation__field-divider" />
      <div className="ds-navigation__field ds-navigation__field--who">
        <span className="ds-navigation__field-label">Who</span>
        <span className="ds-navigation__field-placeholder">Add guests</span>
      </div>
      <button className="ds-navigation__search-icon ds-navigation__search-icon--lg" aria-label="Search" onClick={onSearchClick} type="button">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="2"/>
          <path d="M15 15L10.5 10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </nav>
  );
});
