"use client";

import { useState } from "react";

const questions = [
  {
    question: "Will Forme AI add experience or results I didn't provide?",
    answer: "No. Forme rewrites the details you enter without inventing employers, dates, skills, or outcomes. You review each suggestion before accepting it.",
  },
  {
    question: "What can I try for free?",
    answer: "Each account gets one AI rewrite and one free PDF or DOCX export.",
  },
  {
    question: "How much do Premium features cost?",
    answer: "AI Premium is ₦3,000 per month. After your free export, unlimited PDF and DOCX exports cost ₦1,500 once.",
  },
  {
    question: "Which export formats can I use?",
    answer: "PDF is ready to share; DOCX is editable. Your free export can be either format.",
  },
  {
    question: "Are the resume profiles on this page real people?",
    answer: "No. Tayo Adebayo and Jordan Lee are fictional examples used to demonstrate the resume layouts. Replace the examples with your own details when you build your resume.",
  },
  {
    question: "Where can I learn how Forme handles my data?",
    answer: <>
      Read the <a className="landing-faq-inline-link" href="/privacy">Privacy notice</a> for details on account and resume data, optional AI requests, storage, sharing, and retention.
    </>,
  },
];

export function LandingFaq() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="landing-faq landing-section" id="faq" aria-labelledby="faq-title">
      <div className="landing-faq-intro">
        <h2 id="faq-title">Clear answers for your next step.</h2>
        <p>Learn what Forme can do, how its suggestions work, and what each upgrade costs.</p>
      </div>
      <div className="landing-faq-list">
        {questions.map(({ question, answer }, index) => {
          const isExpanded = expanded === index;
          const answerId = `landing-faq-answer-${index + 1}`;

          return (
            <article className="landing-faq-item" key={question}>
              <h3>
                <button
                  className="landing-faq-question"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={answerId}
                  onClick={() => setExpanded(isExpanded ? null : index)}
                >
                  <span>{question}</span>
                  <span className="landing-faq-icon" aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                </button>
              </h3>
              <div className="landing-faq-answer" id={answerId} hidden={!isExpanded}>
                {answer}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
