import { forwardRef } from "react";
import "./LeftRight.css";
import leftIcon from "./assets/left.svg";
import rightIcon from "./assets/right.svg";

export interface LeftRightProps {
  onLeftClick?: () => void;
  onRightClick?: () => void;
  leftDisabled?: boolean;
  rightDisabled?: boolean;
  className?: string;
}

export const LeftRight = forwardRef<HTMLDivElement, LeftRightProps>(function LeftRight(
  { onLeftClick, onRightClick, leftDisabled = false, rightDisabled = false, className },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-left-right${className ? ` ${className}` : ""}`}
      data-testid="ds-left-right"
    >
      <button
        className={`ds-left-right__button ds-left-right__button--left${leftDisabled ? " ds-left-right__button--disabled" : ""}`}
        onClick={onLeftClick}
        disabled={leftDisabled}
        aria-label="Previous"
        type="button"
      >
        <img src={leftIcon} alt="" width={32} height={32} />
      </button>

      <button
        className={`ds-left-right__button ds-left-right__button--right${rightDisabled ? " ds-left-right__button--disabled" : ""}`}
        onClick={onRightClick}
        disabled={rightDisabled}
        aria-label="Next"
        type="button"
      >
        <img src={rightIcon} alt="" width={32} height={32} />
      </button>
    </div>
  );
});
