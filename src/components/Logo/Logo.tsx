import { forwardRef } from "react";
import "./Logo.css";
import logoSrc from "./assets/logo.png";

export interface LogoProps {
  className?: string;
}

export const Logo = forwardRef<HTMLDivElement, LogoProps>(function Logo(
  { className },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-logo${className ? ` ${className}` : ""}`}
      data-testid="ds-logo"
    >
      <img src={logoSrc} alt="Airbnb" width={102} height={32} />
    </div>
  );
});
