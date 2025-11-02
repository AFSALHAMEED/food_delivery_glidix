import { Route, Routes, useLocation } from "react-router-dom";
import { Home, Login, Products } from "@/pages";
import { Navbar, Footer } from "@/components";
import { Cart, CheckOut } from "./pages";

function App() {
  const { pathname } = useLocation();
  const isLogin = pathname === "/login";

  return (
    <>
      <div className="min-h-[70vh]">
        {!isLogin && <Navbar />}{" "}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckOut />} />
        </Routes>
      </div>

      {!isLogin && <Footer />}
    </>
  );
}

export default App;
