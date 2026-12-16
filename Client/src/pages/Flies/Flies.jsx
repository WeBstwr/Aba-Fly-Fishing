import { Link } from "react-router-dom";
import "./flies.css";
import { flyById } from "../../data/catalogue.js";
import { formatPrice } from "../../cartStore/useCartStore.jsx";

// The flies shown on the /Flies landing page. To change them, swap in another
// fly's `id` from src/data and the category page it belongs to.
const featured = [
  {
    id: "nymph-1",
    category: "Nymphs",
    tagline: "Below the surface",
    blurb:
      "Our go-to nymph for drifting low and slow, right where trout feed most of the day.",
  },
  {
    id: "dry-1",
    category: "Dry",
    tagline: "On top of the water",
    blurb:
      "Floats high on the surface film. Tie it on when you see fish rising.",
  },
];

// Shown at /Flies before a category is picked; FliesLayout draws the menu.
const Flies = () => {
  return (
    <div className="flies-intro">
      <p className="flies-intro-eyebrow">Welcome to the fly box</p>
      <h2>Tied by hand, made for the water</h2>
      <p className="flies-intro-lead">
        Every fly at Aba-Fly-Fishing is tied one at a time. Here are two of our
        favourites this season. Pick one to see the rest of its category, or
        choose a category from the menu.
      </p>

      <div className="flies-intro-cards">
        {featured.map(({ id, category, tagline, blurb }) => {
          const fly = flyById[id];
          if (!fly) return null;
          return (
            <Link
              key={id}
              to={`/Flies/${category}`}
              className="flies-intro-card"
            >
              <span className="flies-intro-badge">Featured</span>
              <img src={fly.image} alt={fly.name} />
              <span className="flies-intro-tagline">{tagline}</span>
              <h3>{fly.name}</h3>
              <p>{blurb}</p>
              <p className="flies-intro-price">{formatPrice(fly.price)}</p>
              <span className="flies-intro-cta">
                See all {category} &rarr;
              </span>
            </Link>
          );
        })}
      </div>

      <p className="flies-intro-tip">
        Not sure where to start? On a calm morning, a dry fly is hard to beat.
        When nothing is rising, go deeper with a nymph.
      </p>
    </div>
  );
};

export default Flies;
