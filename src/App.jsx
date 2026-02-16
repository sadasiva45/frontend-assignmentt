
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Pages
import LandingPage from "./stores/pages/LandingPage";
import KitchenPage from "./stores/pages/KitchenPage";
import MobilePage from "./stores/pages/MobilePage";
import CompPage from "./stores/pages/CompPage";
import WatchPage from "./stores/pages/WatchPage";
import MenPage from "./stores/pages/MenPage";
import WomanPage from "./stores/pages/WomanPage";
import FurniturePage from "./stores/pages/FurniturePage";
import AcPage from "./stores/pages/AcPage";
import FridgePage from "./stores/pages/FridgePage";

// Single item pages
import MobileSingle from "./stores/singles/MobileSingle";
import ComputerSingle from "./stores/singles/ComputerSingle";
import WatchSingle from "./stores/singles/WatchSingle";
import MenSingle from "./stores/singles/MenSingle";
import WomanSingle from "./stores/singles/WomanSingle";
import FurnitureSingle from "./stores/singles/FurnitureSingle";
import KitchenSingle from "./stores/singles/KitchenSingle";
import AcSingle from "./stores/singles/AcSingle";
import FridgeSingle from "./stores/singles/FridgeSingle";

// Cart
import UserCart from "./stores/UserCart";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Main pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/mobiles" element={<MobilePage />} />
        <Route path="/computers" element={<CompPage />} />
        <Route path="/watch" element={<WatchPage />} />
        <Route path="/fridge" element={<FridgePage />} />
        <Route path="/men" element={<MenPage />} />
        <Route path="/woman" element={<WomanPage />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/ac" element={<AcPage />} />

        {/* Single item pages */}
        <Route path="/mobiles/:id" element={<MobileSingle />} />
        <Route path="/computers/:id" element={<ComputerSingle />} />
        <Route path="/watch/:id" element={<WatchSingle />} />
        <Route path="/men/:id" element={<MenSingle />} />
        <Route path="/woman/:id" element={<WomanSingle />} />
        <Route path="/furniture/:id" element={<FurnitureSingle />} />
        <Route path="/kitchen/:id" element={<KitchenSingle />} />
        <Route path="/ac/:id" element={<AcSingle />} />
        <Route path="/fridge/:id" element={<FridgeSingle />} />

        {/* Cart */}
        <Route path="/cart" element={<UserCart />} />
      </Routes>
    </Router>
  );
};

export default App;