import { Fragment } from "react";
import type { CSSProperties } from "react";
import type { ResumeData, ResumeSection } from "@/lib/resume";
import { getResumeLocation, getResumePhone } from "@/lib/resume";

const resumeSections: ResumeSection[] = ["summary", "experience", "education", "skills", "projects", "extras"];

export function ResumePreview({ resume }: { resume: ResumeData }) {
  const renderSection = (section: ResumeSection) => {
    if (section === "summary") return resume.summary ? <section className="resume-section"><h3>Professional Summary</h3><p>{resume.summary}</p></section> : null;
    if (section === "experience") return resume.experience.some((entry) => entry.role || entry.company) ? <section className="resume-section"><h3>Experience</h3>{resume.experience.filter((entry) => entry.role || entry.company).map((entry, index) => <div className="resume-job" key={index}><div className="resume-job-title"><span>{entry.role}</span><span>{[entry.start, entry.end].filter(Boolean).join(" – ")}</span></div><div className="resume-job-meta">{[entry.company, entry.location].filter(Boolean).join(" · ")}</div>{entry.bullets.some(Boolean) && <ul className="resume-bullets">{entry.bullets.filter(Boolean).map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}</ul>}</div>)}</section> : null;
    if (section === "education") return resume.education.some((entry) => entry.school || entry.degree) ? <section className="resume-section"><h3>Education</h3>{resume.education.filter((entry) => entry.school || entry.degree).map((entry, index) => <div className="resume-job" key={index}><div className="resume-job-title"><span>{entry.degree}</span><span>{[entry.start, entry.end].filter(Boolean).join(" – ")}</span></div><div className="resume-job-meta">{[entry.school, entry.location].filter(Boolean).join(" · ")}</div></div>)}</section> : null;
    if (section === "skills") return resume.skills.length ? <section className="resume-section"><h3>Skills</h3><div className="skills-list">{resume.skills.map((skill, index) => <span key={index}>{skill}</span>)}</div></section> : null;
    if (section === "projects") return resume.projects.some(Boolean) ? <section className="resume-section"><h3>Projects</h3><ul className="resume-bullets">{resume.projects.filter(Boolean).map((project, index) => <li key={index}>{project}</li>)}</ul></section> : null;
    return <>{resume.certifications.length > 0 && <section className="resume-section"><h3>Certifications</h3><div className="skills-list">{resume.certifications.map((item, index) => <span key={index}>{item}</span>)}</div></section>}{resume.languages.length > 0 && <section className="resume-section"><h3>Languages</h3><div className="skills-list">{resume.languages.map((item, index) => <span key={index}>{item}</span>)}</div></section>}</>;
  };
  const order = Array.isArray(resume.sectionOrder) ? resume.sectionOrder.filter((section): section is ResumeSection => resumeSections.includes(section)) : [];
  const fullOrder = [...new Set([...order, ...resumeSections.filter((section) => !order.includes(section))])];
  return <article className={`resume-page ${resume.template} ${resume.spacing} ${resume.paperSize ?? "a4"}`} style={{ "--accent": resume.accent, fontFamily: getResumeFontFamily(resume.font) } as CSSProperties}><h2 className="resume-name">{resume.fullName || "Your name"}</h2><div className="resume-role">{resume.role || "Professional title"}</div><div className="resume-contact">{[resume.email, getResumePhone(resume), getResumeLocation(resume), resume.website].filter(Boolean).map((item, index) => <span key={index}>{item}</span>)}</div>{fullOrder.map((section) => <Fragment key={section}>{renderSection(section)}</Fragment>)}</article>;
}

function getResumeFontFamily(font: string) {
  if (font === "Source Sans 3" || font === "source-sans") return "Arial, Helvetica, sans-serif";
  if (font === "IBM Plex Sans" || font === "ibm-plex") return "'Courier New', monospace";
  return "Georgia, 'Times New Roman', serif";
}
