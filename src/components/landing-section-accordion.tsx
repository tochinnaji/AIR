"use client";

import { useState } from "react";

const resumeSections = [
  {
    title: "Contact",
    target: "#resume-example",
    description: "Add your name and a way to reach you, so employers know who the resume belongs to and how to contact you.",
  },
  {
    title: "Summary",
    target: "#fact-first-ai",
    description: "Introduce your role and experience in a few lines. You can review an AI rewrite before deciding whether to use it.",
  },
  {
    title: "Experience",
    target: "#fact-first-ai",
    description: "Describe your roles and accomplishments. Forme can suggest clearer wording while keeping your details intact.",
  },
  {
    title: "Education and skills",
    target: "#templates",
    description: "Show where you studied and the skills you use, then see them in a readable resume layout.",
  },
];

export function LandingSectionAccordion() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="landing-workflow-list" aria-label="Resume sections in Forme" role="list">
      {resumeSections.map(({ title, target, description }) => {
        const isExpanded = expanded === title;
        const panelId = `landing-section-${title.toLowerCase().replaceAll(" ", "-")}`;

        const number = String(resumeSections.findIndex((section) => section.title === title) + 1).padStart(2, "0");

        return (
          <div className="landing-workflow-item" key={title} role="listitem">
            <div className="landing-workflow-item-head">
              <span className="landing-workflow-number" aria-hidden="true">{number}</span>
              <h3><a className="landing-workflow-link" href={target}>{title}</a></h3>
              <button
                className="landing-workflow-toggle"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                aria-label={`${isExpanded ? "Hide" : "Show"} ${title.toLowerCase()} explanation`}
                onClick={() => setExpanded(isExpanded ? null : title)}
              >
                <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
              </button>
            </div>
            <div className="landing-workflow-description" id={panelId} hidden={!isExpanded}>
              {description}
            </div>
          </div>
        );
      })}
    </div>
  );
}
