import type { Metadata } from "next";
import { ThemeToggle } from "@/components/theme-toggle";
import { ResumePreview } from "@/components/resume-preview";
import { LandingSectionAccordion } from "@/components/landing-section-accordion";
import { initialResume, type ResumeData } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Forme | Build a resume from your real experience",
  description: "Shape your experience into a clear resume with guided sections, honest AI suggestions, ATS-friendly templates, and PDF or DOCX exports.",
};

const exampleResume: ResumeData = {
  ...initialResume,
  id: "forme-landing-example",
  title: "Example resume",
  fullName: "Tomi Adebayo",
  role: "Product Designer",
  email: "tomi.adebayo@example.com",
  phone: "+234 800 000 0000",
  phoneCountryCode: "+234",
  location: "Lagos",
  locationRegion: "Nigeria",
  website: "tomiadebayo.example",
  summary: "Product designer who turns research, interaction design, and collaboration into clear digital products.",
  experience: [{ role: "Product Designer", company: "Northstar Studio", location: "Lagos", start: "2021", end: "Present", bullets: ["Worked with research and product teams to improve the onboarding experience.", "Turned user feedback into clear interaction patterns for the product."] }],
  education: [{ school: "University of Lagos", degree: "B.Des., Industrial Design", location: "Lagos", start: "2017", end: "2021" }],
  skills: ["Product strategy", "User research", "Interaction design", "Prototyping"],
  projects: [],
  certifications: [],
  languages: [],
};

const templates = [
  { name: "Classic", note: "A traditional serif for a formal feel.", resume: { ...exampleResume, template: "classic" as const, accent: "#1F2937", font: "source-serif" } },
  { name: "Modern", note: "A clean sans serif with a restrained rule.", resume: { ...exampleResume, template: "modern" as const, accent: "#1E3A5F", font: "source-sans" } },
  { name: "Compact", note: "A tighter layout for concise experience.", resume: { ...exampleResume, template: "compact" as const, accent: "#0F766E", font: "ibm-plex", spacing: "compact" as const } },
];

