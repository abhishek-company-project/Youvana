import React from "react";
import logo1 from '../../assets/logo1.png'
import logo2 from '../../assets/logo2.jpeg'
import { AiTwotoneShop } from "react-icons/ai";
import { LuShoppingCart } from "react-icons/lu";
import { NavLink, Outlet } from "react-router-dom";
import Footer from "./Footer";

export default function Navbar() {
  return (
    <>
      <header className="w-full font-sans">
        {/* Top Info Bar */}
        <div className="bg-[#9D7E9E] text-white text-sm py-2 px-6 flex justify-center items-center">
          <p className="tracking-wide">
            🌿 Vegan • 100% Cruelty-Free & Plant-Powered • Dermatologically Tested • Safe for Sensitive Skin
          </p>
        </div>

        {/* Main Navbar */}
        <nav className="bg-white px-6 lg:px-16 py-4 flex items-center justify-between shadow-sm">
          {/* Logo */}
          <div className="flex flex-col">
            {/* <span className="text-3xl font-light tracking-widest text-[#9D7E9E]">
            YOUVANA
            </span>
            <span className="text-xs tracking-[0.35em] text-gray-500">
            PROFESSIONAL
            </span> */}

            <img src={logo1} className="h-14" alt="" />
          </div>

          {/* Menu */}
          <ul className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
            <NavLink to={"/"}>

              <li className="hover:text-[#9D7E9E] flex items-center gap-1 cursor-pointer transition"><AiTwotoneShop className="text-xl text-[#9D7E9E]" />Home</li>
            </NavLink>
            <NavLink to={"/story"}>

              <li className="hover:text-[#9D7E9E] flex items-center gap-1 cursor-pointer transition"><AiTwotoneShop className="text-xl text-[#9D7E9E]" />Shop</li>
            </NavLink>
            <NavLink to={"/whyyuvana"}>

              <li className="hover:text-[#9D7E9E] cursor-pointer transition">Why Youvana</li>
            </NavLink>

            <NavLink to={'/ingredient'}>

              <li className="hover:text-[#9D7E9E] cursor-pointer transition">ingredient</li>
            </NavLink>
            <li className="hover:text-[#9D7E9E] cursor-pointer transition">Contact</li>
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-5 text-gray-600">
            <button className="hover:text-[#9D7E9E] transition" aria-label="Search">
              🔍
            </button>
            <button className="hover:text-[#9D7E9E] transition" aria-label="Wishlist">
              🤍
            </button>
            <button className="hover:text-[#9D7E9E] transition" aria-label="Cart">
              <LuShoppingCart />
            </button>
            <NavLink to={"/login"}>

            <button className="hover:text-[#9D7E9E] transition" aria-label="Account">
              👤
            </button>
            </NavLink>
          </div>
        </nav>
      </header>
      <Outlet/>
      <Footer/>
    </>
  );
}
