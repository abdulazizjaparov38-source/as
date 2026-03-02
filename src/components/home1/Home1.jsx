import './Home.css';

const Home1 = ({
  brandName = "LUXE BISTRO",
  tagline = "Where Every Bite\nTells a Story",
  heroSubtext = "Experience the finest culinary creations crafted by award-winning chefs. Every dish is a masterpiece of flavor, texture, and artistry.",
  stats = [
    { num: "15+", label: "Years Experience" },
    { num: "200+", label: "Menu Items" },
    { num: "50K+", label: "Happy Guests" },
    { num: "4.9", label: "Average Rating" },
  ],
  menuItems = [
    {  name: "Prime Ribeye", desc: "28-day dry aged, served with truffle butter and seasonal vegetables", price: "$52" },
    { name: "Lobster Bisque", desc: "Classic French bisque with fresh Maine lobster and cognac cream", price: "$28" },
    {  name: "Black Truffle Pasta", desc: "House-made tagliatelle with Italian black truffles and parmesan", price: "$34" },
    {  name: "Dark Chocolate Soufflé", desc: "Warm French soufflé with vanilla bean ice cream", price: "$16" },
  ],
  featuredDish = {
  
    badge: "Chef's Signature",
    title: "The Perfect Prime Rib",
    desc: "Our signature prime rib is slow-roasted for 6 hours with a blend of 12 herbs and spices, then finished in our custom wood-fired oven for a crust that gives way to the most tender, flavorful meat you've ever tasted.",
    price: "$64"
  },
  testimonials = [
    { text: "Absolutely extraordinary dining experience. Every element of the meal was perfection.", author: "Elena R.", role: "Food Critic, The Times", initial: "E" },
    { text: "The prime rib here is unlike anything I've had anywhere else in the country. Simply breathtaking.", author: "Marcus T.", role: "Michelin Guide Reviewer", initial: "M" },
    { text: "An unforgettable evening. The service, ambiance and food all came together in perfect harmony.", author: "Sophie L.", role: "Lifestyle Blogger", initial: "S" },
  ]
}) => {
  const lines = tagline.split('\n');

  return (
    <div className="h1-root">
      <nav className="h1-nav">
        <div className="h1-logo">{brandName}</div>
        <ul className="h1-nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Events</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
        <button className="h1-nav-btn">Reserve Table</button>
      </nav>

      <section className="h1-hero">
        <div className="h1-hero-content">
          <span className="h1-hero-tag">✦ Fine Dining Experience ✦</span>
          <h1>
            {lines[0]}<br /><span>{lines[1]}</span>
          </h1>
          <p>{heroSubtext}</p>
          <div className="h1-hero-btns">
            <button className="h1-btn-primary">View Our Menu</button>
            <button className="h1-btn-outline">Make a Reservation</button>
          </div>
        </div>
        <div className="h1-hero-img">{featuredDish.emoji}</div>
      </section>

      {/* STATS */}
      <div className="h1-stats">
        {stats.map((s, i) => (
          <div className="h1-stat" key={i}>
            <div className="h1-stat-num">{s.num}</div>
            <div className="h1-stat-label">{s.label}</div>
          </div>
        ))}
      </div>


      <section className="h1-menu">
        <div className="h1-section-header">
          <span className="h1-section-tag">✦ Our Specialties ✦</span>
          <h2>Culinary Masterpieces</h2>
        </div>
        <div className="h1-menu-grid">
          {menuItems.map((item, i) => (
            <div className="h1-menu-card" key={i}>
              <span className="h1-menu-emoji">{item.emoji}</span>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
              <span className="h1-menu-price">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="h1-featured">
        <div className="h1-featured-grid">
          <div className="h1-featured-content">
            <span className="h1-featured-badge">{featuredDish.badge}</span>
            <h2>{featuredDish.title}</h2>
            <p>{featuredDish.desc}</p>
            <p style={{color: '#ff4632', fontSize: 28, fontWeight: 700, marginBottom: 24}}>{featuredDish.price}</p>
            <button className="h1-btn-primary">Order Now</button>
          </div>
          <div className="h1-featured-image">{featuredDish.emoji}</div>
        </div>
      </section>

      <section className="h1-testimonials">
        <div className="h1-section-header">
          <span className="h1-section-tag">✦ What People Say ✦</span>
          <h2>Guest Experiences</h2>
        </div>
        <div className="h1-test-grid">
          {testimonials.map((t, i) => (
            <div className="h1-test-card" key={i}>
              <div className="h1-stars">★★★★★</div>
              <p>"{t.text}"</p>
              <div className="h1-test-author">
                <div className="h1-avatar">{t.initial}</div>
                <div>
                  <div className="h1-author-name">{t.author}</div>
                  <div className="h1-author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="h1-footer">
        <div className="h1-footer-logo">{brandName}</div>
        <p>© 2024 {brandName}. All rights reserved.</p>
        <p>123 Gourmet Street, New York, NY 10001</p>
      </footer>
    </div>
  );
};

export default Home1;