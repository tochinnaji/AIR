"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function LandingReveal({ children, className, delay = 0, ariaLabel, role }: { children: ReactNode; className?: string; delay?: number; ariaLabel?: string; role?: "list" | "group" }) {
  const reduceMotion = useReducedMotion();

  return <motion.div
    className={className}
    aria-label={ariaLabel}
    role={role}
    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.16 }}
    transition={reduceMotion ? undefined : { duration: 0.56, delay, ease: [0.22, 0.61, 0.36, 1] }}
  >{children}</motion.div>;
}

export function LandingMotionLink({ children, className, href }: { children: ReactNode; className: string; href: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.a className={className} href={href} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} transition={{ duration: 0.16 }}>
    {children}
  </motion.a>;
}
