import './Home5.css';

const Home5 = ({
  brandName = "LA",
  brandAccent = "MAISON",
  heroTitle = "The Art of",
  heroTitleAccent = "Fine Cuisine",
  heroSubtext = "A symphony of flavors crafted with the world's finest ingredients, served in an atmosphere of understated elegance and impeccable service.",
  heroYears = "25",
  heroYearsLabel = "Years of Excellence",
  heroImage = "🍽️",
  features = [
    {  title: "Award-Winning Chefs", desc: "Michelin-starred culinary masters at your service" },
    {  title: "Farm to Table", desc: "Locally sourced, seasonal ingredients only" },
    {  title: "Curated Wine List", desc: "Over 500 labels from the world's finest vineyards" },
    { title: "Private Events", desc: "Bespoke dining experiences for special occasions" },
  ],
  dishes = [
    {  cat: "Seafood", name: "Lobster en Croûte", desc: "Whole Maine lobster in puff pastry, lobster bisque, caviar emulsion", price: "$68" },
    {  cat: "Meat", name: "Filet de Bœuf", desc: "Wagyu tenderloin, foie gras, Périgueux sauce, seasonal truffle", price: "$84" },
    {  cat: "Vegetarian", name: "Forest Symphony", desc: "Wild mushroom fricassee, black truffle, aged parmesan, brioche", price: "$42" },
  ],
  testimonials = [
    { text: "A transcendent dining experience that left us speechless. Every detail, every flavor was an act of culinary poetry.", author: "Isabelle M.", role: "Vogue France", initial: "I" },
    { text: "La Maison is not merely a restaurant — it is a destination for those who believe that dining is a form of high art.", author: "Theodore R.", role: "Michelin Inspector", initial: "T" },
    { text: "The sommelier's wine pairing transformed what would have been a great meal into an unforgettable journey.", author: "Camille D.", role: "Wine Enthusiast Magazine", initial: "C" },
  ],
  footerLinks = {
    "Experience": ["Our Story", "Chefs", "Wine Cellar", "Private Dining"],
    "Reservations": ["Book a Table", "Private Events", "Gift Cards", "Dress Code"],
    "Connect": ["Instagram", "Facebook", "Newsletter", "Press"],
  }
}) => {
  return (
    <div className="h5-root">

      <nav className="h5-nav">
        <div className="h5-logo">{brandName} <em>{brandAccent}</em></div>
        <ul className="h5-nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">Experience</a></li>
          <li><a href="#">Wine</a></li>
          <li><a href="#">Events</a></li>
        </ul>
        <button className="h5-reserve-btn">Reserve a Table</button>
      </nav>


      <section className="h5-hero">
        <div className="h5-hero-left">
          <div className="h5-hero-line"><span>Est. 1999 · New York</span></div>
          <h1>
            {heroTitle}<br />
            <em>{heroTitleAccent}</em>
          </h1>
          <p>{heroSubtext}</p>
          <div className="h5-hero-btns">
            <button className="h5-btn-dark">View Our Menu</button>
            <button className="h5-btn-ghost">Reserve Tonight</button>
          </div>
        </div>
        <div className="h5-hero-right">
          <div className="h5-hero-img">{heroImage}</div>
          <div className="h5-hero-badge">
            <div className="h5-badge-num">{heroYears}</div>
            <div className="h5-badge-text">{heroYearsLabel}</div>
          </div>
        </div>
      </section>

  
      <div className="h5-features">
        {features.map((f, i) => (
          <div className="h5-feature" key={i}>
            <span className="h5-feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>


      <section className="h5-menu">
        <div className="h5-menu-header">
          <div className="h5-menu-header-left">
            <div className="h5-divider" />
            <h2>Our <em>Signature</em> Dishes</h2>
          </div>
          <button className="h5-see-all">View Full Menu →</button>
        </div>
        <div className="h5-menu-grid">
          {dishes.map((dish, i) => (
            <div className="h5-dish-card" key={i}>
              <div className="h5-dish-img">{dish.emoji}</div>
              <div className="h5-dish-info">
                <div className="h5-dish-category">{dish.cat}</div>
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
                <div className="h5-dish-footer">
                  <span className="h5-dish-price">{dish.price}</span>
                  <button className="h5-order-btn">Order</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h5-testimonials">
        <div className="h5-section-tag">What Critics Say</div>
        <h2>Press <em>Reviews</em></h2>
        <div className="h5-test-grid">
          {testimonials.map((t, i) => (
            <div className="h5-test-card" key={i}>
              <span className="h5-quote">"</span>
              <p>{t.text}</p>
              <div className="h5-author">
                <div className="h5-author-dot">{t.initial}</div>
                <div>
                  <div className="h5-author-name">{t.author}</div>
                  <div className="h5-author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
\
      <footer className="h5-footer">
        <div>
          <div className="h5-footer-logo">{brandName} <em>{brandAccent}</em></div>
          <p>Where every evening becomes a cherished memory and every meal a work of art. Join us for an experience that transcends the ordinary.</p>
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

export default Home5;