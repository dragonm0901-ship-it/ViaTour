import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { asset } from "../../data/travelData";

export default function QuoteStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Track the vertical scroll position of the quote strip section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Translate the background image vertically from -15% to 15% as the user scrolls
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section 
      ref={containerRef} 
      className="quote-strip" 
      style={{ position: "relative", overflow: "hidden" }}
    >
      <motion.img
        src={asset("j1kzfDKG6jA0xx0Ri8ekkMxvogo.png")}
        alt="Antarctica luxury expedition"
        style={{
          y,
          position: "absolute",
          top: "-15%",
          left: 0,
          width: "100%",
          height: "130%",
          objectFit: "cover",
          objectPosition: "center",
          zIndex: 0,
        }}
      />
      <motion.div
        className="glass-quote"
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          type: "spring",
          stiffness: 70,
          damping: 14,
          delay: 0.15,
        }}
      >
        <div className="stars" aria-label="Five stars">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={25} fill="currentColor" />
          ))}
        </div>
        <p>
          &ldquo;We thought we knew what luxury meant. Then Viatour took us
          to Antarctica.&rdquo;
        </p>
        <strong>Rosa Steven</strong>
        <span>Tokyo, Japan</span>
      </motion.div>
    </section>
  );
}
