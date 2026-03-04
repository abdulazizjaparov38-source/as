import "./Home1.css";

const products = [
  { id: 1, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200", name: "Margherita Pizza", price: "$12.99", stars: "★★★★★" },
  { id: 2, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200", name: "Beef Burger", price: "$9.99", stars: "★★★★☆" },
  { id: 3, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=200", name: "Crispy Fries", price: "$4.99", stars: "★★★★★" },
  { id: 4, img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=200", name: "Pepperoni", price: "$14.99", stars: "★★★★★" },
  { id: 5, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200", name: "BBQ Chicken", price: "$13.99", stars: "★★★★☆" },
  { id: 6, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=200", name: "Double Burger", price: "$11.99", stars: "★★★★★" },
  { id: 7, img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=200", name: "Veggie Pizza", price: "$10.99", stars: "★★★★☆" },
  { id: 8, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=200", name: "Hot Dog", price: "$6.99", stars: "★★★★☆" },
];

const popular = [
  { id: 1, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400", name: "Italiano Classic Pizza", time: "25 min", price: "$12.99" },
  { id: 2, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", name: "Tasty Handmade Burger", time: "15 min", price: "$9.99" },
  { id: 3, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400", name: "Smoked Chicken Platter", time: "30 min", price: "$16.99" },
  { id: 4, img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=400", name: "Hot Stone Burger", time: "20 min", price: "$13.99" },
];

const blogs = [
  { id: 1, img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600", tag: "FOOD", title: "Talleyho the Incredible Pizza: Fresh From the Oven", date: "March 1, 2026 · 5 min read" },
  { id: 2, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", tag: "TIPS", title: "Top Burger Recipes You Can Make at Home Today", date: "February 20, 2026 · 4 min read" },
  { id: 3, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600", tag: "HEALTH", title: "Eating Well Without Sacrificing Flavor and Texture", date: "February 14, 2026 · 3 min read" },
];

const instaImgs = [
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=300",
  "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=300",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300",
];

const stripImgs = [
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400",
  "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=400",
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
];

export default function Home1() {
  return (
    <div className="h1-wrap">
      <section className="h1-hero">
        <div className="h1-hero-content">
          <div className="h1-tag-red">FRESH & TASTY</div>
          <h1>
            AWESOME<br />
            DELICIOUS<br />
            <span>PIZZA</span>
          </h1>
          <p>
            The best pizza in town. Made with fresh ingredients, baked to perfection,
            delivered hot to your door.
          </p>
          <div className="h1-hero-btns">
            <button className="h1-btn-red">Order Now</button>
            <button className="h1-btn-outline">View Menu</button>
          </div>
        </div>
      </section>

      <section className="h1-about">
        <div className="h1-about-img"></div>
        <div>
          <h2>Welcome to PizzaHouse</h2>
          <p>
            Since 2008, PizzaHouse has been serving the finest handcrafted pizzas
            using only the freshest ingredients. Our chefs bring flavors from Italy
            straight to your table. Every bite tells a story of passion, tradition,
            and taste.
          </p>
        </div>
      </section>

      <section className="h1-products">
        <div className="h1-sec-white">Explore Our Products</div>
        <div className="h1-grid">
          {products.map((p) => (
            <div className="h1-card" key={p.id}>
              <div
                className="h1-card-img"
                style={{ backgroundImage: `url(${p.img})` }}
              ></div>
              <h4>{p.name}</h4>
              <div className="h1-price">{p.price}</div>
              <div className="h1-stars">{p.stars}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="h1-special">
        <div className="h1-sp-img"></div>
        <div className="h1-sp-text">
          <div className="h1-sp-tag">LIMITED TIME OFFER</div>
          <h2>
            TODAY'S Hot<br />
            Hamburger <span>DAY</span>
          </h2>
          <p>
            Get our premium handcrafted burger with fresh lettuce, tomatoes,
            and our secret sauce. Today only!
          </p>
          <div className="h1-sp-price">$14</div>
          <button className="h1-btn-red" style={{ marginTop: 16 }}>
            Order Now
          </button>
        </div>
      </section>

      <section className="h1-popular">
        <div className="h1-sec-dark">Most Popular Items</div>
        <div className="h1-pop-grid">
          {popular.map((p) => (
            <div className="h1-pop-card" key={p.id}>
              <div
                className="h1-pi"
                style={{ backgroundImage: `url(${p.img})` }}
              ></div>
              <div className="h1-pinfo">
                <h4>{p.name}</h4>
                <div className="h1-pmeta">
                  🕐 {p.time} · <span>{p.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h1-quote">
        <blockquote>
          "The secret ingredient is always love — and a little extra cheese."
        </blockquote>
      </div>

      <section className="h1-blog">
        <div className="h1-sec-dark">Explore News & Blog</div>
        <div className="h1-blog-grid">
          {blogs.map((b) => (
            <div className="h1-blog-card" key={b.id}>
              <div
                className="h1-bi"
                style={{ backgroundImage: `url(${b.img})` }}
              ></div>
              <div className="h1-binfo">
                <span className="h1-btag">{b.tag}</span>
                <h4>{b.title}</h4>
                <div className="h1-bmeta">{b.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="h1-insta">
        <div className="h1-sec-dark">Follow @awesomefood</div>
        <div className="h1-insta-grid">
          {instaImgs.map((img, index) => (
            <div className="h1-insta-item" key={index}>
              <img src={img} alt="food" />
            </div>
          ))}
        </div>
      </section>

      <section className="h1-news">
        <h2>Subscribe To Our Newsletter</h2>
        <p>
          Join thousands of food lovers and get exclusive deals, recipes and news.
        </p>
        <div className="h1-nl-form">
          <input type="email" placeholder="Enter your email address..." />
          <button>Subscribe</button>
        </div>
      </section>

      <div className="h1-strip">
        {stripImgs.map((img, index) => (
          <div
            key={index}
            className="h1-strip-item"
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}
      </div>

      <footer className="h1-footer">
        <div className="h1-footer-grid">
          <div className="h1-fc">
            <div className="h1-flogo">🍕 PizzaHouse</div>
            <p>The best pizza and burger joint in town.</p>
          </div>

          <div className="h1-fc">
            <h4>Food</h4>
            <ul>
              <li>Pizza</li>
              <li>Burgers</li>
              <li>Fries</li>
              <li>Drinks</li>
            </ul>
          </div>

          <div className="h1-fc">
            <h4>More</h4>
            <ul>
              <li>About Us</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="h1-fc">
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers.</p>
          </div>
        </div>

        <div className="h1-footer-bottom">
          © 2026 PizzaHouse. All rights reserved.
        </div>
      </footer>
    </div>
  );
}