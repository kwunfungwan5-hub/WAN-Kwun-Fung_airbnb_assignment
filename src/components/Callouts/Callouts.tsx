import { forwardRef } from "react";
import "./Callouts.css";

export interface CalloutsProps {
  image: string;
  status: string;
  propertyName: string;
  reservationCode: string;
  className?: string;
}

export const Callouts = forwardRef<HTMLDivElement, CalloutsProps>(function Callouts(
  { image, status, propertyName, reservationCode, className },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-callouts${className ? ` ${className}` : ""}`}
      data-testid="ds-callouts"
    >
      <div className="ds-callouts__inner">
        <div className="ds-callouts__image-section">
          <img src={image} alt="" className="ds-callouts__image" />
        </div>
        <div className="ds-callouts__content">
          <p className="ds-callouts__status">{status}</p>
          <div className="ds-callouts__details">
            <p className="ds-callouts__property">{propertyName}</p>
            <p className="ds-callouts__code">
              Reservation code:
              <br />
              {reservationCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
