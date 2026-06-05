import { motion } from "framer-motion";
import { destinations } from "../../data/travelData";
import SectionLabel from "../common/SectionLabel";
import CtaButton from "../common/CtaButton";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    rotate: 2,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 90,
      damping: 14,
    },
  },
};

export default function Destinations() {
  return (
    <section id="destinations" className="destinations section-pad">
      <div className="container section-head">
        <div>
          <SectionLabel>Destinations</SectionLabel>
          <h2>Most Popular Destination</h2>
        </div>
        <CtaButton href="#destinations" label="View All Destinations" soft />
      </div>

      <motion.div
        className="container destination-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {destinations.map((item) => (
          <motion.article
            key={item.title}
            variants={cardVariants}
            className="destination-card"
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <img src={item.image} alt={item.title} />
            <span>{item.city}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.count}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
