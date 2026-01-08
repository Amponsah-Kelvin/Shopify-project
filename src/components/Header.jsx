import { useEffect, useState } from "react";
import image1 from "../images/Shopify_image.png";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300
        ${scrolled ? "bg-white shadow-md" : "bg-transparent"}
      `}
    >
      <div className="flex items-center justify-between h-16 px-6 md:px-20">
        {/* Left */}
        <div className="flex items-center">
          <img className="w-10" src={image1} alt="shopify logo" />
          <h3 className="font-bold text-2xl pl-2 font-serif">
            shopify
          </h3>
        </div>

        {/* Right */}
        <button className="bg-black text-white py-2 px-6 rounded-full font-semibold hover:bg-[#3d3c3c] transition">
          Start for free
        </button>
      </div>
    </header>
  );
}

export default Header;
