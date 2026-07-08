"use client";

import { useEffect } from "react";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <main style={{ maxWidth: "100%", overflowX: "hidden" }}>
        <Navbar />
        <Hero />
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
          <About />
          <Contact />
        </div>
        <Footer />
      </main>
    </>
  );
}
