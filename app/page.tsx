"use client";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Phases from "./components/Phases";
import ProductWalkthrough from "./components/ProductWalkthrough";
import Simulate from "./components/Simulate";
import Features from "./components/Features";
import Install from "./components/Install";
import Footer from "./components/Footer";

export default function Home() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "light") {
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));

  return (
    <main>
      <div className="scanline" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Phases />
      <ProductWalkthrough />
      <Simulate />
      <Features />
      <Install />
      <Footer />
    </main>
  );
}
