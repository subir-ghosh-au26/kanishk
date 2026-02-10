import {
  FaEnvelope,
  FaLinkedinIn,
  FaPhoneAlt,
  FaGlobe
} from "react-icons/fa";

export default function ProfileCard() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src="https://bipard.bihar.gov.in/static/media/Kanisk.08fad644a186ed38c0f6.webp"
          alt="profile"
          style={styles.avatar}
        />

        <h2 style={styles.name}>Mr. Kanishk Kumar Singh</h2>
        <p style={styles.role}>Senior Assistant Director, BIPARD<br/>Gaya, Bihar</p>

        <div style={styles.iconRow}>
          <CircleIcon
            href="mailto:kanishkdse@gmail.com"
            bg="#ffffff"
            img="/gmail.png"
            label="Email"
          />

          <CircleIcon
            href="mailto:kanishk.ksingh2043@gov.in"
            bg="#ffffff"
            img="/govmail.png"
            label="Email"
          />

          <CircleIcon
            href="tel:+91 7543028250"
            bg="#25D366"
            icon={<FaPhoneAlt />}
            label="Call"
          />

          <CircleIcon
            href="http://linkedin.com/in/kanishk-singh-696b1212"
            bg="#0A66C2"
            icon={<FaLinkedinIn />}
            label="LinkedIn"
          />

          <CircleIcon
            href="https://kanishk-portfolio-five.vercel.app/"
            bg="#111827"
            icon={<FaGlobe />}
            label="Website"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Reusable Circular Icon ---------- */

function CircleIcon({ href, bg, label, icon, img }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      style={{
        ...styles.circle,
        background: bg
      }}
    >
      {img ? (
        <img
          src={img}
          alt={label}
          style={{
            width: 26,
            height: 26
          }}
        />
      ) : (
        icon
      )}
    </a>
  );
}

/* ---------- Styles ---------- */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2ff, #f8fafc)"
  },
  card: {
    width: 320,
    padding: 28,
    background: "#ffffff",
    borderRadius: 22,
    textAlign: "center",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)"
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: "50%",
    marginBottom: 14
  },
  name: {
    color: "#111827",
    fontSize: 22,
    margin: 0,
    fontWeight: 600
  },
  role: {
    marginTop: 6,
    color: "#6b7280",
    fontSize: 14
  },
  iconRow: {
    marginTop: 26,
    display: "flex",
    justifyContent: "space-between",
    padding: "0 6px"
  },
  circle: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    textDecoration: "none",
    boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
    transform: "scale(1.08)"
  }
};
