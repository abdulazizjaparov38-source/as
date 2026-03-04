import "./Home3.css";

const strip = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", label: "Pizza" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", label: "Burger" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400", label: "Fries" },
  { img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=400", label: "Chicken" },
  { img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=400", label: "Special" },
];
const goods = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", badge: "Fresh Special", name: "Fresh Special Pizza", stars: "★★★★★", price: "$13.99" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500", badge: "Tomato Sauce", name: "Tomato Crispy Fries", stars: "★★★★☆", price: "$6.99" },
  { img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=500", badge: "Marinated", name: "Fresh Marinated Skewer", stars: "★★★★★", price: "$18.99" },
];
const features = [
  { icon: "🚀", title: "Fast Delivery", desc: "Your order in 30 minutes or less" },
  { icon: "🌿", title: "Fresh Ingredients", desc: "Locally sourced, zero preservatives" },
  { icon: "💰", title: "Best Value", desc: "Premium quality at great prices" },
  { icon: "⭐", title: "Top Rated", desc: "4.9★ by 10,000+ customers" },
];
const freshItems = [
  { img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", name: "BBQ Pizza", price: "$13.99", stars: "★★★★★" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", name: "Smash Burger", price: "$11.99", stars: "★★★★☆" },
  { img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=400", name: "Roast Chicken", price: "$16.99", stars: "★★★★★" },
  { img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400", name: "Hot Dog Deluxe", price: "$7.99", stars: "★★★★☆" },
];
const trendSmall = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300", name: "Wood-Fire Margherita", price: "$12.99" },
  { img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300", name: "BBQ Chicken Pizza", price: "$13.99" },
  { img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=300", name: "Crispy Roast Chicken", price: "$16.99" },
];
const testimonials = [
  {  text: "Absolutely the best burger I've ever had. The beef patty was perfectly cooked and the sauce was incredible.", name: "Sarah M.", role: "Regular Customer", emoji: "👩" },
  {  text: "Fast delivery, fresh ingredients, and the pizza crust is just perfect. I order every single week!", name: "James K.", role: "Food Blogger", emoji: "👨" },
  {  text: "Great portions, amazing flavors. The BBQ chicken pizza is my go-to. Highly recommend!", name: "Priya T.", role: "Verified Customer", emoji: "👩" },
];
const blogs = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", cat: "RECIPE", title: "How to Recreate Our Famous Pizza at Home", date: "March 2, 2026 · 6 min read" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", cat: "STORY", title: "The Story Behind Our Legendary Burger Recipe", date: "February 28, 2026 · 4 min read" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500", cat: "TIPS", title: "Top 5 Fries Seasoning Hacks You Need to Try", date: "February 20, 2026 · 3 min read" },
];

export default function Home3() {
  return (
    <div className="h3-wrap">
      <section className="h3-hero">
        <div>
          <div style={{ background: "#e63329", color: "#fff", display: "inline-block", padding: "4px 14px", fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 16, borderRadius: 2 }}>🔥 BEST SELLER</div>
          <h1>GRILLED<br />BEEF<br /><span>BURGER</span></h1>
          <p>Handcrafted with 100% premium beef, smoked cheddar, caramelized onions and our legendary secret sauce.</p>
          <div className="h3-hero-btns">
            <button className="h3-btn-red">Order Now</button>
            <button className="h3-btn-outline">View Menu</button>
          </div>
        </div>
        <div className="h3-hero-img" />
      </section>

      <div className="h3-strip">
        {strip.map((s, i) => (
          <div key={i} className="h3-strip-item" style={{ backgroundImage: `url('${s.img}')` }}>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <section className="h3-goods">
        <div className="h3-goods-title">Featured Goods</div>
        <div className="h3-goods-sub">Fresh daily picks selected by our chefs</div>
        <div className="h3-goods-grid">
          {goods.map((g, i) => (
            <div className="h3-good-card" key={i}>
              <div className="h3-good-img" style={{ backgroundImage: `url('${g.img}')` }}>
                <span className="h3-g-badge">{g.badge}</span>
              </div>
              <div className="h3-good-info">
                <div><h4>{g.name}</h4><div className="h3-g-stars">{g.stars}</div></div>
                <div className="h3-g-price">{g.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h3-features">
        {features.map((f, i) => (
          <div className="h3-feat-item" key={i}>
            <div className="h3-feat-icon">{f.icon}</div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <section className="h3-fresh">
        <div className="h3-fresh-title">Keep Fresh Products</div>
        <div className="h3-fresh-grid">
          {freshItems.map((f, i) => (
            <div className="h3-fresh-card" key={i}>
              <div className="h3-fresh-img" style={{ backgroundImage: `url('${f.img}')` }} />
              <div className="h3-fresh-info">
                <h4>{f.name}</h4>
                <div className="h3-fc-add">
                  <div><div className="h3-fcp">{f.price}</div><div className="h3-fcr">{f.stars}</div></div>
                  <button className="h3-fc-btn">+ Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h3-why">
        <div className="h3-why-img" />
        <div>
          <div className="h3-wt">👨‍🍳 WHO WE ARE</div>
          <h2>We Are What<br />We Eat — So We<br />Make It Count</h2>
          <p>Our chefs have over 20 years of combined experience crafting dishes that blend tradition with innovation.</p>
          <ul className="h3-why-points">
            <li>Handpicked ingredients from local farms</li>
            <li>Trained chefs with international experience</li>
            <li>Eco-friendly packaging, zero food waste</li>
            <li>Customizable for all dietary needs</li>
          </ul>
          <button className="h3-btn-red">Our Story</button>
        </div>
      </section>

      <section className="h3-trending">
        <div className="h3-trending-title">Top Trending</div>
        <div className="h3-trend-layout">
          <div className="h3-trend-big">
            <div className="h3-tbi" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700')` }} />
            <div className="h3-tbinfo"><h4>Classic Smash Double Burger</h4><div className="h3-tbp">$14.99</div></div>
          </div>
          <div className="h3-trend-small">
            {trendSmall.map((t, i) => (
              <div className="h3-tsmall" key={i}>
                <div className="h3-tsi" style={{ backgroundImage: `url('${t.img}')` }} />
                <div className="h3-tsinfo"><h4>{t.name}</h4><div className="h3-tsp">{t.price}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h3-testi">
        <h2>What Our Customers Say</h2>
        <div className="h3-testi-cards">
          {testimonials.map((t, i) => (
            <div className="h3-testi-card" key={i}>
              <div className="h3-testi-stars">{t.stars}</div>
              <p>{t.text}</p>
              <div className="h3-testi-author">
                <div className="h3-avatar">{t.emoji}</div>
                <div><div className="h3-aname">{t.name}</div><div className="h3-arole">{t.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h3-rating">
        <div>
          <div className="h3-big-rating">4.9<small>/5</small></div>
          <div className="h3-stars-big">★★★★★</div>
        </div>
        <div className="h3-rating-text">
          <h3>Trusted by Over 10,000 Customers</h3>
          <p>Our customers keep coming back for freshness, flavor, and fast service.</p>
        </div>
      </section>

      <section className="h3-blog">
        <div className="h3-blog-title">From Our Blog</div>
        <div className="h3-blog-grid">
          {blogs.map((b, i) => (
            <div className="h3-blog-card" key={i}>
              <div className="h3-blog-img" style={{ backgroundImage: `url('${b.img}')` }} />
              <div className="h3-blog-info">
                <div className="h3-blog-cat">{b.cat}</div>
                <h4>{b.title}</h4>
                <div className="h3-blog-date">{b.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="h3-footer">
        <div className="h3-footer-grid">
          <div className="h3-fc"><div className="h3-flogo">🍔 GrillYard</div><p>Premium grilled food made fresh every day.</p></div>
          <div className="h3-fc"><h4>Menu</h4><ul><li>Burgers</li><li>Pizza</li><li>Chicken</li><li>Sides</li></ul></div>
          <div className="h3-fc"><h4>Company</h4><ul><li>About</li><li>Blog</li><li>Careers</li><li>Contact</li></ul></div>
          <div className="h3-fc"><h4>Contact</h4><p>📍 123 Food Street<br />📞 +1 800 GRILL<br />📧 hello@grillyard.com</p></div>
        </div>
        <div className="h3-footer-bottom">© 2026 GrillYard. All rights reserved.</div>
      </footer>
    </div>
  );
}