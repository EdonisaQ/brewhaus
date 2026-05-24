import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Beans from "./pages/Beans";
import OurStory from "./pages/OurStory";
import Visit from "./pages/Visit";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/beans" element={<Beans />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/visit" element={<Visit />} />
        <Route path="/order" element={<Order />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
        <Footer />
    </>
  );
}

export default App;
