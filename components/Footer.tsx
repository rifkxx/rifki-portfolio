export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop:"0.5px solid #1a1a1a", padding:"2rem", maxWidth:"1100px", margin:"0 auto" }}>
      <div className="reveal" style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"1rem" }}>
        <p style={{ fontSize:"12px", color:"#404040", letterSpacing:"0.04em" }}>
          © {year} Rifki Agung Sholahuddin. All Rights Reserved.
        </p>
        <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
          <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:"#eab308", display:"inline-block" }} />
          <span style={{ fontSize:"12px", color:"#404040", letterSpacing:"0.04em" }}>
            Sukabumi, ID · Available for Remote Work
          </span>
        </div>
      </div>
    </footer>
  );
}
