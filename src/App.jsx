import { useState } from "react";
import Navbar from "./components/Navbar";
import Home1 from "./pages/Home1";
import Home2 from "./pages/Home2";
import Home3 from "./pages/Home3";
import Home4 from "./pages/Home4";
import Home5 from "./pages/Home5";

export default function App() {
  const [activePage, setActivePage] = useState("p1");

  const handlePageChange = (page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  const pages = {
    p1: <Home1 />,
    p2: <Home2 />,
    p3: <Home3 />,
    p4: <Home4 />,
    p5: <Home5 />,
  };

  return (
    <div style={{ margin: 0, padding: 0, fontFamily: "'Nunito', sans-serif" }}>
      <Navbar activePage={activePage} onPageChange={handlePageChange} />
      {pages[activePage]}
    </div>
  );
}