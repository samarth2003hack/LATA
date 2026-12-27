import { Link, Route, Routes } from "react-router";
import Home from "./pages/Home.jsx";
import Designs from "./pages/Designs.jsx";
import Shop from "./pages/Shop.jsx";
import DesignDetails from "./pages/DesignDetails.jsx";
import { useBag } from "./bag/useBag.js";
import Bag from "./pages/Bag.jsx";
import Checkout from "./pages/Checkout.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Admin from "./pages/Admin.jsx";
import Account from "./pages/Account.jsx";

function App() {
  const { count } = useBag();
  return (
    <>
      <header className="topbar">
        <nav className="absolute left-4 top-1/2 hidden -translate-y-1/2 gap-4 text-sm font-medium md:flex">
          <Link to="/designs">Bridal &amp; Custom</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/account">Account</Link>
        </nav>
        <Link
          to="/bag"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-berry px-3 py-1 text-sm font-medium text-white"
        >
          Bag · {count}
        </Link>
        <Link className="wordmark" to="/">
          LATA
        </Link>
      </header>

      <main className="page pb-24 md:pb-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/designs/:code" element={<DesignDetails />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/shop/:id" element={<ProductDetails />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
      <BottomNav />
    </>
  );
}

export default App;
