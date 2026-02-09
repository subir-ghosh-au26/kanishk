import { QRCodeCanvas } from "qrcode.react";

export default function QRGenerator() {
  const profileUrl = "https://kanishk-phi.vercel.app/profile"; 
  
  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Scan My QR</h2>

      <QRCodeCanvas
  value={profileUrl}
  size={220}
  bgColor="#ffffff"
  fgColor="#01010aee"
  level="H"
  includeMargin={true}
  style={{ borderRadius: 20, boxShadow: "0 10px 25px rgba(0,0,0,0.15)" }}
/>

      <p style={{ marginTop: 10 }}>
        Scan to view my contact details
      </p>
    </div>
  );
}

