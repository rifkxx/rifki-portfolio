"use client";

import { useState } from "react";

const subjects = ["Project Collaboration", "Job Opportunity", "Freelance Work", "General Inquiry"];
const socialLinks = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/in/" },
  { label: "Instagram", href: "https://instagram.com/kiilowkey_" },
];

export default function Contact() {
  const [form, setForm] = useState({ name:"", email:"", subject:subjects[0], message:"" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string|null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false); setSent(true);
    setForm({ name:"", email:"", subject:subjects[0], message:"" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = (name: string): React.CSSProperties => ({
    width:"100%", background: focused===name ? "#161616" : "#111",
    border:`0.5px solid ${focused===name ? "#eab308" : "#262626"}`,
    borderRadius:"6px", padding:"11px 16px", fontSize:"14px",
    color:"#f5f5f5", fontFamily:"inherit", outline:"none",
    transition:"background 0.2s,border-color 0.2s",
    boxSizing:"border-box",
  });

  return (
    <section id="contact" style={{ padding:"6rem 2rem", borderTop:"0.5px solid #1a1a1a", maxWidth:"1100px", margin:"0 auto" }}>
      <p className="reveal" style={{ fontSize:"11px", letterSpacing:"0.12em", textTransform:"uppercase", color:"#404040", marginBottom:"2rem" }}>Contact</p>

      <h2 className="reveal delay-1" style={{ fontSize:"clamp(32px,6vw,64px)", fontWeight:500, lineHeight:1.05, letterSpacing:"-0.025em", color:"#f5f5f5", marginBottom:"1rem" }}>
        Let&apos;s build<br/>something together.
      </h2>
      <p className="reveal delay-2" style={{ fontSize:"15px", color:"#737373", lineHeight:1.7, maxWidth:"380px", marginBottom:"4rem" }}>
        Open for collaborations, freelance work, and new opportunities. Drop a message and I&apos;ll get back to you.
      </p>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"4rem" }}>
        {/* Form */}
        <div className="reveal delay-2" style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
            {["name","email"].map((field) => (
              <div key={field} style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                <label style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252" }}>{field}</label>
                <input type={field==="email"?"email":"text"} name={field} value={form[field as keyof typeof form]}
                  onChange={handleChange} onFocus={()=>setFocused(field)} onBlur={()=>setFocused(null)}
                  placeholder={field==="email"?"your@email.com":"Your name"} style={inputStyle(field)} />
              </div>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
            <label style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252" }}>Subject</label>
            <select name="subject" value={form.subject} onChange={handleChange}
              onFocus={()=>setFocused("subject")} onBlur={()=>setFocused(null)}
              style={{ ...inputStyle("subject"), appearance:"none" } as React.CSSProperties}>
              {subjects.map((s) => <option key={s} value={s} style={{ background:"#111" }}>{s}</option>)}
            </select>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
            <label style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252" }}>Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={5}
              onFocus={()=>setFocused("message")} onBlur={()=>setFocused(null)}
              placeholder="Tell me about your project or idea..."
              style={{ ...inputStyle("message"), resize:"none" } as React.CSSProperties} />
          </div>

          <button onClick={handleSubmit} disabled={sending||sent} className="magnetic"
            style={{ padding:"12px 28px", fontSize:"13px", fontFamily:"inherit", letterSpacing:"0.04em", background:sent?"#1a1500":"#eab308", color:sent?"#eab308":"#0a0a0a", border:"none", borderRadius:"6px", fontWeight:600, alignSelf:"flex-start", opacity:sending?0.7:1, transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)", minWidth:"140px" }}
            onMouseEnter={(e) => { if(!sent)(e.currentTarget as HTMLElement).style.background="#ca9a04"; }}
            onMouseLeave={(e) => { if(!sent)(e.currentTarget as HTMLElement).style.background="#eab308"; }}>
            {sending?"Sending...":sent?"Sent ✓":"Send Message"}
          </button>
        </div>

        {/* Info */}
        <div className="reveal delay-3" style={{ display:"flex", flexDirection:"column", gap:"2.5rem" }}>
          <div>
            <p style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252", marginBottom:"10px" }}>Direct Email</p>
            <a href="mailto:rifki@email.com" className="underline-slide"
              style={{ fontSize:"15px", color:"#a3a3a3", textDecoration:"none", transition:"color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color="#f5f5f5"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color="#a3a3a3"; }}>
              rifki@email.com
            </a>
          </div>

          <div>
            <p style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252", marginBottom:"12px" }}>Social</p>
            <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:"10px", fontSize:"14px", color:"#525252", textDecoration:"none", transition:"color 0.2s,gap 0.3s" }}
                  onMouseEnter={(e) => { const el=e.currentTarget as HTMLElement; el.style.color="#eab308"; el.style.gap="14px"; }}
                  onMouseLeave={(e) => { const el=e.currentTarget as HTMLElement; el.style.color="#525252"; el.style.gap="10px"; }}>
                  <span style={{ width:"16px", height:"0.5px", background:"currentColor", display:"inline-block", flexShrink:0 }} />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div style={{ border:"0.5px solid #1a1a1a", borderRadius:"8px", padding:"1.25rem", transition:"border-color 0.3s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor="#eab308"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor="#1a1a1a"; }}>
            <p style={{ fontSize:"11px", letterSpacing:"0.08em", textTransform:"uppercase", color:"#525252", marginBottom:"8px" }}>Response time</p>
            <p style={{ fontSize:"14px", color:"#737373", lineHeight:1.6 }}>Usually within 24–48 hours. Available for remote work and collaboration.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
