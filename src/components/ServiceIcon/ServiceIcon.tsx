import { forwardRef } from "react";
import "./ServiceIcon.css";
import allIcon from "./assets/all.svg";
import servicesIcon from "./assets/services.svg";
import homesIcon from "./assets/homes.svg";
import experiencesIcon from "./assets/experiences.svg";
import hotelsIcon from "./assets/hotels.svg";

export type ServiceIconVariant = "all" | "homes" | "hotels" | "experiences" | "services";

export interface ServiceIconProps {
  variant: ServiceIconVariant;
  className?: string;
}

const icons: Record<ServiceIconVariant, string> = {
  all: allIcon,
  services: servicesIcon,
  homes: homesIcon,
  experiences: experiencesIcon,
  hotels: hotelsIcon,
};

export const ServiceIcon = forwardRef<HTMLDivElement, ServiceIconProps>(function ServiceIcon(
  { variant, className },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-service-icon ds-service-icon--${variant}${className ? ` ${className}` : ""}`}
      data-testid="ds-service-icon"
      role="img"
      aria-label={variant}
    >
      <img src={icons[variant]} alt="" width={80} height={80} />
    </div>
  );
});
