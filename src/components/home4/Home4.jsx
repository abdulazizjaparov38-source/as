import "./Home4.css";

const heroImgs = ["https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600","https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400","https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400","https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400","https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=400","https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=400"];
const steps = [{icon:"🛒",title:"Choose Food",desc:"Pick from our wide selection"},{icon:"💳",title:"Pay Online",desc:"Fast and secure payment"},{icon:"👨‍🍳",title:"We Cook",desc:"Chefs prepare fresh"},{icon:"🛵",title:"We Deliver",desc:"Hot to your door"},{icon:"😋",title:"Enjoy!",desc:"Sit back and enjoy"}];
const bestItems = [{img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300",name:"Margherita Pizza",price:"$12.99",stars:"★★★★★"},{img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",name:"Classic Burger",price:"$9.99",stars:"★★★★☆"},{img:"https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=300",name:"Crispy Fries",price:"$4.99",stars:"★★★★★"},{img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300",name:"BBQ Pizza",price:"$13.99",stars:"★★★★★"},{img:"https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=300",name:"Pepperoni",price:"$14.99",stars:"★★★★★"}];
const mosaic = [{img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",tall:true,name:"Classic Pizza",price:"$12.99"},{img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",tall:false,name:"Smash Burger",price:"$11.99"},{img:"https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500",tall:false,name:"Loaded Fries",price:"$6.99"},{img:"https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=500",tall:false,name:"Roast Chicken",price:"$16.99"},{img:"https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=500",tall:false,name:"Pepperoni Feast",price:"$14.99"},{img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",tall:false,name:"BBQ Special",price:"$13.99"}];
const bars = [{label:"5★",pct:"78%",color:"#4CAF50"},{label:"4★",pct:"14%",color:"#4CAF50"},{label:"3★",pct:"5%",color:"#ffc107"},{label:"2★",pct:"2%",color:"#ff9800"},{label:"1★",pct:"1%",color:"#e63329"}];
const topFoods = [{img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",name:"Wood-Fired Margherita",price:"$12.99",stars:"★★★★★"},{img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",name:"Smash Double Burger",price:"$11.99",stars:"★★★★☆"},{img:"https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=400",name:"Crispy Roast Chicken",price:"$16.99",stars:"★★★★★"},{img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",name:"BBQ Chicken Pizza",price:"$13.99",stars:"★★★★★"}];
const offers = [{img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",badge:"-25% OFF",cls:"",title:"Pizza Combo Deal",sub:"2 pizzas + fries + drinks"},{img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",badge:"FREE DELIVERY",cls:"g",title:"Burger Family Pack",sub:"4 burgers, free delivery"},{img:"https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=600",badge:"COMBO MEAL",cls:"",title:"Chicken Feast Box",sub:"Half chicken + 2 sides"}];

export default function Home4() {
  return (
    <div className="h4-wrap">
      <section className="h4-hero">
        <div className="h4-hero-left">
          <div className="h4-tag">🚀 30-MIN DELIVERY</div>
          <h1>In the perfect place,<br /><span>fantastic food</span></h1>
          <p>We bring restaurant-quality meals straight to your door. Fresh, hot and always on time.</p>
          <div className="h4-btns">
            <button className="h4-btn-green">Order Now</button>
            <button className="h4-btn-outline">See Menu</button>
          </div>
        </div>
        <div className="h4-hero-imgs">
          {heroImgs.map((img, i) => <img key={i} src={img} alt="" />)}
        </div>
      </section>

      <section className="h4-steps">
        <div className="h4-steps-title">15-Minutes Delivery Process</div>
        <div className="h4-steps-sub">From our kitchen to your door in just 15 minutes</div>
        <div className="h4-steps-row">
          {steps.map((s, i) => (
            <>
              <div className="h4-step" key={i}>
                <div className="h4-step-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
              {i < steps.length - 1 && <div className="h4-step-line" key={`l${i}`} />}
            </>
          ))}
        </div>
      </section>

      <section className="h4-best">
        <div className="h4-sec-hdr"><div className="h4-sec-title">Best Items</div><button className="h4-see-all">See All →</button></div>
        <div className="h4-items-grid">
          {bestItems.map((item, i) => (
            <div className="h4-item-card" key={i}>
              <img src={item.img} alt={item.name} />
              <div className="h4-item-info">
                <h4>{item.name}</h4>
                <div className="h4-item-price">{item.price}</div>
                <div className="h4-item-stars">{item.stars}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h4-mosaic">
        {mosaic.map((m, i) => (
          <div key={i} className={`h4-mosaic-item${m.tall ? " tall" : ""}`}>
            <img src={m.img} alt={m.name} />
            <div className="h4-overlay"><h4>{m.name}</h4><span>{m.price}</span></div>
          </div>
        ))}
      </div>

      <section className="h4-cta">
        <div className="h4-cta-text">
          <h2>Order Now &<br />Get Free Delivery</h2>
          <p>Use code <strong>YUMMY30</strong> for 30% off your first order.</p>
          <button className="h4-btn-white">Claim Offer</button>
        </div>
        <div className="h4-cta-img"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="cta" /></div>
      </section>

      <section className="h4-rating">
        <div>
          <div className="h4-big-num">4.<span>5</span></div>
          <div className="h4-stars-row">★★★★½</div>
        </div>
        <div className="h4-rating-info">
          <h3>Rated by 12,000+ Customers</h3>
          <p>Our customers love the quality, speed, and taste of every meal we deliver.</p>
          <div className="h4-bars">
            {bars.map((b, i) => (
              <div className="h4-bar-row" key={i}>
                <span style={{ width: 20 }}>{b.label}</span>
                <div className="h4-bar"><div className="h4-bar-fill" style={{ width: b.pct, background: b.color }} /></div>
                <span>{b.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h4-topfood">
        <div className="h4-sec-hdr"><div className="h4-sec-title">Top All-Time Favorite Foods</div><button className="h4-see-all">See All →</button></div>
        <div className="h4-topfood-grid">
          {topFoods.map((f, i) => (
            <div className="h4-tf-card" key={i}>
              <img src={f.img} alt={f.name} />
              <div className="h4-tf-info">
                <h4>{f.name}</h4>
                <div className="h4-tf-meta">
                  <div><div className="h4-tf-price">{f.price}</div><div style={{ color: "#ffc107", fontSize: 11 }}>{f.stars}</div></div>
                  <button className="h4-tf-add">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h4-offers">
        <div className="h4-sec-hdr"><div className="h4-sec-title">Best Offer For You</div><button className="h4-see-all">See All →</button></div>
        <div className="h4-offers-grid">
          {offers.map((o, i) => (
            <div className="h4-offer-card" key={i}>
              <img src={o.img} alt={o.title} />
              <div className="h4-oc-overlay">
                <span className={`h4-oc-badge ${o.cls}`}>{o.badge}</span>
                <h4>{o.title}</h4>
                <span>{o.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h4-subscribe">
        <h2>Subscribe Our Newsletter</h2>
        <p>Get exclusive deals, weekly recipes and early-bird offers.</p>
        <div className="h4-sub-form">
          <input type="email" placeholder="Enter your email address..." />
          <button>Subscribe</button>
        </div>
      </section>

      <footer className="h4-footer">
        <div className="h4-footer-grid">
          <div className="h4-fc"><div className="h4-flogo">🚀 Yummy</div><p>Fast, fresh, and fantastic food delivered daily.</p></div>
          <div className="h4-fc"><h4>Food</h4><ul><li>Pizza</li><li>Burgers</li><li>Chicken</li><li>Desserts</li></ul></div>
          <div className="h4-fc"><h4>Company</h4><ul><li>About Us</li><li>Blog</li><li>Careers</li><li>Contact</li></ul></div>
          <div className="h4-fc"><h4>Contact</h4><p>📍 456 Delivery Lane<br />📞 +1 800 YUMMY<br />📧 eat@yummy.com</p></div>
        </div>
        <div className="h4-footer-bottom">© 2026 Yummy. All rights reserved.</div>
      </footer>
    </div>
  );
}