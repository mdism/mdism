/* Topic template for any roadmap. Copy to site/guides/<roadmap-id>/topics/<topic-id>.js
   and fill every field. Spec: docs/roadmap-requirements.md (section 3.1).
   HTML is allowed in: why, explain, analogy, starter, enterprise, architecture, examples[].body, interview[].answer */
PB.topic({
  id: "topic-id",                 // lowercase, used in links: #/t/topic-id
  title: "Topic title",
  summary: "One sentence on what this topic covers.",
  time: "4 h",                    // rough study time
  why: "<p>Why this matters for the target role.</p>",
  explain: "<p>Plain-language explanation. Define each term the first time.</p>",
  analogy: "<p>An everyday analogy.</p>",
  concepts: [ { term: "Term", def: "Short definition (also appears in the glossary)." } ],
  diagram: { type: "pipeline", title: "How it flows", steps: [ { t: "Step 1", s: "detail" }, { t: "Step 2" } ], caption: "One-line takeaway." },
  // other diagram types: layers {layers:[{t, items[]}]}, hub {center:{t,s}, nodes:[{t,s}]}, compare {cols:[{t, items[]}]}, svg {svg:"<svg…>"}
  examples: [ { title: "Example", body: "<p>Context.</p>", code: "optional code", lang: "python" } ],
  starter: "<ul><li>What a beginner or small team needs.</li></ul>",
  enterprise: "<ul><li>Scale, governance, multi-team concerns.</li></ul>",
  architecture: "<p>Trade-offs and design choices.</p>",
  pitfalls: [ "A common mistake." ],
  handsOn: [ "A small exercise to do." ],
  cheatsheet: [ [ "Key", "Value" ] ],
  quiz: [ { q: "Question?", options: [ "A", "B", "C", "D" ], answer: 0, why: "Why A is right." } ],
  interview: [ {
    q: "Interview question?", level: "starter",          // starter | mid | senior
    answer: "<p>Model answer.</p>",
    points: [ "Main point to hit" ],
    expect: "What the interviewer is looking for.",
    redflags: [ "Optional: what to avoid" ],
    followups: [ "Optional: likely follow-up" ],
  } ],
  refs: [ { title: "Official docs", url: "https://example.com", type: "docs", note: "Optional note" } ],
});
