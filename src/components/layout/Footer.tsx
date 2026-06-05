import { asset } from "../../data/travelData";
import CtaButton from "../common/CtaButton";
import { motion } from "framer-motion";

export default function Footer() {

  return (
    <footer id="contact" className="footer">
      <img src={asset("gijJCtLzshbUiiM6qsjNv5NGg.png")} alt="" />
      <div className="footer-shade" />
      <div className="footer-content">
        <nav aria-label="Footer navigation">
          <h3>Main Page</h3>
          {["Home", "About", "Package", "Destination", "Contact"].map((item) => (
            <a key={item} href={`#${item === "Home" ? "home" : item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <div className="footer-cta">
          <h2>
            Expedition Expertise
            <br />
            at Your Service
          </h2>
          <CtaButton href="#home" label="Begin Your Journey" />
        </div>
        <nav aria-label="Social links">
          <h3>Social Media</h3>
          {["Instagram", "Linkedin", "Facebook", "X"].map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </nav>
        <p className="copyright">&copy; 2026 Viatour. All Rights Reserved.</p>
        <div className="legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
        <motion.strong
          className="footer-wordmark"
          initial={{ y: "80%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
        >
          VIATOUR.
        </motion.strong>
      </div>
    </footer>
  );
}



