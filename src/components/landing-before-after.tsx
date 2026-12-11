"use client";

import { motion, useReducedMotion } from "motion/react";

const original = "Worked with research and product teams to improve the onboarding experience.";
const suggestion = "Collaborated with research and product teams to improve the onboarding experience.";

export function LandingBeforeAfter() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reduceMotion ? undefined : { duration: 0.52, delay, ease: [0.22, 0.61, 0.36, 1] as const },
  });

  return <section className="site-before-after" aria-labelledby="before-after-title">
    <div className="site-before-after-inner">
      <motion.div className="site-before-after-heading" {...reveal(0)}>
        <h2 id="before-after-title">A clearer sentence. The same experience.</h2>
        <p>This example changes the phrasing while keeping the original contribution intact. Review any suggestion before you decide what goes into your resume.</p>
      </motion.div>
      <div className="site-comparison" aria-label="Before and after example of an AI rewrite">
        <motion.article className="site-comparison-original" {...reveal(0.08)}>
          <span>Your original</span>
          <p>{original}</p>
        </motion.article>
        <motion.div className="site-comparison-connector" aria-hidden="true" {...reveal(0.14)}><span/></motion.div>
        <motion.article className="site-comparison-suggestion" {...reveal(0.2)}>
          <span>Example suggestion</span>
          <p>{suggestion}</p>
          <small>No new outcome, employer, date, or number is added.</small>
        </motion.article>
      </div>
    </div>
  </section>;
}
