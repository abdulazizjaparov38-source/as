import { useState } from "react";
import "./Home2.css";

const categories = [
  { emoji: "🍕", name: "Pizza" }, { emoji: "🍔", name: "Burger" },
  { emoji: "🍗", name: "Chicken" }, { emoji: "🌮", name: "Tacos" },
  { emoji: "🍜", name: "Noodles" }, { emoji: "🥗", name: "Salad" },
  { emoji: "🍰", name: "Dessert" }, { emoji: "🥤", name: "Drinks" },
];
const promos = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600", tag: "-20% OFF", tagClass: "", title: "Classic Pizza" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600", tag: "Flat $4", tagClass: "y", title: "Fries Combo" },
  { img: "https://images.unsplash.com/photo-1536489885071-87983c3e2859?w=600", tag: "HOT 🌶", tagClass: "", title: "BUBBA Burger" },
];
const bestSelling = [
  { img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", badge: "HOT", cls: "", name: "BBQ Chicken Pizza", price: "$13.99", stars: "★★★★★" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", badge: "NEW", cls: "g", name: "Smash Burger Deluxe", price: "$11.99", stars: "★★★★☆" },
  { img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=400", badge: "HOT", cls: "", name: "Roast Chicken Platter", price: "$16.99", stars: "★★★★★" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400", badge: "", cls: "", name: "Loaded Fries Basket", price: "$6.99", stars: "★★★★☆" },
];
const featured = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300", name: "Margherita Classic", price: "$12.99" },
  { img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=300", name: "Pepperoni Feast", price: "$14.99" },
  { img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300", name: "Spicy Hot Dog", price: "$7.99" },
  { img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300", name: "Double Stack Burger", price: "$15.99" },
];
const blogs = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", tag: "RECIPE", title: "How to Make the Perfect Wood-Fired Pizza at Home", date: "March 1, 2026 · 5 min read" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", tag: "TIPS", title: "5 Secrets to a Juicier, Better Homemade Burger", date: "February 22, 2026 · 4 min read" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500", tag: "HEALTH", title: "Eating Delicious Doesn't Mean Eating Unhealthy", date: "February 14, 2026 · 3 min read" },
];

export default function Home2() {
  const [activeCat, setActiveCat] = useState(0);
  return (
    <div className="h2-wrap">

      <section className="h2-hero">
        <div className="h2-hero-left">
          <div className="h2-tag-pink"> FREE DELIVERY TODAY</div>
          <h1>Enjoy Our<br /><span>Delicious</span><br />Meal</h1>
          <p>Fresh ingredients, bold flavors and fast delivery straight to your door.</p>
          <div className="h2-hero-btns">
            <button className="h2-btn-pink">Order Now</button>
            <button className="h2-btn-ghost">View Menu</button>
          </div>
          <div className="h2-hero-stats">
            <div><strong>500+</strong><span>Menu Items</span></div>
            <div><strong>4.9</strong><span>Rating</span></div>
            <div><strong>30min</strong><span>Delivery</span></div>
          </div>
        </div>
        <div className="h2-hero-img" />
      </section>

      <section className="h2-cats">
        <div className="h2-sec-label">BROWSE BY</div>
        <div className="h2-sec-title">Our Categories</div>
        <div className="h2-cat-row">
          {categories.map((c, i) => (
            <div key={i} className={`h2-cat-item${activeCat === i ? " active" : ""}`} onClick={() => setActiveCat(i)}>
              <div className="h2-cat-emoji">{c.emoji}</div>
              <div className="h2-cat-name">{c.name}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="h2-promo">
        {promos.map((p, i) => (
          <div key={i} className="h2-promo-card" style={{ backgroundImage: `url('${p.img}')` }}>
            <div className="h2-promo-info">
              <span className={`h2-pc-tag ${p.tagClass}`}>{p.tag}</span>
              <h4>{p.title}</h4>
            </div>
          </div>
        ))}
      </div>

      <section className="h2-best">
        <div className="h2-sec-hdr">
          <div><div className="h2-sec-label">TOP PICKS</div><div className="h2-sec-title" style={{ marginBottom: 0 }}>Best Selling</div></div>
          <button className="h2-see-all">See All →</button>
        </div>
        <div className="h2-sell-grid">
          {bestSelling.map((item, i) => (
            <div className="h2-sell-card" key={i}>
              <div className="h2-sell-img" style={{ backgroundImage: `url('${item.img}')` }}>
                {item.badge && <span className={`h2-badge ${item.cls}`}>{item.badge}</span>}
              </div>
              <div className="h2-sell-info">
                <h4>{item.name}</h4>
                <div className="h2-sell-meta">
                  <span className="h2-sell-price">{item.price}</span>
                  <span className="h2-sell-stars">{item.stars}</span>
                  <button className="h2-add-btn">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

 
      <section className="h2-special">
        <div className="h2-special-img" />
        <div>
          <div className="h2-badge-y">⚡ SPECIAL OFFER TODAY</div>
          <h2>Juicy Handmade<br />Burger For You</h2>
          <p>Our signature handcrafted burger made fresh with premium beef patty, crispy lettuce and our secret house sauce.</p>
          <div className="h2-big-price">$8.99 <small>$14.99</small></div>
          <button className="h2-btn-pink">Add to Cart 🛒</button>
        </div>
      </section>

      <section className="h2-couple">
        <div className="h2-couple-img" />
        <div>
          <div className="h2-tag-p">HEALTHY & FRESH</div>
          <h2>Taste the Happiness<br />With Every Bite</h2>
          <p>We believe food is more than fuel — it's joy, connection, and memory. Every dish prepared fresh daily.</p>
          <div className="h2-features">
            <div className="h2-fi"><div className="h2-dot" /> Fresh ingredients, zero preservatives</div>
            <div className="h2-fi"><div className="h2-dot" /> Delivery in under 30 minutes</div>
            <div className="h2-fi"><div className="h2-dot" /> Customizable meals for every diet</div>
          </div>
          <button className="h2-btn-pink">Learn More</button>
        </div>
      </section>

      <section className="h2-feat">
        <div className="h2-sec-hdr">
          <div><div className="h2-sec-label">HANDPICKED</div><div className="h2-sec-title" style={{ marginBottom: 0 }}>Featured Products</div></div>
          <button className="h2-see-all">See All →</button>
        </div>
        <div className="h2-feat-grid">
          {featured.map((f, i) => (
            <div className="h2-feat-card" key={i}>
              <div className="h2-feat-img" style={{ backgroundImage: `url('${f.img}')` }} />
              <h4>{f.name}</h4>
              <div className="h2-feat-price">{f.price}</div>
              <button className="h2-feat-btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <section className="h2-blog">
        <div className="h2-sec-hdr">
          <div><div className="h2-sec-label">LATEST</div><div className="h2-sec-title" style={{ marginBottom: 0 }}>News & Recipes</div></div>
          <button className="h2-see-all">See All →</button>
        </div>
        <div className="h2-blog-grid">
          {blogs.map((b, i) => (
            <div className="h2-blog-card" key={i}>
              <div className="h2-blog-img" style={{ backgroundImage: `url('${b.img}')` }} />
              <div className="h2-blog-info">
                <span className="h2-blog-tag">{b.tag}</span>
                <h4>{b.title}</h4>
                <div className="h2-blog-date">{b.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="h2-footer">
        <div className="h2-footer-grid">
          <div className="h2-fc"><div className="h2-flogo">🍔 FoodDay</div><p>Fresh, fast, and delicious. Delivered in 30 minutes.</p></div>
          <div className="h2-fc"><h4>Food</h4><ul><li>Pizza</li><li>Burgers</li><li>Chicken</li><li>Desserts</li></ul></div>
          <div className="h2-fc"><h4>More</h4><ul><li>About Us</li><li>Blog</li><li>Careers</li><li>Contact</li></ul></div>
          <div className="h2-fc"><h4>Follow Us</h4><p>@foodday · Instagram · Facebook · TikTok</p></div>
        </div>
        <div className="h2-footer-bottom">© 2026 FoodDay. All rights reserved.</div>
      </footer>
    </div>
  );
}