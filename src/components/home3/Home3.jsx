import './Home3.css';

const Home3 = ({
  brandName = "KINGS",
  brandAccent = "BURGER",
  heroTitle = "BUILT FOR",
  heroTitleAccent = "LEGENDS",
  heroSubtext = "Handcrafted smash burgers made with 100% Wagyu beef, stacked sky-high with the boldest flavors you've ever had. This is burger royalty.",
  cornerTagMain = "30% OFF",
  cornerTagSub = "This Week",
  menuItems = [
    {  tag: "SIGNATURE", name: "The Royal Stack", desc: "Triple Wagyu patty, aged cheddar, caramelized onions, truffle aioli", price: "$19.99" },
    { tag: "SPICY", name: "Inferno Burger", desc: "Jalapeño-marinated beef, ghost pepper cheese, hot sauce slaw", price: "$16.99" },
    { tag: "CLASSIC", name: "Bacon Royale", desc: "Thick-cut smoked bacon, Swiss cheese, crispy onion strings, BBQ", price: "$14.99" },
    {  tag: "FAN FAVE", name: "Truffle Fries", desc: "Hand-cut fries tossed in black truffle oil, parmesan, fresh herbs", price: "$7.99" },
  ],
  offerTitle = "FREE DRINK WITH EVERY ORDER",
  offerSubtext = "Order any burger combo today and get a 32oz drink on the house. Valid every day until midnight!",
  offerEmoji = "🥤",
  steps = [
    { num: "01",  title: "ORDER ONLINE", desc: "Browse our menu and customize your perfect meal from the app or website" },
    { num: "02", title: "WE PREPARE", desc: "Our chefs smash, season and build your burger fresh to order" },
    {  title: "FAST DELIVERY", desc: "Hot and fresh to your door in 30 minutes or your next order is free" },
    {  title: "ENJOY!", desc: "Sit back, unwrap, and experience burger perfection every single time" },
  ]
}) => {
  return (
    <div className="h3-root">
  
      <nav className="h3-nav">
        <div className="h3-logo">{brandName} <span>{brandAccent}</span></div>
        <ul className="h3-nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Deals</a></li>
          <li><a href="#">Locations</a></li>
        </ul>
        <button className="h3-nav-cta">ORDER NOW</button>
      </nav>


      <section className="h3-hero">
        <div className="h3-hero-content">
          <span className="h3-label">★ THE BURGER ROYALTY ★</span>
          <h1>
            {heroTitle}<br />
            <em>{heroTitleAccent}</em>
          </h1>
          <p>{heroSubtext}</p>
          <div className="h3-hero-btns">
            <button className="h3-btn-gold">ORDER NOW</button>
            <button className="h3-btn-border">SEE MENU</button>
          </div>
        </div>
        <div className="h3-hero-visual">
          <div className="h3-burger-big">🍔</div>
          <div className="h3-corner-tag">
            {cornerTagMain}
            <small>{cornerTagSub}</small>
          </div>
        </div>
      </section>

      <section className="h3-menu">
        <div className="h3-menu-header">
          <h2>OUR <span>MENU</span></h2>
          <button className="h3-view-all">VIEW ALL →</button>
        </div>
        <div className="h3-menu-grid">
          {menuItems.map((item, i) => (
            <div className="h3-item-card" key={i}>
              <div className="h3-item-img">
                {item.emoji}
                <span className="h3-item-tag">{item.tag}</span>
              </div>
              <div className="h3-item-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="h3-item-footer">
                  <span className="h3-item-price">{item.price}</span>
                  <button className="h3-order-mini">ADD +</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

     
      <div className="h3-offer">
        <div>
          <h2>{offerTitle}</h2>
          <p>{offerSubtext}</p>
          <button className="h3-offer-btn">CLAIM OFFER →</button>
        </div>
        <div className="h3-offer-emoji">{offerEmoji}</div>
      </div>

     
      <section className="h3-how">
        <h2>HOW IT <span>WORKS</span></h2>
        <div className="h3-steps">
          {steps.map((step, i) => (
            <div className="h3-step" key={i}>
              <span className="h3-step-num">{step.num}</span>
              <div className="h3-step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>


      <footer className="h3-footer">
        <div className="h3-footer-logo">{brandName} <span>{brandAccent}</span></div>
        <p>© 2024 {brandName} {brandAccent}. All rights reserved.</p>
        <div style={{display: 'flex', gap: 20}}>
          {['Privacy', 'Terms', 'Contact'].map(l => (
            <a key={l} href="#" style={{color: '#555', textDecoration: 'none', fontSize: 13}}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Home3;