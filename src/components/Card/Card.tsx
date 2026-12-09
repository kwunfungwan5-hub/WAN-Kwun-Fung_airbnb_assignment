import { forwardRef, useState } from "react";
import "./Card.css";
import dotsIcon from "./assets/dots.svg";
import starIcon from "./assets/star.svg";

export interface CardProps {
  image: string;
  title: string;
  subtitle?: string;
  dates?: string;
  price: string;
  originalPrice?: string;
  rating?: string;
  isSuperhost?: boolean;
  isFavorite?: boolean;
  onFavoriteClick?: (isFavorite: boolean) => void;
  className?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { image, title, subtitle, dates, price, originalPrice, rating, isSuperhost = false, isFavorite: controlledFavorite, onFavoriteClick, className },
  ref,
) {
  const [internalFavorite, setInternalFavorite] = useState(false);
  const [isShining, setIsShining] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  const isFavorite = controlledFavorite !== undefined ? controlledFavorite : internalFavorite;
  const isDiscount = originalPrice !== undefined;

  const handleHeartClick = () => {
    const newFavorite = !isFavorite;

    // Show outline flash before filling
    if (newFavorite) {
      setIsFlashing(true);
      setTimeout(() => {
        setIsFlashing(false);
        setInternalFavorite(newFavorite);
        onFavoriteClick?.(newFavorite);
        setIsShining(true);
        setTimeout(() => setIsShining(false), 500);
      }, 150);
    } else {
      setInternalFavorite(newFavorite);
      onFavoriteClick?.(newFavorite);
    }
  };

  return (
    <div
      ref={ref}
      className={`ds-card${isDiscount ? " ds-card--discount" : ""}${className ? ` ${className}` : ""}`}
      data-testid="ds-card"
    >
      <div className="ds-card__image-section">
        <img src={image} alt="" className="ds-card__image" />
        <button
          className={`ds-card__heart${isFavorite && !isFlashing ? " ds-card__heart--active" : ""}${isShining ? " ds-card__heart--shine" : ""}${isFlashing ? " ds-card__heart--flash" : ""}`}
          aria-label="Add to favorites"
          type="button"
          onClick={handleHeartClick}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="#213338" fillOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="white"/>
          </svg>
        </button>
        <div className="ds-card__dots">
          <img src={dotsIcon} alt="" width={52} height={8} />
        </div>
        {rating && (
          <div className="ds-card__rating">
            <img src={starIcon} alt="" width={16} height={16} />
            <span>{rating}</span>
          </div>
        )}
      </div>
      {isSuperhost && (
        <div className="ds-card__badge">Superhost</div>
      )}
      <div className="ds-card__content">
        <div className="ds-card__info">
          <h3 className="ds-card__title">{title}</h3>
          {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
        </div>
        <div className="ds-card__details">
          {dates && <p className="ds-card__dates">{dates}</p>}
          {isDiscount ? (
            <div className="ds-card__price-section">
              <span className="ds-card__original-price">{originalPrice}</span>
              <span className="ds-card__discount-price">{price}</span>
            </div>
          ) : (
            <p className="ds-card__price">{price}</p>
          )}
        </div>
      </div>
    </div>
  );
});
