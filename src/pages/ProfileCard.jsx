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
          src="https://bipard.bihar.gov.in/static/media/Kanisk.08fad644a186ed38c0f6.webp"
          alt="profile"
          style={styles.avatar}
        />

        <h2 style={styles.h2}>Mr. Kanishk Kumar Singh</h2>
        <p style={styles.p}>Senior Assistant Director, BIPARD<br/>Gaya, Bihar</p>

        <div style={styles.links}>
          <a href="mailto:kanishk.ksingh2043@gov.in">
            <FaEnvelope /> kanishk.ksingh2043@gov.in
          </a>

          <a href="mailto:kanishkdse@gmail.com">
            <FaEnvelope /> kanishkdse@gmail.com
          </a>

          <a
            href="http://linkedin.com/in/kanishk-singh-696b1212"
            target="_blank"
          >
            <FaLinkedin /> LinkedIn
          </a>

            <a href="tel:+917543028250">
            <FaPhone /> +91 7543028250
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
  },
    h2: {
        color: "#555",
    fontSize: 22,
    margin: "12px 0 6px"
  },
    p: {
    fontSize: 14,
    color: "#555",
    margin: 0
  }
 
};
