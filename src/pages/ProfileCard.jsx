import {
  FaEnvelope,
  FaLinkedin,
  FaPhone,
  FaGlobe
} from "react-icons/fa";

export default function ProfileCard() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          style={styles.avatar}
        />

        <h2>Subir Ghosh</h2>
        <p>Frontend Developer</p>

        <div style={styles.links}>
          <a href="mailto:subir@example.com">
            <FaEnvelope /> subir@example.com
          </a>

          <a href="tel:+919999999999">
            <FaPhone /> +91 99999 99999
          </a>

          <a
            href="https://www.linkedin.com/in/yourprofile"
            target="_blank"
          >
            <FaLinkedin /> LinkedIn
          </a>

          <a href="https://yourwebsite.com" target="_blank">
            <FaGlobe /> Website
          </a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8"
  },
  card: {
    width: 320,
    padding: 24,
    background: "#ffffff",
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)"
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: "50%",
    marginBottom: 12
  },
  links: {
    display: "flex",
    flexDirection: "column",
    gap: 14,
    marginTop: 20
  }
};
