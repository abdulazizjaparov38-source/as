import './Home2.css';

const Home2 = ({
  brandName = "BURGER",
  brandAccent = "WORLD",
  heroTitle = "TASTE THE",
  heroTitleAccent = "LEGEND",
  heroBadge = " 50% OFF First Order",
  heroSubtext = "Freshly made burgers, crispy fries, and ice-cold shakes delivered to your door in 30 minutes. No compromises on taste.",
  categories = [
    {  name: "Burgers", count: "24 items" },
    {  name: "Pizza", count: "18 items" },
    { name: "Tacos", count: "12 items" },
    { name: "Fries", count: "8 items" },
    { name: "Drinks", count: "20 items" },
    {  name: "Desserts", count: "15 items" },
  ],
  popularItems = [
    {  badge: "Best Seller", name: "Double Smash Burger", desc: "Two smashed beef patties, cheddar cheese, special sauce, pickles", price: "$13.99" },
    {  badge: "New", name: "Loaded Cheese Taco", desc: "Crispy shell, seasoned beef, guacamole, pico de gallo, sour cream", price: "$9.99" },
    {  badge: "Hot Deal", name: "BBQ Meat Feast Pizza", desc: "Slow-cooked BBQ chicken, beef pepperoni, crispy bacon, mozzarella", price: "$18.99" },
  ],
  dealTitle = "WEEKEND SPECIAL",
  dealSubtext = "Get any burger + fries + drink for just $15.99. Only available Friday to Sunday!",
  dealEmoji = "",
  footerLinks = {
    "Company": ["About Us", "Careers", "Press", "Blog"],
    "Support": ["Contact", "FAQ", "Track Order", "Returns"],
    "Follow Us": ["Instagram", "Facebook", "Twitter", "TikTok"],
  }
}) => {
  return (
    <div className="h2-root">
      <nav className="h2-nav">
        <div className="h2-logo">{brandName}<span>{brandAccent}</span></div>
        <ul className="h2-nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">Deals</a></li>
          <li><a href="#">Locations</a></li>
          <li><a href="#">Track Order</a></li>
        </ul>
        <div className="h2-nav-right">
          <button className="h2-cart-btn">🛒 Cart (0)</button>
          <button className="h2-order-btn">Order Now</button>
        </div>
      </nav>

      <section className="h2-hero">
        <div className="h2-hero-content">
          <div className="h2-promo-badge">{heroBadge}</div>
          <h1>
            {heroTitle}<br />
            <span>{heroTitleAccent}</span>
          </h1>
          <p>{heroSubtext}</p>
          <div className="h2-hero-btns">
            <button className="h2-btn-white">Order Now 🚀</button>
            <button className="h2-btn-trans">View Menu</button>
          </div>
        </div>
        <div className="h2-hero-img">{dealEmoji}</div>
      </section>

      <section className="h2-categories">
        <h2 className="h2-section-title">Explore <span>Categories</span></h2>
        <p className="h2-section-sub">Find your favorite food from our wide selection of categories</p>
        <div className="h2-cat-grid">
          {categories.map((cat, i) => (
            <div className={`h2-cat-item${i === 0 ? ' active' : ''}`} key={i}>
              <span className="h2-cat-icon">{cat.icon}</span>
              <div className="h2-cat-name">{cat.name}</div>
              <div className="h2-cat-count">{cat.count}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="h2-popular">
        <h2 className="h2-section-title">Popular <span>Items</span></h2>
        <p className="h2-section-sub">Our most loved dishes by thousands of happy customers</p>
        <div className="h2-popular-grid">
          {popularItems.map((item, i) => (
            <div className="h2-food-card" key={i}>
              <div className="h2-food-img">
                {item.emoji}
                <span className="h2-food-badge">{item.badge}</span>
              </div>
              <div className="h2-food-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="h2-food-footer">
                  <span className="h2-price">{item.price}</span>
                  <button className="h2-add-btn">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h2-deal">
        <div className="h2-deal-content">
          <h2>{dealTitle}</h2>
          <p>{dealSubtext}</p>
          <button className="h2-deal-btn">Grab the Deal →</button>
        </div>
        <div className="h2-deal-emoji">{dealEmoji}</div>
      </div>

      <footer className="h2-footer">
        <div>
          <div className="h2-footer-logo">{brandName}<span>{brandAccent}</span></div>
          <p>The best fast food experience, delivered right to your door. Fresh ingredients, bold flavors, unbeatable prices.</p>
        </div>
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4>{heading}</h4>
            <ul>
              {links.map(link => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </footer>
    </div>
  );
};

export default Home2;