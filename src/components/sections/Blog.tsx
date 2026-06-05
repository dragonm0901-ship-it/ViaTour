import { motion } from "framer-motion";
import { blogs } from "../../data/travelData";
import SectionLabel from "../common/SectionLabel";
import CtaButton from "../common/CtaButton";

// Custom animation variants for each blog card based on its index
const getBlogCardVariants = (index: number) => {
  if (index === 0) {
    // Card 1: Slide up from bottom
    return {
      hidden: { opacity: 0, y: 80 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      },
    };
  } else if (index === 1) {
    // Card 2: Slide in from the left
    return {
      hidden: { opacity: 0, x: -160 },
      visible: {
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      },
    };
  } else {
    // Card 3: Slide in from the right
    return {
      hidden: { opacity: 0, x: 160 },
      visible: {
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      },
    };
  }
};

export default function Blog() {
  return (
    <section id="blog" className="blog section-pad">
      <div className="container section-head">
        <div>
          <SectionLabel>Our Blog</SectionLabel>
          <h2>Explore Our Recent Blogs</h2>
        </div>
        <CtaButton href="#blog" label="View All Blogs" soft />
      </div>

      <div className="container blog-grid">
        {blogs.map((post, index) => {
          const variants = getBlogCardVariants(index);
          const isAltLayout = index % 2 !== 0;

          return (
            <motion.article
              key={post.title}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className={`blog-card ${isAltLayout ? "alt-layout" : ""}`}
              whileHover={{ y: -7 }}
              transition={{ type: "spring" as const, stiffness: 260, damping: 22 }}
            >
              <img src={post.image} alt={post.title} />
              <div className="blog-details">
                <span>{post.tag}</span>
                <h3>{post.title}</h3>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
