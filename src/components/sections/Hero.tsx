import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";
import CtaButton from "../common/CtaButton";
import TypingText from "../common/TypingText";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const mountainRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax and fade animations driven by scrolling
    const ctx = gsap.context(() => {
      // 1. Sky scrolls down slightly slower (creates depth)
      gsap.to(skyRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // 2. Wordmark moves upwards behind the mountain
      gsap.to(wordmarkRef.current, {
        yPercent: -35,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // 3. Mountain moves down slightly slower than scroll (parallax)
      gsap.to(mountainRef.current, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // 4. Hero text copy and video fade out as we scroll down
      gsap.to([copyRef.current, videoRef.current], {
        yPercent: -12,
        opacity: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom 40%",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert(); // Clean up GSAP animations on unmount
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* 1. Sky Wrapper */}
      <div ref={skyRef} className="hero-sky-wrap" style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden", pointerEvents: "none" }}>
        <motion.img
          className="hero-sky"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          src={asset("FFJoPXwXsgrKy3on7W7Mty6w4.png")}
          alt=""
          initial={{ scale: 1.09, y: -42, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* 2. Wordmark Wrapper */}
      <div ref={wordmarkRef} className="hero-wordmark-wrap" style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}>
        <motion.div
          className="hero-wordmark"
          role="img"
          aria-label="Viatour"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { y: 150, opacity: 0 },
            visible: {
              y: 0,
              opacity: 1,
              transition: {
                duration: 1.8,
                delay: 1.4,
                ease: "easeOut",
                staggerChildren: 0.05,
                delayChildren: 1.4,
              },
            },
          }}
        >
          {"VIATOUR".split("").map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              variants={{
                hidden: { opacity: 0, filter: "blur(10px)", y: 15 },
                visible: { 
                  opacity: 1, 
                  filter: "blur(0px)", 
                  y: 0,
                  transition: { duration: 0.8, ease: "easeOut" }
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* 3. Mountain Wrapper */}
      <div ref={mountainRef} className="hero-mountain-wrap" style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
        <motion.img
          className="hero-mountain"
          src={asset("Mcwww36TT4ZTd5KAP5Af4Rg238.png")}
          alt=""
          initial={{ y: 220, scale: 1.03 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: "easeOut" }}
        />
      </div>

      {/* Background shade */}
      <div className="hero-shade" />

      {/* 4. Copy Wrapper */}
      <div ref={copyRef} className="hero-copy-wrap" style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}>
        <Reveal className="hero-copy">
          <SectionLabel light>Welcome to Viatour</SectionLabel>
          <h1>
            <TypingText text="Explore beyond the map With Viatour" delay={0.4} />
          </h1>
          <CtaButton href="#destinations" label="Explore Destination" />
        </Reveal>
      </div>

      {/* 5. Video Wrapper */}
      <div ref={videoRef} className="hero-video-wrap" style={{ position: "absolute", inset: 0, zIndex: 6, pointerEvents: "none" }}>
        <motion.a
          className="hero-video"
          href="#video"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, scale: 1.02 }}
        >
          <video
            src={asset("1rOteNdExvGNxRVmRvkfchCwa48.mp4")}
            muted
            loop
            autoPlay
            playsInline
            poster={asset("EMZmZ8f4R9P1GJrfP2jqzmWJMQ.png")}
          />
          <span className="play-badge">
            <Play size={14} fill="currentColor" />
          </span>
          <span>Watch the Video</span>
        </motion.a>
      </div>
    </section>
  );
}
