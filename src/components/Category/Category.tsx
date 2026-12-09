import { forwardRef } from "react";
import "./Category.css";

export interface CategoryProps {
  categories: string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  className?: string;
}

export const Category = forwardRef<HTMLDivElement, CategoryProps>(function Category(
  { categories, selectedCategory, onCategoryChange, className },
  ref,
) {
  const handleClick = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  return (
    <div
      ref={ref}
      className={`ds-category${className ? ` ${className}` : ""}`}
      data-testid="ds-category"
    >
      {categories.map((category) => (
        <button
          key={category}
          className={`ds-category__chip${category === selectedCategory ? " ds-category__chip--active" : ""}`}
          onClick={() => handleClick(category)}
          type="button"
          aria-pressed={category === selectedCategory}
        >
          {category}
        </button>
      ))}
    </div>
  );
});
