import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ResumePreview } from "@/components/resume-preview";
import { LandingHeader } from "@/components/landing-header";
import { LandingSectionList } from "@/components/landing-section-list";
import { LandingFeaturePanels } from "@/components/landing-feature-panels";
import { LandingBeforeAfter } from "@/components/landing-before-after";
import { LandingFaq } from "@/components/landing-faq";
import { LandingMotionLink, LandingReveal } from "@/components/landing-motion";
import { landingJordanResume, landingTayoResume } from "@/lib/landing-resumes";

export const metadata: Metadata = {
  title: "Forme | Your experience, well told",
  description: "Build a clear, ATS-friendly resume from your real experience, with guided sections and optional AI suggestions you control.",
};

const templateExamples = [
  { name: "Classic", description: "A traditional serif with clear section rules.", resume: { ...landingJordanResume, template: "classic" as const, accent: "#1F2937", font: "source-serif" } },
  { name: "Modern", description: "A clean sans serif for a contemporary application.", resume: { ...landingJordanResume, template: "modern" as const, accent: "#1E3A5F", font: "source-sans" } },
  { name: "Compact", description: "A tighter layout for a concise work history.", resume: { ...landingJordanResume, template: "compact" as const, accent: "#0F766E", font: "ibm-plex", spacing: "compact" as const } },
];

export default function LandingPage() {
  return <main className="site-landing">
    <LandingHeader/>

    <section className="site-hero" aria-labelledby="site-hero-title">
      <div className="site-hero-inner">
        <LandingReveal className="site-hero-copy">
          <h1 id="site-hero-title">Your experience,<br/><span>well told.</span></h1>
          <p>Built for job seekers, students, part-time students, and career changers shaping real experience into clear, ATS-friendly resumes.</p>
          <div className="site-hero-actions">
            <LandingMotionLink className="site-button site-button-primary" href="/app">Build my resume</LandingMotionLink>
            <a className="site-text-link" href="#how-it-works">See how it works <ArrowDown size={17} strokeWidth={1.8} aria-hidden="true"/></a>
          </div>
        </LandingReveal>
        <LandingReveal className="site-hero-visual" delay={0.12}>
        <figure className="site-hero-resume" aria-label="Illustrative resume example using Forme's actual resume preview">
          <figcaption><span>Example resume · Tayo Adebayo</span><span>A4 · Classic</span></figcaption>
          <div className="site-hero-paper"><ResumePreview resume={landingTayoResume}/></div>
        </figure>
        </LandingReveal>
      </div>
    </section>

    <section className="site-guided" id="how-it-works" aria-labelledby="site-guided-title">
      <LandingReveal className="site-guided-copy">
        <h2 id="site-guided-title">A good resume starts with your story, not a blank page.</h2>
        <p>Forme gives each part of your experience a clear place. Move through the sections, add what you know, and see the resume take shape as you go.</p>
      </LandingReveal>
      <LandingSectionList/>
    </section>

    <section className="site-facts" id="fact-preserving" aria-labelledby="site-facts-title">
      <div className="site-facts-inner">
        <LandingReveal className="site-facts-copy">
          <h2 id="site-facts-title">A clearer sentence.<br/>Still your experience.</h2>
          <p>Optional AI suggestions work from the details you provide. They do not invent employers, dates, skills, or results, and they do not replace your writing until you choose to accept a suggestion.</p>
        </LandingReveal>
        <LandingReveal className="site-fact-list" ariaLabel="Details that remain yours" role="list" delay={0.12}>
          <span role="listitem">Your roles and dates</span>
          <span role="listitem">Your contributions</span>
          <span role="listitem">Your skills and outcomes</span>
        </LandingReveal>
      </div>
    </section>

    <section className="site-features" id="features" aria-labelledby="site-features-title">
      <LandingReveal className="site-section-heading">
        <h2 id="site-features-title">Everything you need to keep moving.</h2>
        <p>Start with a new draft or bring in the one you already have. Keep it current, then export it when you are ready.</p>
      </LandingReveal>
      <LandingFeaturePanels/>
    </section>

    <LandingBeforeAfter/>

    <section className="site-templates" id="templates" aria-labelledby="site-templates-title">
      <LandingReveal className="site-section-heading">
        <h2 id="site-templates-title">One column. Clear on screen and on paper.</h2>
        <p>Choose a restrained style for your resume. Each example uses the same real renderer and single-column structure.</p>
      </LandingReveal>
      <div className="site-template-grid">
        {templateExamples.map(({ name, description, resume }) => <article className={`site-template site-template-${name.toLowerCase()}`} key={name}>
          <div className="site-template-paper"><ResumePreview resume={resume}/></div>
          <div className="site-template-caption"><h3>{name}</h3><p>{description}</p></div>
        </article>)}
      </div>
      <p className="site-export-note">One PDF or DOCX export is free per account. After that, unlimited exports cost ₦1,500 once.</p>
    </section>

    <section className="site-ownership" id="privacy" aria-labelledby="site-ownership-title">
      <div className="site-ownership-inner">
        <LandingReveal className="site-ownership-copy">
          <h2 id="site-ownership-title">Your resume stays in your hands.</h2>
          <p>Review every AI suggestion before accepting it. Choose when to export or share your resume, and read the Privacy notice to understand how Forme handles your data.</p>
          <a className="site-ownership-link" href="/privacy">Read the Privacy notice <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true"/></a>
        </LandingReveal>
        <LandingReveal className="site-ownership-points" delay={0.1}>
          <p>Your original wording remains until you accept a change.</p>
          <p>You decide what to include and when to share it.</p>
        </LandingReveal>
      </div>
    </section>

    <LandingFaq/>

    <section className="site-finish" aria-labelledby="site-finish-title">
      <div>
        <h2 id="site-finish-title">Make room for<br/>what you have done.</h2>
        <p>Build from the details you know. Review every line before you share it.</p>
      </div>
      <LandingMotionLink className="site-button site-button-finish" href="/app">Build my resume</LandingMotionLink>
    </section>

    <footer className="site-footer">
      <a href="/" className="site-brand" aria-label="Forme home"><span className="brand-mark" aria-hidden="true">f</span><span>forme</span></a>
      <p>Built from your experience. Reviewed by you.</p>
      <nav aria-label="Footer navigation"><a href="#templates">Resume styles</a><a href="/signin">Sign in</a><a href="/privacy">Privacy notice</a></nav>
    </footer>
    <ThemeToggle/>
  </main>;
}
