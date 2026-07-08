"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = ["contact", "about", "home"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace("#",""))?.scrollIntoView({ behavior:"smooth" });
  };

  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)", borderBottom: scrolled?"0.5px solid #1a1a1a":"0.5px solid transparent", background: scrolled?"rgba(10,10,10,0.95)":"transparent", backdropFilter: scrolled?"blur(12px)":"none", opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(-12px)" }}>
      <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"1.2rem 2rem", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <button onClick={() => scrollTo("#home")} style={{ background:"none", border:"none", color:"#f5f5f5", fontSize:"13px", fontWeight:500, letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"inherit" }}>
          rifki.dev
        </button>

        <ul style={{ display:"flex", gap:"2rem", listStyle:"none" }} className="hidden md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button onClick={() => scrollTo(link.href)}
                style={{ background:"none", border:"none", fontSize:"13px", fontFamily:"inherit", letterSpacing:"0.04em", color: active===link.href.replace("#","") ? "#eab308" : "#525252", transition:"color 0.3s", position:"relative" }}
                className="underline-slide">
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button onClick={() => setMenuOpen(!menuOpen)} style={{ background:"none", border:"none", display:"flex", flexDirection:"column", gap:"5px", padding:"4px" }} className="flex md:hidden">
          {[0,1,2].map((i) => (
            <span key={i} style={{ display:"block", width:"20px", height:"1px", background:"#737373", transition:"all 0.25s", transform: menuOpen&&i===0?"rotate(45deg) translate(4px,4px)":menuOpen&&i===2?"rotate(-45deg) translate(4px,-4px)":"none", opacity: menuOpen&&i===1?0:1 }} />
          ))}
        </button>
      </div>

      <div style={{ maxHeight:menuOpen?"200px":"0", overflow:"hidden", transition:"max-height 0.4s cubic-bezier(0.16,1,0.3,1)", borderTop:menuOpen?"0.5px solid #1a1a1a":"none", background:"#0a0a0a" }} className="md:hidden">
        <div style={{ padding:"1rem 2rem", display:"flex", flexDirection:"column", gap:"1rem" }}>
          {navLinks.map((link) => (
            <button key={link.href} onClick={() => scrollTo(link.href)}
              style={{ background:"none", border:"none", fontSize:"14px", fontFamily:"inherit", color: active===link.href.replace("#","") ? "#eab308" : "#525252", textAlign:"left", transition:"color 0.2s" }}>
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
