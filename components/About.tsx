const stats = [
  { label: "University", value: "Universitas Nusa Putra" },
  { label: "Major", value: "Teknik Informatika" },
  { label: "Location", value: "Sukabumi, West Java" },
  { label: "Focus", value: "Full-Stack Web Dev" },
  { label: "Status", value: "Open to opportunities", highlight: true },
];

const techStack = [
  { group: "Frontend", tags: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js 14", "Tailwind CSS", "Framer Motion"] },
  { group: "Backend", tags: ["Node.js", "Express", "Supabase"] },
  { group: "Tools", tags: ["Git", "GitHub", "Vercel", "VS Code"] },
];

export default function About() {
  return (
    <section id="about" style={{ padding:"6rem 2rem", borderTop:"0.5px solid #1a1a1a", maxWidth:"1100px", margin:"0 auto" }}>
      <p className="reveal" style={{ fontSize:"11px", letterSpacing:"0.12em", textTransform:"uppercase", color:"#404040", marginBottom:"4rem" }}>About</p>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"3rem", marginBottom:"4rem" }}>
        {/* Bio */}
        <div className="reveal delay-1" style={{ fontSize:"15px", color:"#737373", lineHeight:1.9, display:"flex", flexDirection:"column", gap:"1.1rem" }}>
          <p>Hi, I&apos;m <span style={{ color:"#f5f5f5", fontWeight:500 }}>Rifki</span> — a first-year Informatics Engineering student with a passion for building things on the web.</p>
          <p>I focus on <span style={{ color:"#f5f5f5", fontWeight:500 }}>full-stack development</span>, combining clean UI design with solid backend logic. Currently exploring React, Next.js, and Supabase while building real portfolio projects.</p>
          <p>When I&apos;m not coding, you&apos;ll find me playing <span style={{ color:"#eab308", fontWeight:500 }}>Genshin Impact</span>, hunting good IEMs, or vibing to chillwave &amp; synthpop music.</p>
        </div>

        {/* Stats */}
        <div className="reveal delay-2">
          {stats.map((stat) => (
            <div key={stat.label}
              style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:"0.5px solid #1a1a1a", transition:"border-color 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor="#262626"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor="#1a1a1a"; }}>
              <span style={{ fontSize:"12px", color:"#525252", letterSpacing:"0.04em" }}>{stat.label}</span>
              <span style={{ fontSize:"13px", color: stat.highlight ? "#eab308" : "#a3a3a3" }}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="reveal delay-3">
        <p style={{ fontSize:"11px", letterSpacing:"0.1em", textTransform:"uppercase", color:"#404040", marginBottom:"2rem" }}>Tech Stack</p>
        <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
          {techStack.map((group, gi) => (
            <div key={group.group} className={`reveal delay-${gi + 3}`} style={{ display:"flex", gap:"1.5rem", flexWrap:"wrap", alignItems:"flex-start" }}>
              <span style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#404040", minWidth:"80px", marginTop:"4px" }}>{group.group}</span>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                {group.tags.map((tag) => (
                  <span key={tag}
                    style={{ fontSize:"12px", color:"#737373", border:"0.5px solid #262626", borderRadius:"4px", padding:"4px 12px", letterSpacing:"0.02em", transition:"color 0.2s,border-color 0.2s,transform 0.2s", display:"inline-block" }}
                    onMouseEnter={(e) => { const el=e.currentTarget as HTMLElement; el.style.color="#eab308"; el.style.borderColor="#eab308"; el.style.transform="translateY(-2px)"; }}
                    onMouseLeave={(e) => { const el=e.currentTarget as HTMLElement; el.style.color="#737373"; el.style.borderColor="#262626"; el.style.transform="translateY(0)"; }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
