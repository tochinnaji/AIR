"use client";

import { ArrowUpRight, FileDown, FileUp, History, ListChecks, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const features = [
  {
    id: "build",
    title: "Build from scratch",
    body: "A guided set of sections gives your experience a clear shape before you choose a template.",
    icon: ListChecks,
    visual: <div className="site-feature-section-list" aria-hidden="true"><span>Contact</span><span>Summary</span><span>Experience</span><span>Education · Skills</span></div>,
    action: "Start with your details",
    href: "/app",
  },
  {
    id: "import",
    title: "Import an existing resume",
    body: "Bring a text-based PDF or DOCX. Review the extracted details before adding them as a new draft.",
    icon: FileUp,
    visual: <div className="site-feature-file-types" aria-hidden="true"><span>PDF</span><span>DOCX</span></div>,
    action: "Open the workspace",
    href: "/app",
  },
  {
    id: "ai",
    title: "Improve wording with fact-preserving AI",
    body: "Get an optional rewrite of the details you provide. Accept it, reject it, or keep your original wording.",
    icon: Sparkles,
    visual: <p className="site-feature-quote" aria-hidden="true">“Your facts stay <mark>yours</mark>.”</p>,
    action: "How suggestions work",
    href: "#fact-preserving",
  },
  {
    id: "versions",
    title: "Keep versions as your story changes",
    body: "Save a checkpoint before a major edit, then restore an earlier resume when you need it.",
    icon: History,
    visual: <div className="site-feature-timeline" aria-hidden="true"><span>Saved checkpoint</span><span>Current resume</span></div>,
    action: "Explore version history",
    href: "/app",
  },
  {
    id: "exports",
    title: "Export a ready-to-send copy",
    body: "Choose PDF to share or DOCX to keep editing. One export is free per account; unlimited exports are ₦1,500 once.",
    icon: FileDown,
    visual: <div className="site-feature-export-types" aria-hidden="true"><span>PDF</span><span>DOCX</span></div>,
    action: "Build your resume",
    href: "/app",
  },
];

export function LandingFeaturePanels() {
  const reduceMotion = useReducedMotion();

  return <div className="site-feature-grid">
    {features.map(({ id, title, body, icon: Icon, visual, action, href }, index) => <motion.article
      className={`site-feature site-feature-${id}`}
      key={id}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={reduceMotion ? undefined : { duration: 0.52, delay: index * 0.07, ease: [0.22, 0.61, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
    >
      <div className="site-feature-top"><Icon size={22} strokeWidth={1.8} aria-hidden="true"/></div>
      <div className="site-feature-copy"><h3>{title}</h3><p>{body}</p></div>
      <div className={`site-feature-visual site-feature-visual-${id}`}>{visual}</div>
      <a href={href}>{action}<ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true"/></a>
    </motion.article>)}
  </div>;
}
