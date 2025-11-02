import React from "react";
import { useStoreContext } from "@/context/useStoreContext";
import { useNavigate } from "react-router-dom";
import { assets } from "@/assets/assets";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Contact", path: "#contact" },
];

export const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, cartItems, getCartCount } = useStoreContext();
  const ref = React.useRef(null);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div ref={ref} className="h-20 overflow-y-scroll">
      <nav
        className={`fixed top-0 left-0 bg-orange-500 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${"bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4"}`}
      >
        <a href="/" className="flex items-center gap-2">
          <img src={assets.logo} />
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.path}
              className={`group flex flex-col gap-0.5 ${"text-gray-700"}`}
            >
              {link.name}
              <div
                className={`${"bg-gray-700"} h-0.5 w-0 group-hover:w-full transition-all duration-300`}
              />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <div
            className="relative cursor-pointer"
            onClick={() => navigate("/cart")}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
                stroke="#000000"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <button className="absolute -top-2 -right-3 text-xs text-white bg-black w-[18px] h-[18px] rounded-full">
              {cartItems.length > 0 ? getCartCount() : 0}
            </button>
          </div>
          <button
            className={`px-8 py-2.5 rounded-full ml-4 transition-all duration-500 ${"text-white bg-black"}`}
          >
            {isLoggedIn ? `${isLoggedIn}` : "Login"}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <svg
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`h-6 w-6 cursor-pointer ${"invert"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </div>

        <div
          className={`fixed top-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            className="absolute top-4 right-4"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {navLinks.map((link, i) => (
            <a key={i} href={link.path} onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}

          <button className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500">
            {isLoggedIn ? `Logout${isLoggedIn}` : "Login"}
          </button>
        </div>
      </nav>
    </div>
  );
};
