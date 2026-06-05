import { motion } from "framer-motion";
import { MapPin, CircleDollarSign, CalendarDays } from "lucide-react";
import { packages } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";
import CtaButton from "../common/CtaButton";

export default function Packages() {
  return (
    <section id="packages" className="packages section-pad">
      <div className="container section-head">
        <div>
          <SectionLabel>Tour Package</SectionLabel>
          <h2>Our Exclusive Tour Packages</h2>
        </div>
        <CtaButton href="#packages" label="Explore All Packages" soft />
      </div>

      <div className="container package-grid">
        {packages.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <motion.article
              className="package-card"
              whileHover={{ y: -7 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>
                <MapPin size={20} />
                {item.location}
              </p>
              <p>
                <CircleDollarSign size={20} />
                Start From {item.price}
              </p>
              <p>
                <CalendarDays size={20} />
                {item.days}
              </p>
              <a href="#contact">View Package Details</a>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
