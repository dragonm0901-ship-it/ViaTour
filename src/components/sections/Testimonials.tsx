import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";

const leftButtonVariants = {
  rest: {
    backgroundColor: "#4094ff",
    y: 0,
    scale: 1,
  },
  hover: {
    backgroundColor: "#1a77ed",
    y: -2,
    scale: 1.12,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

const leftArrowOutgoingVariants = {
  rest: {
    x: "0%",
    color: "#ffffff",
  },
  hover: {
    x: ["0%", "-150%", "-150%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

const leftArrowIncomingVariants = {
  rest: {
    x: "150%",
    color: "#ffffff",
  },
  hover: {
    x: ["150%", "150%", "0%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

const rightButtonVariants = {
  rest: {
    backgroundColor: "#4094ff",
    y: 0,
    scale: 1,
  },
  hover: {
    backgroundColor: "#1a77ed",
    y: -2,
    scale: 1.12,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

const rightArrowOutgoingVariants = {
  rest: {
    x: "0%",
    color: "#ffffff",
  },
  hover: {
    x: ["0%", "150%", "150%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

const rightArrowIncomingVariants = {
  rest: {
    x: "-150%",
    color: "#ffffff",
  },
  hover: {
    x: ["-150%", "-150%", "0%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonial = testimonials[activeTestimonial];

  const moveTestimonial = (direction: 1 | -1) => {
    setActiveTestimonial((current) => {
      const next = current + direction;
      if (next < 0) return testimonials.length - 1;
      if (next >= testimonials.length) return 0;
      return next;
    });
  };

  return (
    <section className="testimonials section-pad">
      <div className="container section-head">
        <div>
          <SectionLabel>Testimonials</SectionLabel>
          <h2>
            Our Clients Share
            <br />
            Their Moments
          </h2>
        </div>
        <div className="arrow-pair" aria-label="Testimonial controls">
          <motion.button
            type="button"
            onClick={() => moveTestimonial(-1)}
            variants={leftButtonVariants}
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            <motion.span variants={leftArrowOutgoingVariants} className="arrow-icon">
              <ChevronLeft size={21} />
            </motion.span>
            <motion.span variants={leftArrowIncomingVariants} className="arrow-icon">
              <ChevronLeft size={21} />
            </motion.span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => moveTestimonial(1)}
            variants={rightButtonVariants}
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            <motion.span variants={rightArrowOutgoingVariants} className="arrow-icon">
              <ChevronRight size={21} />
            </motion.span>
            <motion.span variants={rightArrowIncomingVariants} className="arrow-icon">
              <ChevronRight size={21} />
            </motion.span>
          </motion.button>
        </div>
      </div>

      <div className="container testimonial-card">
        <motion.div
          key={testimonial.quote}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="testimonial-copy"
        >
          <div className="stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={30} fill="currentColor" />
            ))}
          </div>
          <Quote className="quote-icon" size={48} />
          <p>&ldquo;{testimonial.quote}&rdquo;</p>
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </motion.div>
        <motion.img
          key={testimonial.image}
          src={testimonial.image}
          alt={testimonial.name}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </section>
  );
}
