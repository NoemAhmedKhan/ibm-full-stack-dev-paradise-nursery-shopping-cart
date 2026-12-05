import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const CATEGORIES = [
  {
    name: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        cost: 18,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Spider Plant",
        cost: 14,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Peace Lily",
        cost: 22,
        image: "https://images.unsplash.com/photo-1593691384433-9b0c2e0a5d2a?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Boston Fern",
        cost: 16,
        image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Areca Palm",
        cost: 28,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Rubber Plant",
        cost: 24,
        image: "https://images.unsplash.com/photo-1614594895304-fe7116ac3b22?auto=format&fit=crop&w=500&q=80",
      },
    ],
  },
  {
    name: "Low Maintenance Favorites",
    plants: [
      {
        name: "ZZ Plant",
        cost: 25,
        image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Pothos Golden",
        cost: 15,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Cast Iron Plant",
        cost: 26,
        image: "https://images.unsplash.com/photo-1509423350716-9f20460e6fe8?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Chinese Evergreen",
        cost: 21,
        image: "https://images.unsplash.com/photo-1587334274328-64186a80a94f?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Dracaena Marginata",
        cost: 27,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Heartleaf Philodendron",
        cost: 17,
        image: "https://images.unsplash.com/photo-1525498128493-380dc1990a17?auto=format&fit=crop&w=500&q=80",
      },
    ],
  },
  {
    name: "Statement & Foliage Plants",
    plants: [
      {
        name: "Monstera Deliciosa",
        cost: 32,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Fiddle Leaf Fig",
        cost: 36,
        image: "https://images.unsplash.com/photo-1597696929736-666e52444f72?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Calathea Orbifolia",
        cost: 29,
        image: "https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Aloe Vera",
        cost: 13,
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Bird of Paradise",
        cost: 38,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80",
      },
      {
        name: "Peperomia Obtusifolia",
        cost: 16,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80",
      },
    ],
  },
];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  return (
    <div>
      <nav className="navbar">
        <div>Paradise Nursery</div>
        <div className="nav-links">
          <button className="nav-btn" onClick={() => onNavigate("home")}>
            Home
          </button>
          <button className="nav-btn" onClick={() => onNavigate("plants")}>
            Plants
          </button>
          <button className="nav-btn" onClick={() => onNavigate("cart")}>
            Cart ({totalItems})
          </button>
        </div>
      </nav>

      <main className="catalog-page">
        {CATEGORIES.map((category) => (
          <section key={category.name} className="category-section">
            <h2>{category.name}</h2>
            <div className="plant-grid">
              {category.plants.map((plant) => {
                const added = isInCart(plant.name);
                return (
                  <div key={plant.name} className="plant-card">
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="plant-price">${plant.cost}</p>
                    <button
                      className="add-btn"
                      disabled={added}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {added ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;