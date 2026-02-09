import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

export default function StyledQR() {
  const qrRef = useRef(null);
  const qrInstance = useRef(null);

  useEffect(() => {
    if (!qrRef.current) return;

    // Create QR only once
    if (!qrInstance.current) {
      qrInstance.current = new QRCodeStyling({
        width: 260,
        height: 260,
        data: "https://kanishk-phi.vercel.app/profile", // change after deploy
        margin: 10,

        dotsOptions: {
          color: "#002D62",
          type: "rounded"
        },

        cornersSquareOptions: {
          color: "#002D62",
          type: "extra-rounded"
        },

        cornersDotOptions: {
          color: "#002D62",
          type: "dot"
        },

        backgroundOptions: {
          color: "#ffffff"
        }
      });
    }

    // Clear & append safely
    qrRef.current.innerHTML = "";
    qrInstance.current.append(qrRef.current);
  }, []);

  const downloadQR = () => {
    if (!qrInstance.current) return;

    qrInstance.current.download({
      name: "my-profile-qr",
      extension: "png"
    });
  };

  return (
    <div style={styles.container}>
      <h2>Scan My QR</h2>

      <div ref={qrRef} style={styles.qrBox} />

      <button onClick={downloadQR} style={styles.button}>
        Download QR
      </button>

      <p style={{ marginTop: 10 }}>
        Scan to open my profile
      </p>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8"
  },
  qrBox: {
    padding: 16,
    borderRadius: 24,
    background: "#ffffff",
    boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
    marginBottom: 20
  },
  button: {
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    background: "#002D62",
    color: "#ffffff",
    fontSize: 14,
    cursor: "pointer"
  }
};
