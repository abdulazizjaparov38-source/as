import './Home4.css';

const Home4 = ({
  brandName = "BLAZE",
  brandAccent = "KITCHEN",
  heroTitle = "BORN",
  heroSub = "BLAZING HOT",
  spicyBadge = " 100% Spicy Guaranteed",
  heroSubtext = "We don't do mild. Every dish explodes with heat, flavor, and fire. For those who live on the edge of their taste buds.",
  popularItems = [
    {  name: "Ghost Pepper Wings", desc: "24 wings tossed in ghost pepper sauce", price: "$18" },
    { name: "Inferno Ramen", desc: "Spicy miso broth, pulled pork, soft egg", price: "$16" },
    {  name: "Diablo Tacos", desc: "Habanero beef, spicy pickled jalapeños", price: "$12" },
    { name: "The Fire Burger", desc: "Scorpion pepper patty, hot cheese, fire sauce", price: "$15" },
  ],
  challengeTitle = "THE 5-ALARM",
  challengeAccent = "CHALLENGE",
  challengeSubtext = "Can you handle our legendary 5-alarm challenge? Finish our super-spicy platter in under 10 minutes and it's FREE — plus you go on the Wall of Fame.",
  challengeEmoji = "🏆"
}) => {
  return (
    <div className="h4-root">

      <nav className="h4-nav">
        <div className="h4-logo">{brandName} <span>{brandAccent}</span></div>
        <ul className="h4-nav-links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">Challenge</a></li>
          <li><a href="#">Catering</a></li>
          <li><a href="#">Find Us</a></li>
        </ul>
        <button className="h4-nav-btn">ORDER NOW</button>
      </nav>

    
      <section className="h4-hero">
        <div className="h4-flame-ring" />
        <div className="h4-hero-content">
          <div className="h4-spicy-badge">{spicyBadge}</div>
          <h1>{heroTitle}</h1>
          <div className="h4-hero-sub">{heroSub}</div>
          <p>{heroSubtext}</p>
          <div className="h4-hero-btns">
            <button className="h4-btn-fire">IGNITE NOW </button>
            <button className="h4-btn-outline">VIEW MENU</button>
          </div>
         
        </div>
      </section>

      <section className="h4-popular">
        <div className="h4-section-label"> HOT PICKS </div>
        <h2>POPULAR DISHES</h2>
        <div className="h4-items-grid">
          {popularItems.map((item, i) => (
            <div className="h4-item" key={i}>
              <div className="h4-item-top">
                {item.emoji}
                <span className="h4-heat">{item.heat}</span>
              </div>
              <div className="h4-item-body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="h4-item-foot">
                  <span className="h4-item-price">{item.price}</span>
                  <button className="h4-add">ADD</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      
      <section className="h4-challenge">
        <div>
          <span className="h4-challenge-badge">🏆 LEGENDARY CHALLENGE</span>
          <h2>{challengeTitle}<br /><span>{challengeAccent}</span></h2>
          <p>{challengeSubtext}</p>
          <button className="h4-btn-fire">ACCEPT CHALLENGE</button>
        </div>
        <div className="h4-challenge-visual">{challengeEmoji}</div>
      </section>

      <footer className="h4-footer">
        <div className="h4-footer-logo">{brandName} <span>{brandAccent}</span></div>
        <p>© 2024 {brandName} {brandAccent}. Stay Spicy.</p>
        <div className="h4-footer-links">
          {['Privacy', 'Terms', 'Careers', 'Contact'].map(l => (
            <a href="#" key={l}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Home4;