"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";

const resumeSections = [
  { title: "Contact", target: "#features" },
  { title: "Summary", target: "#features" },
  { title: "Experience", target: "#fact-preserving" },
  { title: "Education and skills", target: "#templates" },
];

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
};

export function LandingSectionList() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="landing-workflow-list"
      aria-label="Resume sections in Forme"
      role="list"
      variants={listVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
    >
      {resumeSections.map(({ title, target }, index) => (
        <motion.div className="landing-workflow-item" key={title} role="listitem" variants={itemVariants}>
          <div className="landing-workflow-item-head">
            <span className="landing-workflow-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3><a className="landing-workflow-link" href={target}>{title}</a></h3>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
