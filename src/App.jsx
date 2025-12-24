import React, { useEffect } from "react";
import AOS from "aos";
//  import WhatsappButton from "./components/WhatsappButton"; 

import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Menu from "./components/Menu";
import Shop from "./components/Shop";
import Review from "./components/Review";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Home from "./components/Home";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,     // 🔥 animate every time on scroll
      mirror: true,    // 🔥 animate again when scrolling up
      offset: 120,
      disable: false,  // enable on mobile
    });
  }, []);

  return (
    <div className="min-h-screen text-white bg-[#010103]">
      <Navbar />
      <main className="pt-16">
        <Home />
        <About />
        <Menu />
        <Shop />
        <Review />
        <Contact />
      </main>
      <Footer />
     {/* <WhatsappButton /> */}

    </div>
  );
}