export default function LandingPage() {
  return <main className="landing-page">
    <header className="landing-header">
      <a href="/" className="brand landing-brand" aria-label="Forme home"><span className="brand-mark" aria-hidden="true">f</span> forme</a>
      <nav className="landing-nav" aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#fact-first-ai">Fact-first AI</a>
        <a href="#templates">Templates and exports</a>
      </nav>
      <a className="landing-signin" href="/signin">Sign in</a>
    </header>

    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="landing-hero-inner">
        <div className="landing-hero-copy">
          <p className="landing-kicker">A resume built from your real experience</p>
          <h1 id="landing-title">Your work,<br/><span>well told.</span></h1>
          <p className="landing-lede">A guided resume workspace for students, career changers, and experienced professionals. Start with your real details; get a clear page without inventing a thing.</p>
          <div className="landing-hero-actions"><a className="landing-primary-cta" href="/builder">Build my resume</a><a className="landing-secondary-cta" href="#templates">See the resume styles</a></div>
          <p className="landing-note">One AI rewrite and one export are free per account.</p>
        </div>
        <figure className="landing-hero-art" id="resume-example" aria-label="Example of a Forme resume preview">
          <figcaption className="landing-preview-caption"><span className="landing-preview-label">A finished page, built from real details</span><strong>From the first section<br/>to the final page.</strong><span className="landing-preview-meta">Example resume · A4 · Classic</span></figcaption>
          <div className="landing-paper-frame landing-hero-paper"><ResumePreview resume={exampleResume}/></div>
        </figure>
      </div>
    </section>

    <section className="landing-audience landing-section" aria-labelledby="audience-title">
      <div className="landing-section-intro">
        <h2 id="audience-title">For the first application, a career shift, and everything after.</h2>
        <p>Whether you are applying for your first role or bringing years of work into focus, Forme gives your experience a clear, readable structure.</p>
      </div>
      <div className="landing-audience-list">
        <article><span className="landing-audience-index">01</span><div><h3>Starting out</h3><p>Give coursework, projects, volunteering, and early roles a clear place on the page.</p></div><span className="landing-card-mark" aria-hidden="true">First role</span></article>
        <article><span className="landing-audience-index">02</span><div><h3>Changing direction</h3><p>Bring transferable skills and relevant work forward for a new kind of role.</p></div><span className="landing-card-mark" aria-hidden="true">Next chapter</span></article>
        <article><span className="landing-audience-index">03</span><div><h3>Moving forward</h3><p>Shape a concise resume around the experience you want employers to notice.</p></div><span className="landing-card-mark" aria-hidden="true">More to show</span></article>
      </div>
    </section>

    <section className="landing-workflow landing-section" id="how-it-works" aria-labelledby="workflow-title">
      <div className="landing-workflow-copy">
        <h2 id="workflow-title">Start with prompts, not an empty page.</h2>
        <p>A blank document asks you to solve the structure and the writing at once. Forme guides you through focused sections, then shows each detail on a live resume preview. You stay in control of every line.</p>
      </div>
      <LandingSectionAccordion />
    </section>

    <section className="landing-ai landing-section" id="fact-first-ai" aria-labelledby="ai-title">
      <div className="landing-ai-heading"><h2 id="ai-title">Clearer wording. Same facts.</h2><p>Forme AI rewrites only what you provide. It won’t invent employers, dates, skills, or results. You review each suggestion before it goes into your resume.</p><p className="landing-ai-price">One AI rewrite is free per account. AI Premium is ₦3,000 per month.</p></div>
      <div className="landing-rewrite-example" aria-label="Example of a fact-preserving rewrite">
        <div className="landing-original"><span>Your words</span><p>Worked with research and product teams to improve the onboarding experience.</p></div>
        <div className="landing-rewrite-arrow" aria-hidden="true">→</div>
        <div className="landing-suggestion"><span>Example suggestion</span><p>Improved the onboarding experience in collaboration with research and product teams.</p><small>Rephrased from the details provided. No new result or number added.</small></div>
      </div>
    </section>

    <section className="landing-templates landing-section" id="templates" aria-labelledby="templates-title">
      <div className="landing-templates-heading"><div><h2 id="templates-title">Choose a look. Keep it readable.</h2></div><p>Three single-column styles keep the focus on your experience and work well on screen, in print, and with applicant tracking systems.</p></div>
      <div className="landing-template-grid">{templates.map(({ name, note, resume }) => <article className={`landing-template landing-template-${name.toLowerCase()}`} key={name}><div className="landing-template-paper landing-paper-frame" aria-hidden="true"><ResumePreview resume={resume}/></div><div className="landing-template-caption"><h3>{name}</h3><p>{note}</p></div></article>)}</div>
      <div className="landing-export-row" aria-label="Export formats">
        <div><b>PDF</b><p>Share a ready-to-read copy.</p></div>
        <span className="landing-export-divider" aria-hidden="true"/>
        <div><b>DOCX</b><p>Keep a copy you can edit.</p></div>
        <p className="landing-export-price">One export is free per account. Unlimited PDF and DOCX exports are ₦1,500 once.</p>
      </div>
    </section>

    <section className="landing-finish" aria-labelledby="finish-title">
      <div><p className="landing-kicker">A clear next step</p><h2 id="finish-title">Make room for<br/>what you have done.</h2></div>
      <a className="landing-primary-cta" href="/builder">Build my resume</a>
    </section>

    <footer className="landing-footer">
      <a href="/" className="brand landing-brand"><span className="brand-mark" aria-hidden="true">f</span> forme</a>
      <p>Build from what you know. Review every detail before you share.</p>
      <div><a href="/signin">Sign in</a><a href="/privacy">Privacy notice</a></div>
    </footer>
    <ThemeToggle/>
  </main>;
}
