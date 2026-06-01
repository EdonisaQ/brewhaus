import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Beans from "./pages/Beans";
import OurStory from "./pages/OurStory";
import Visit from "./pages/Visit";
import Order from "./pages/Order";
import LogIn from "./pages/LogIn";
import CreateAccount from "./pages/CreateAccount";
import Orders from "./pages/Orders";
import NotAuthorized from "./pages/NotAuthorized";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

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
        <Route path="/login" element={<LogIn />} />
        <Route path="/createaccount" element={<CreateAccount />} />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route path="/notauthorized" element={<NotAuthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
