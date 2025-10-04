// "use client";
// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { Menu, X } from "lucide-react"; // install lucide-react if not already

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="fixed top-0 left-0 w-full z-50  bg-gradient-to-r from-[#1f2649] to-[#0d1323] text-white">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
       
//         <Link href="/" className="flex items-center space-x-2">
//           <Image
//         src="/logo/logo1.png"          // apni logo file ka path yahan lagao (e.g. /public/logo.png)
//         alt="ShopFusion Logo"
//         width={40}               // apne hisaab se size set karo
//         height={40}
//         className="rounded"      // agar corner round chahiye
//         priority                 // header ke liye fast load karega
//       />
//           <span className="text-xl font-semibold">
//             ShpFusion <span className="text-sky-400">Ltd.</span>
//           </span>
//         </Link>

//         {/* Desktop Nav */}
//         <nav className="hidden space-x-8 md:flex">
//           <Link href="/" className="hover:text-sky-400">Home</Link>
//           <Link href="/services" className="hover:text-sky-400">Services</Link>
//           <Link href="/about" className="hover:text-sky-400">About</Link>
//           <Link href="/contact" className="hover:text-sky-400">Contact</Link>
//         </nav>

//         {/* Mobile Toggle */}
//         <button
//           className="md:hidden"
//           onClick={() => setOpen(!open)}  
//           aria-label="Toggle Menu"
//         >
//           {open ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {open && (
//         <div className="md:hidden bg-[#0d1323] px-6 pb-4 space-y-3">
//           <Link href="/" className="block hover:text-sky-400">Home</Link>
//           <Link href="/services" className="block hover:text-sky-400">Services</Link>
//           <Link href="/portfolio" className="block hover:text-sky-400">Portfolio</Link>
//           <Link href="/contact" className="block hover:text-sky-400">Contact</Link>
//         </div>
//       )}
//     </header>
//   );
// // }
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-[#0d1323]/80 to-[#0d1323]/80 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-[#030a1d] to-[#030a1d]"
      } text-white`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo/logo1.png"
            alt="ShopFusion Logo"
            width={40}
            height={40}
            className="rounded"
            priority
          />
          <span className="text-xl font-semibold">
            ShpFusion <span className="text-sky-400">Ltd.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 relative z-50">
          <Link href="/" className="hover:text-sky-400 font-semibold">
            Home
          </Link>

          {/* Dropdown Section (Desktop) */}
          <div
            className="relative group"
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}
          >
            <button className="flex items-center space-x-1 hover:text-sky-400 font-semibold">
              <span>Services</span>
              <ChevronDown
                size={18}
                className={`transition-transform duration-300 ${
                  dropdown ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute left-0 mt-3 w-52 bg-[#0d1323] border border-gray-700 rounded-lg shadow-lg transition-all duration-300 transform ${
                dropdown
                  ? "opacity-100 translate-y-0 visible"
                  : "opacity-0 -translate-y-3 invisible"
              }`}
            >
              <Link
                href="/services/character-art"
                className="block px-4 py-2 hover:bg-sky-600/30"
              >
                Character Art
              </Link>
              <Link
                href="/services/fury-art"
                className="block px-4 py-2 hover:bg-sky-600/30"
              >
                Fury Art
              </Link>
              <Link
                href="/services/anime-art"
                className="block px-4 py-2 hover:bg-sky-600/30"
              >
                Anime Art
              </Link>
              <Link
                href="/services/custom-designs"
                className="block px-4 py-2 hover:bg-sky-600/30"
              >
                Custom Designs
              </Link>
            </div>
          </div>

          <Link href="/about-us" className="hover:text-sky-400 font-semibold">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-sky-400 font-semibold">
            Contact
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0d1323]/95 px-6 pb-4 space-y-3 backdrop-blur-md">
          <Link href="/" className="block hover:text-sky-400">
            Home
          </Link>

          {/* Services Dropdown (Mobile) */}
          <div>
            <button
              className="flex items-center justify-between w-full font-semibold hover:text-sky-400"
              onClick={() => setMobileDropdown(!mobileDropdown)}
            >
              <span>Services</span>
              <ChevronRight
                size={18}
                className={`transition-transform duration-300 ${
                  mobileDropdown ? "rotate-90" : ""
                }`}
              />
            </button>

            {/* Sub-links */}
            {mobileDropdown && (
              <div className="pl-4 mt-2 space-y-2 text-gray-300">
                <Link
                  href="/services/character-art"
                  className="block hover:text-white"
                >
                  Character Art
                </Link>
                <Link
                  href="/services/fury-art"
                  className="block hover:text-white"
                >
                  Fury Art
                </Link>
                <Link
                  href="/services/anime-art"
                  className="block hover:text-white"
                >
                  Anime Art
                </Link>
                <Link
                  href="/services/custom-designs"
                  className="block hover:text-white"
                >
                  Custom Designs
                </Link>
              </div>
            )}
          </div>

          <Link href="/about-us" className="block hover:text-sky-400">
            About Us
          </Link>
          <Link href="/contact" className="block hover:text-sky-400">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
