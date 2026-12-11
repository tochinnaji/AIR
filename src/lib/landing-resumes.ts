import { initialResume, type ResumeData } from "@/lib/resume";

export const landingTayoResume: ResumeData = {
  ...initialResume,
  id: "forme-landing-example-tayo",
  title: "Example resume",
  fullName: "Tayo Adebayo",
  role: "Product Designer",
  email: "tayo.adebayo@example.com",
  phone: "+234 800 000 0000",
  phoneCountryCode: "+234",
  location: "Lagos",
  locationRegion: "Nigeria",
  website: "tayoadebayo.example",
  summary: "Product designer who turns research, interaction design, and collaboration into clear digital products.",
  experience: [{
    role: "Product Designer",
    company: "Northstar Studio",
    location: "Lagos",
    start: "2021",
    end: "Present",
    bullets: [
      "Worked with research and product teams to improve the onboarding experience.",
      "Turned user feedback into clear interaction patterns for the product.",
    ],
  }],
  education: [{ school: "University of Lagos", degree: "B.Des., Industrial Design", location: "Lagos", start: "2017", end: "2021" }],
  skills: ["Product strategy", "User research", "Interaction design", "Prototyping"],
  projects: [],
  certifications: [],
  languages: [],
};

export const landingJordanResume: ResumeData = {
  ...landingTayoResume,
  id: "forme-template-example-jordan",
  title: "Jordan Lee resume example",
  fullName: "Jordan Lee",
  role: "Senior Product Designer",
  email: "jordan.lee@email.com",
  phone: "+1 (415) 555-0138",
  phoneCountryCode: "+1",
  location: "San Francisco, CA",
  locationRegion: "United States",
  website: "jordanlee.design",
  summary: "Product designer with 7 years of experience shaping clear, accessible digital products. I connect user research with thoughtful interaction design to help teams turn complex problems into simple experiences.",
  experience: [
    { role: "Senior Product Designer", company: "Northstar Labs", location: "San Francisco, CA", start: "2022", end: "Present", bullets: ["Led redesign of the onboarding experience across web and mobile, reducing time to first value by 32%.", "Partnered with 8 engineers and 2 product managers to launch a new design system used across 4 product teams.", "Built and tested prototypes with 24 customers, increasing activation by 18%."] },
    { role: "Product Designer", company: "Fieldwork", location: "Remote", start: "2019", end: "2022", bullets: ["Designed end-to-end workflows for a B2B platform serving 12,000 monthly users.", "Introduced a research repository that helped product teams reuse customer insights across 6 launches."] },
  ],
  education: [{ school: "California College of the Arts", degree: "BFA, Interaction Design", location: "San Francisco, CA", start: "2015", end: "2019" }],
  skills: ["Product strategy", "Interaction design", "Prototyping", "Figma", "User research", "Design systems"],
  languages: ["English (Native)"],
};
