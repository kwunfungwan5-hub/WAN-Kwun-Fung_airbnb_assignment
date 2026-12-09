import { useState } from "react";
import "./tokens/tokens.css";
import "./components/Navigation/Navigation.css";
import "./components/Category/Category.css";
import "./components/Card/Card.css";
import "./App.css";

import { Navigation } from "./components/Navigation";
import { Category } from "./components/Category";
import { Card } from "./components/Card";

import cardImage from "./components/Card/assets/card-image.png";

const sampleListings = [
  { id: 1, title: "Groveland, California", subtitle: "Yosemite National Park", dates: "Oct 23 - 28", price: "$289", rating: "4.91", isSuperhost: true, image: cardImage },
  { id: 2, title: "Yosemite National Park", subtitle: "California", dates: "Nov 5 - 10", price: "$195", rating: "4.85", isSuperhost: false, image: cardImage },
  { id: 3, title: "Lake Tahoe", subtitle: "California", dates: "Dec 12 - 17", price: "$320", rating: "4.92", isSuperhost: false, image: cardImage },
  { id: 4, title: "San Francisco", subtitle: "California", dates: "Jan 8 - 13", price: "$245", rating: "4.78", isSuperhost: false, image: cardImage },
  { id: 5, title: "Napa Valley", subtitle: "California", dates: "Feb 14 - 19", price: "$410", rating: "4.95", isSuperhost: true, image: cardImage },
  { id: 6, title: "Monterey", subtitle: "California", dates: "Mar 20 - 25", price: "$275", rating: "4.88", isSuperhost: false, image: cardImage },
];

const categories = ["All", "Homes", "Hotels", "Experiences", "Services"];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  return (
    <div className="app">
      <Navigation variant="main" />
      <main className="app__content">
        <Category
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <div className="app__listings">
          {sampleListings.map((listing) => (
            <Card
              key={listing.id}
              image={listing.image}
              title={listing.title}
              subtitle={listing.subtitle}
              dates={listing.dates}
              price={listing.price}
              rating={listing.rating}
              isSuperhost={listing.isSuperhost}
            />
          ))}
        </div>
        <div className="app__pagination" />
      </main>
      <footer className="app__footer">
        <p>© 2026 Weekend Stays</p>
      </footer>
    </div>
  );
}
