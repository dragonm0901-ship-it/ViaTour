import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { asset } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";
import CtaButton from "../common/CtaButton";
import CountUp from "../common/CountUp";
import TypingText from "../common/TypingText";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Only apply scroll parallax on desktop/tablet screens (above 700px)
    mm.add("(min-width: 701px)", () => {
      // Left photo/stat column translates upwards on scroll
      gsap.fromTo(
        leftCardRef.current,
        { y: 40 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Center main photo translates downwards slightly and scales up for perspective
      gsap.fromTo(
        centerCardRef.current,
        { y: -30, scale: 0.98 },
        {
          y: 30,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      // Right photo/stat column translates upwards at a slightly different rate
      gsap.fromTo(
        rightCardRef.current,
        { y: 60 },
        {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    });

    // Mobile screens: Keep it static and clean to prevent overlapping/clipping
    mm.add("(max-width: 700px)", () => {
      gsap.set([leftCardRef.current, centerCardRef.current, rightCardRef.current], {
        y: 0,
        scale: 1,
      });
    });

    return () => mm.revert(); // Clean up GSAP matchMedia on unmount
  }, []);

  return (
    <section id="about" className="about section-pad" ref={containerRef}>
      <div className="container intro center">
        <Reveal>
          <SectionLabel>
            <TypingText text="Who We Are" delay={0.15} />
          </SectionLabel>
          <h2>
            <TypingText
              text="Founded in 2010, our journey began with a Single vision to redefine meaningful exploration. Today, we're trusted name in curated luxury expeditions worldwide"
              delay={0.35}
            />
          </h2>
          <CtaButton href="#about" label="More About Us" soft />
        </Reveal>
      </div>

      <div className="container stats-grid">
        <div ref={leftCardRef} style={{ height: "100%" }}>
          <Reveal className="stat-card side-stat" delay={0.05}>
            <div className="stat-info">
              <p className="stat-number">
                <CountUp value={5000} />
                <span>+</span>
              </p>
              <p>Our Happy Travelers</p>
            </div>
            <img
              src={asset("306dDQnQVaT2ZlNJxO1iTqdb4M.png")}
              alt="Travelers sitting near a tent"
            />
          </Reveal>
        </div>

        <div ref={centerCardRef} style={{ height: "100%" }}>
          <Reveal className="center-photo" delay={0.12}>
            <img
              src={asset("B83SYppBA2cUnrJ7fGiwVcT2srA.png")}
              alt="Two backpackers in the mountains"
            />
          </Reveal>
        </div>

        <div ref={rightCardRef} style={{ height: "100%" }}>
          <Reveal className="stat-card side-stat right-stat" delay={0.18}>
            <img
              src={asset("EMZmZ8f4R9P1GJrfP2jqzmWJMQ.png")}
              alt="Two hikers in climbing gear"
            />
            <div className="stat-info">
              <p className="stat-number">
                <CountUp value={100} />
                <span>%</span>
              </p>
              <p>Customer Satisfaction</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
