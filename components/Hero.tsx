"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

const roles = [
  "Full-Stack Developer",
  "React Enthusiast",
  "Next.js Builder",
  "UI/UX Explorer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setTimeout(() => setMounted(true), 200); }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true); }, 1800);
      return () => clearTimeout(t);
    }
    if (!deleting) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65);
        return () => clearTimeout(t);
      } else { setPaused(true); }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }
  }, [displayed, deleting, paused, roleIndex]);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const y = window.scrollY;
      heroRef.current.style.transform = `translateY(${y * 0.12}px)`;
      heroRef.current.style.opacity = String(Math.max(0, 1 - y / 550));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "6rem 2rem 4rem", maxWidth: "1100px", margin: "0 auto", width: "100%" }}>
      <style>{`
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 6px #eab308;} 50%{box-shadow:0 0 16px #eab308;} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes scrollDot { 0%{transform:translateY(0);opacity:1;} 80%{transform:translateY(8px);opacity:0;} 100%{transform:translateY(0);opacity:0;} }
        @media(max-width:700px){ .hero-grid{grid-template-columns:1fr !important;} .hero-photo{order:-1;justify-self:center !important;margin-bottom:2rem;} }
      `}</style>

      <div ref={heroRef} style={{ width:"100%", display:"grid", gridTemplateColumns:"1fr auto", gap:"3rem", alignItems:"center", willChange:"transform,opacity" }} className="hero-grid">

        {/* Text */}
        <div>
          {/* Status badge */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", marginBottom:"2.5rem", background:"#111", border:"0.5px solid #262626", borderRadius:"999px", padding:"6px 14px", opacity: mounted?1:0, transform: mounted?"translateY(0)":"translateY(16px)", transition:"all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s" }}>
            <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#eab308", display:"inline-block", animation:"glowPulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", color:"#a3a3a3" }}>Open to Work · Sukabumi, ID</span>
          </div>

          {/* Name */}
          <h1 style={{ fontSize:"clamp(48px,9vw,96px)", fontWeight:500, lineHeight:0.92, letterSpacing:"-0.03em", color:"#f5f5f5", marginBottom:"1rem", opacity:mounted?1:0, transform:mounted?"translateY(0)":"translateY(30px)", transition:"all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s" }}>
            RIFKI<br/>
            <span style={{ color:"#1c1c1c" }}>AGUNG</span><br/>
            SHOLAHUDDIN
          </h1>

          {/* Typewriter */}
          <div style={{ height:"28px", display:"flex", alignItems:"center", gap:"6px", marginBottom:"1.5rem", opacity:mounted?1:0, transition:"opacity 0.7s 0.5s" }}>
            <span style={{ fontSize:"14px", color:"#404040" }}>—</span>
            <span style={{ fontSize:"14px", color:"#a3a3a3" }}>{displayed}</span>
            <span style={{ display:"inline-block", width:"2px", height:"15px", background:"#eab308", animation:"blink 1s step-end infinite" }} />
          </div>

          {/* Desc */}
          <p style={{ fontSize:"15px", color:"#737373", lineHeight:1.85, maxWidth:"420px", marginBottom:"2.5rem", opacity:mounted?1:0, transform:mounted?"translateY(0)":"translateY(16px)", transition:"all 0.7s cubic-bezier(0.16,1,0.3,1) 0.55s" }}>
            Informatics Engineering student at Universitas Nusa Putra. Building full-stack web apps with React, Next.js, and Supabase — one project at a time.
          </p>

          {/* CTAs */}
          <div style={{ display:"flex", gap:"12px", flexWrap:"wrap", opacity:mounted?1:0, transform:mounted?"translateY(0)":"translateY(16px)", transition:"all 0.7s cubic-bezier(0.16,1,0.3,1) 0.65s" }}>
            <button onClick={() => scrollTo("about")} className="magnetic"
              style={{ padding:"11px 28px", fontSize:"13px", fontFamily:"inherit", letterSpacing:"0.04em", background:"#eab308", color:"#0a0a0a", border:"none", borderRadius:"6px", fontWeight:600, transition:"background 0.2s,transform 0.15s" }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.background="#ca9a04"; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.background="#eab308"; }}>
              About Me
            </button>
            <button onClick={() => scrollTo("contact")} className="magnetic"
              style={{ padding:"11px 28px", fontSize:"13px", fontFamily:"inherit", letterSpacing:"0.04em", background:"transparent", color:"#a3a3a3", border:"0.5px solid #262626", borderRadius:"6px", transition:"color 0.2s,border-color 0.2s" }}
              onMouseEnter={(e) => { const el=e.target as HTMLElement; el.style.color="#f5f5f5"; el.style.borderColor="#525252"; }}
              onMouseLeave={(e) => { const el=e.target as HTMLElement; el.style.color="#a3a3a3"; el.style.borderColor="#262626"; }}>
              Get in Touch
            </button>
          </div>

          {/* Scroll hint */}
          <div style={{ marginTop:"4rem", display:"flex", alignItems:"center", gap:"12px", opacity:mounted?1:0, transition:"opacity 1s 1s" }}>
            <div style={{ width:"20px", height:"32px", border:"1px solid #262626", borderRadius:"12px", display:"flex", justifyContent:"center", paddingTop:"6px" }}>
              <div style={{ width:"3px", height:"6px", background:"#404040", borderRadius:"2px", animation:"scrollDot 1.8s ease-in-out infinite" }} />
            </div>
            <span style={{ fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", color:"#2a2a2a" }}>Scroll Down</span>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo" style={{ justifySelf:"end", position:"relative", opacity:mounted?1:0, transform:mounted?"translateY(0) scale(1)":"translateY(20px) scale(0.96)", transition:"all 1s cubic-bezier(0.16,1,0.3,1) 0.4s" }}>
          <div style={{ position:"relative", width:"clamp(160px,20vw,260px)", aspectRatio:"3/4", borderRadius:"12px", overflow:"hidden", border:"0.5px solid #262626", transition:"border-color 0.3s,transform 0.3s" }}
            onMouseEnter={(e) => { const el=e.currentTarget as HTMLElement; el.style.transform="scale(1.02)"; el.style.borderColor="#eab308"; }}
            onMouseLeave={(e) => { const el=e.currentTarget as HTMLElement; el.style.transform="scale(1)"; el.style.borderColor="#262626"; }}>
            <Image src="/profile.png" alt="Rifki Agung Sholahuddin" fill style={{ objectFit:"cover", objectPosition:"center top" }} priority />
            <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"45%", background:"linear-gradient(to top, rgba(10,10,10,0.75) 0%, transparent 100%)", pointerEvents:"none" }} />
          </div>

          {/* Badge */}
          <div style={{ position:"absolute", bottom:"-14px", left:"-14px", background:"#111", border:"0.5px solid #262626", borderRadius:"8px", padding:"8px 14px", display:"flex", alignItems:"center", gap:"8px" }}>
            <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:"#eab308", display:"inline-block", animation:"glowPulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize:"11px", color:"#a3a3a3", letterSpacing:"0.06em", whiteSpace:"nowrap" }}>Open to work</span>
          </div>
        </div>

      </div>
    </section>
  );
}
