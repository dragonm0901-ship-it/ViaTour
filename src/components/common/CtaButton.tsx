import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const ctaButtonCircleVariants = {
  hidden: {
    backgroundColor: "#4094ff",
    scale: 1,
  },
  rest: {
    backgroundColor: "#4094ff",
    scale: 1,
  },
  circle: {
    backgroundColor: "#4094ff",
    scale: 1,
  },
  expanded: {
    backgroundColor: "#4094ff",
    scale: 1,
  },
  hover: {
    backgroundColor: "#1a77ed",
    scale: 1.12,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

const ctaArrowOutgoingVariants = {
  hidden: {
    x: "0%",
    y: "0%",
    color: "#ffffff",
  },
  rest: {
    x: "0%",
    y: "0%",
    color: "#ffffff",
  },
  circle: {
    x: "0%",
    y: "0%",
    color: "#ffffff",
  },
  expanded: {
    x: "0%",
    y: "0%",
    color: "#ffffff",
  },
  hover: {
    x: ["0%", "150%", "150%"],
    y: ["0%", "-150%", "-150%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

const ctaArrowIncomingVariants = {
  hidden: {
    x: "-150%",
    y: "150%",
    color: "#ffffff",
  },
  rest: {
    x: "-150%",
    y: "150%",
    color: "#ffffff",
  },
  circle: {
    x: "-150%",
    y: "150%",
    color: "#ffffff",
  },
  expanded: {
    x: "-150%",
    y: "150%",
    color: "#ffffff",
  },
  hover: {
    x: ["-150%", "-150%", "0%"],
    y: ["150%", "150%", "0%"],
    color: ["#ffffff", "#ffffff", "#ffffff"],
    transition: {
      duration: 0.45,
      times: [0, 0.4, 1],
      ease: "easeInOut" as const,
    },
  },
};

const buttonVariants = (soft: boolean) => ({
  hidden: {
    scale: 0,
    opacity: 0,
    backgroundColor: "rgba(255, 255, 255, 0)",
    borderColor: "rgba(255, 255, 255, 0)",
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0)",
    clipPath: "circle(22px at calc(100% - 28px) 28px)",
  },
  circle: {
    scale: 1,
    opacity: 1,
    backgroundColor: "rgba(255, 255, 255, 0)",
    borderColor: "rgba(255, 255, 255, 0)",
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0)",
    clipPath: "circle(22px at calc(100% - 28px) 28px)",
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
    }
  },
  expanded: {
    scale: 1,
    opacity: 1,
    backgroundColor: soft ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.96)",
    borderColor: soft ? "rgba(18, 25, 37, 0.11)" : "rgba(255, 255, 255, 0.62)",
    boxShadow: soft ? "0px 10px 30px rgba(0, 0, 0, 0)" : "0px 10px 30px rgba(0, 0, 0, 0.08)",
    clipPath: "circle(350px at calc(100% - 28px) 28px)",
    transition: {
      clipPath: {
        type: "spring" as const,
        stiffness: 70,
        damping: 10,
      },
      backgroundColor: { duration: 0.15 },
      borderColor: { duration: 0.15 },
      boxShadow: { duration: 0.15 },
    }
  },
  rest: {
    scale: 1,
    opacity: 1,
    backgroundColor: soft ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.96)",
    borderColor: soft ? "rgba(18, 25, 37, 0.11)" : "rgba(255, 255, 255, 0.62)",
    boxShadow: soft ? "0px 10px 30px rgba(0, 0, 0, 0)" : "0px 10px 30px rgba(0, 0, 0, 0.08)",
    clipPath: "circle(350px at calc(100% - 28px) 28px)",
  }
});

const textVariants = {
  hidden: {
    opacity: 0,
    x: -16,
  },
  circle: {
    opacity: 0,
    x: -16,
  },
  expanded: {
    opacity: 1,
    x: 0,
    transition: {
      opacity: { duration: 0.25, delay: 0.15 },
      x: { 
        type: "spring" as const, 
        stiffness: 90, 
        damping: 12, 
        delay: 0.1 
      },
    }
  },
  rest: {
    opacity: 1,
    x: 0,
  }
};

export default function CtaButton({
  href,
  label,
  className = "",
  soft = false,
  popOnStart = false,
  delay = 0,
}: {
  href: string;
  label: string;
  className?: string;
  soft?: boolean;
  popOnStart?: boolean;
  delay?: number;
}) {
  const [variant, setVariant] = useState<"hidden" | "circle" | "expanded" | "rest">(
    popOnStart ? "hidden" : "rest"
  );

  useEffect(() => {
    if (!popOnStart) return;
    let isMounted = true;
    const sequence = async () => {
      await new Promise((resolve) => setTimeout(resolve, delay * 1000));
      if (!isMounted) return;
      setVariant("circle");
      await new Promise((resolve) => setTimeout(resolve, 150));
      if (!isMounted) return;
      setVariant("expanded");
    };
    sequence();
    return () => {
      isMounted = false;
    };
  }, [popOnStart, delay]);

  return (
    <motion.a
      className={`cta ${soft ? "soft" : ""} ${className}`}
      href={href}
      whileHover="hover"
      variants={buttonVariants(soft)}
      initial={popOnStart ? "hidden" : "rest"}
      animate={variant}
    >
      <motion.span
        variants={textVariants}
        style={popOnStart ? { overflow: "hidden", whiteSpace: "nowrap" } : undefined}
      >
        {label}
      </motion.span>
      <motion.i variants={ctaButtonCircleVariants}>
        <motion.span variants={ctaArrowOutgoingVariants} className="arrow-icon">
          <ArrowUpRight size={22} />
        </motion.span>
        <motion.span variants={ctaArrowIncomingVariants} className="arrow-icon">
          <ArrowUpRight size={22} />
        </motion.span>
      </motion.i>
    </motion.a>
  );
}

