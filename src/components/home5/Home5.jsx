import "./Home5.css";

const chefs = [
  { img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800", num: "01 —", title: "Exclusive Chef's Table Lounge", desc: "Sit face-to-face with our executive chef and experience a curated tasting menu unlike any other." },
  { img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=800", num: "02 —", title: "Quality Cuisine Mastery", desc: "Every dish is a work of art — prepared with the finest local ingredients and years of culinary expertise." },
  { img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", num: "03 —", title: "Gourmet Spice Recipes", desc: "Our signature spice blends bring depth and soul to every plate we serve." },
  { img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", num: "04 —", title: "Elegant Private Dining", desc: "Host your special occasion in our private dining rooms with tailored menus just for you." },
];
const whyItems = [
  { icon: "🌿", title: "Fresh Ingredients", desc: "Sourced daily from local farms — zero frozen, zero compromise." },
  { icon: "👨‍🍳", title: "Expert Chefs", desc: "Award-winning culinary team with 20+ years of combined experience." },
  { icon: "🏆", title: "Award Winning", desc: "Recognized as the city's best restaurant for 5 consecutive years." },
  { icon: "💎", title: "Premium Ambience", desc: "Designed for intimate dinners, celebrations and unforgettable evenings." },
];
const why2Items = [
  { icon: "🕯️", title: "Romantic Atmosphere", desc: "Candlelit tables, soft music, and warm décor — perfect for every special occasion." },
  { icon: "🍷", title: "Curated Wine List", desc: "Over 200 labels from top vineyards worldwide, expertly paired with our menu." },
  { icon: "🛎️", title: "Attentive Service", desc: "Our trained staff anticipates your needs before you even have to ask." },
  { icon: "🎂", title: "Special Occasions", desc: "Birthdays, anniversaries, proposals — we make every moment extraordinary." },
  { icon: "🌍", title: "Global Flavors", desc: "Our diverse menu draws inspiration from cuisines across 5 continents." },
  { icon: "♻️", title: "Sustainable Dining", desc: "Eco-friendly packaging, zero food waste, and partnerships with ethical farms." },
];
const stats = [
  { num: "15+", label: "Years of Excellence" }, { num: "200+", label: "Menu Items" },
  { num: "50K+", label: "Happy Guests" }, { num: "12", label: "Culinary Awards" },
];
const foods = [
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", cat: "ITALIAN", name: "Truffle Margherita", desc: "Wood-fired dough, buffalo mozzarella and black truffle shavings", price: "$24.99" },
  { img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", cat: "AMERICAN", name: "Wagyu Smash Burger", desc: "Premium wagyu beef, aged cheddar, caramelized onions", price: "$28.99" },
  { img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=500", cat: "ROASTED", name: "Herb Roasted Chicken", desc: "Free-range chicken, rosemary butter, seasonal vegetables", price: "$32.99" },
  { img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500", cat: "SIDES", name: "Truffle Parmesan Fries", desc: "Hand-cut fries tossed in truffle oil and shaved parmesan", price: "$12.99" },
];

export default function Home5() {
  return (
    <div className="h5-wrap">
      
      <section className="h5-hero">
        <div className="h5-hero-content">
          <span className="h5-hero-tag">Welcome to Our Restaurant</span>
          <h1>Reserve Your Table</h1>
          <p>Experience the finest dining atmosphere with our world-class chefs and handcrafted menu. Book your table today.</p>
          <button className="h5-btn-gold">Book a Table</button>
        </div>
      </section>

      <div className="h5-chefs">
        {chefs.map((c, i) => (
          <div className="h5-chef-item" key={i}>
            <img src={c.img} alt={c.title} />
            <div className="h5-chef-info">
              <div className="h5-chef-num">{c.num}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <span className="h5-readmore">Read More →</span>
            </div>
          </div>
        ))}
      </div>


      <section className="h5-why">
        <div className="h5-sec-tag">Our Advantages</div>
        <div className="h5-sec-title">Why People Choose Us?</div>
        <div className="h5-sec-sub">We go beyond food — we create unforgettable dining memories</div>
        <div className="h5-why-grid">
          {whyItems.map((w, i) => (
            <div className="h5-why-card" key={i}>
              <div className="h5-why-icon">{w.icon}</div>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

    
      <div className="h5-hours">
        <div className="h5-hours-left">
          <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900" alt="kitchen" />
          <div className="h5-hours-content">
            <h2>Working Hours</h2>
            <table className="h5-hours-table">
              <tbody>
                <tr><td>Monday – Tuesday</td><td>Closed</td></tr>
                <tr><td>Wednesday – Thursday</td><td>11:00 – 22:00</td></tr>
                <tr><td>Friday</td><td>11:00 – 23:00</td></tr>
                <tr><td>Saturday</td><td>10:00 – 23:00</td></tr>
                <tr><td>Sunday</td><td>10:00 – 21:00</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="h5-hours-right">
          <h2>Reserve a Table</h2>
          <p>Book your spot in advance and enjoy a seamless dining experience tailored just for you.</p>
          <div className="h5-form">
            <input type="text" placeholder="Your Full Name" />
            <input type="email" placeholder="Email Address" />
            <div className="h5-form-row">
              <input type="tel" placeholder="Phone Number" />
              <input type="number" placeholder="Guests (1–20)" min="1" max="20" />
            </div>
            <div className="h5-form-row">
              <input type="date" />
              <input type="time" />
            </div>
            <select>
              <option value="">Select Seating Area</option>
              <option>Indoor — Main Hall</option>
              <option>Indoor — Private Room</option>
              <option>Outdoor — Terrace</option>
              <option>Chef's Table</option>
            </select>
            <button className="h5-btn-gold" style={{ padding: 14, fontSize: 15 }}>Confirm Reservation</button>
          </div>
        </div>
      </div>


      <section className="h5-why2">
        <div style={{ textAlign: "center" }}>
          <div className="h5-sec-tag">More Reasons</div>
          <div className="h5-sec-title">Why People Choose Us?</div>
          <div className="h5-sec-sub">We're committed to excellence in every detail of your experience</div>
        </div>
        <div className="h5-why2-grid">
          {why2Items.map((w, i) => (
            <div className="h5-why2-card" key={i}>
              <div className="h5-why2-icon">{w.icon}</div>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      
      <div className="h5-stats">
        {stats.map((s, i) => (
          <div className="h5-stat-item" key={i}>
            <div className="h5-stat-num">{s.num}</div>
            <div className="h5-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

     
      <section className="h5-app">
        <div className="h5-app-phone">
          <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400" alt="app" />
        </div>
        <div className="h5-app-text">
          <div className="h5-sec-tag">Mobile App</div>
          <h2>Simple Way To<br />Order Your Favourite</h2>
          <p>Download our app and enjoy a seamless ordering experience — browse the menu, book tables, track delivery, and earn loyalty points all in one place.</p>
          <div className="h5-app-btns">
            <div className="h5-store-btn"><div className="h5-sb-icon">🍎</div><div><div className="h5-sb-text">Download on the</div><div className="h5-sb-name">App Store</div></div></div>
            <div className="h5-store-btn"><div className="h5-sb-icon">▶️</div><div><div className="h5-sb-text">Get it on</div><div className="h5-sb-name">Google Play</div></div></div>
          </div>
        </div>
      </section>

      <section className="h5-foods">
        <div style={{ textAlign: "center" }}>
          <div className="h5-sec-tag">Our Selection</div>
          <div className="h5-sec-title">Explore Our Foods</div>
          <div className="h5-sec-sub">Handpicked dishes from our most loved menu items</div>
        </div>
        <div className="h5-foods-grid">
          {foods.map((f, i) => (
            <div className="h5-food-card" key={i}>
              <img src={f.img} alt={f.name} />
              <div className="h5-food-info">
                <div className="h5-food-cat">{f.cat}</div>
                <h4>{f.name}</h4>
                <p>{f.desc}</p>
                <div className="h5-food-footer">
                  <div className="h5-food-price">{f.price}</div>
                  <button className="h5-food-btn">Order</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

  
      <section className="h5-news">
        <div className="h5-sec-tag">Stay Updated</div>
        <h2>Support Our Newsletter</h2>
        <p>Get exclusive dining offers, seasonal menus and chef's special recipes delivered to your inbox.</p>
        <div className="h5-nl-form">
          <input type="email" placeholder="Enter your email address..." />
          <button>Subscribe</button>
        </div>
      </section>

      <footer className="h5-footer">
        <div className="h5-footer-grid">
          <div className="h5-fc"><div className="h5-flogo">🍽 La Maison</div><p>Fine dining experience crafted with passion, served with love.</p></div>
          <div className="h5-fc"><h4>Menu</h4><ul><li>Starters</li><li>Main Course</li><li>Desserts</li><li>Wine List</li></ul></div>
          <div className="h5-fc"><h4>Visit Us</h4><ul><li>About</li><li>Reservations</li><li>Private Dining</li><li>Careers</li></ul></div>
          <div className="h5-fc"><h4>Contact</h4><p>📍 789 Fine Dining Ave<br />📞 +1 800 TABLE<br />📧 dine@lamaison.com</p></div>
        </div>
        <div className="h5-footer-bottom">© 2026 La Maison. All rights reserved.</div>
      </footer>
    </div>
  );
}