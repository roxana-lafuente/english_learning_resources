---
title: 'Add FAQ schema to eligible blog articles'
type: 'chore'
created: '2026-06-15'
status: 'done'
baseline_commit: 'd3ba8effeb1fa9ac5c9d6ed94c0ef782a195de3c'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Blog articles lack FAQ schema (JSON-LD FAQPage), missing a rich-result opportunity in Google Search for question-style queries.

**Approach:** Add a third `<script type="application/ld+json">` block containing a `FAQPage` schema to each eligible article's `page.tsx`. Questions are drawn from real headings and content in each article. Articles without a Q&A structure are skipped.

## Boundaries & Constraints

**Always:**
- Only edit `page.tsx` files — never `Content.tsx` or `i18n.tsx`.
- Each FAQ block is a separate `<script>` tag alongside the existing `articleSchema` and `breadcrumbSchema` blocks.
- Answer text must be plain text only (no HTML tags).
- Answer text must be under 250 characters.
- No em dashes anywhere in answer text (CLAUDE.md rule).
- Questions must match actual headings or content in the article.

**Ask First:** None — all FAQ content is specified in this spec.

**Never:**
- Do not add FAQ schema to ineligible articles (`/ingles-para-programadores`, `/cefr`).
- Do not modify `Content.tsx` files.
- Do not invent questions not grounded in the article content.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Eligible article page | `page.tsx` with `articleSchema` + `breadcrumbSchema` | Third `<script>` block with valid `FAQPage` JSON-LD | N/A |
| Ineligible article | `/ingles-para-programadores/page.tsx`, `/cefr/page.tsx` | No change | N/A |

</frozen-after-approval>

## Code Map

- `frontend/app/code-review-comments/page.tsx` -- add `faqSchema` block
- `frontend/app/emails-in-english/page.tsx` -- add `faqSchema` block
- `frontend/app/standup-phrases/page.tsx` -- add `faqSchema` block
- `frontend/app/solid-principles/page.tsx` -- add `faqSchema` block
- `frontend/app/como-explicar-un-bug/page.tsx` -- add `faqSchema` block
- `frontend/app/one-on-one-en-ingles/page.tsx` -- add `faqSchema` block
- `frontend/app/scrum/page.tsx` -- add `faqSchema` block
- `frontend/app/coding-interviews/page.tsx` -- add `faqSchema` block (2 Q&As only)

## Tasks & Acceptance

**Execution:**

- [x] `frontend/app/code-review-comments/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What is the difference between an order and a suggestion in code review comments?" A: "Orders use imperative form like 'Change this', while suggestions use questions like 'Could you change this?' Questions invite collaboration and sound more professional."
  2. Q: "What words signal a blocking comment in code review?" A: "Use 'Blocking:', 'Must fix:', or 'This needs to be fixed before merging' to mark issues that prevent the PR from being merged."
  3. Q: "What is a nit in code review?" A: "A nit is a tiny, optional style preference that will never block a merge. Use 'Nit:' followed by the suggestion to mark minor issues."
  4. Q: "How should I respond to code review comments I disagree with?" A: "Explain your perspective: 'I see your point, but I went with this approach because...' or ask for clarification rather than dismissing the feedback."

- [x] `frontend/app/emails-in-english/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What should I include in an access request email?" A: "State who you are, why you need access, and what exactly you need. Be specific: 'Could you add me to the payments-team group in AWS?'"
  2. Q: "When should I use Best regards instead of Thanks?" A: "Use 'Best regards' for external contacts or first contact with someone more formal. Use 'Thanks' when asking for help or someone is assisting you."
  3. Q: "What email phrase should I avoid when escalating a blocked task?" A: "Avoid 'Please advise' as it sounds cold. Instead ask specifically: 'Could you help unblock the database migration approval?'"
  4. Q: "How do I follow up on an unanswered email?" A: "Send one brief follow-up that assumes good faith: 'Just following up on my email from Monday. Let me know if you need any additional context.'"

- [x] `frontend/app/standup-phrases/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What should I say when I finished a task in the standup?" A: "Use templates like 'I finished the X yesterday' or 'I shipped the fix for Y' to clearly signal completion to your team."
  2. Q: "How do I report a blocker in a standup?" A: "Be direct: 'I am blocked waiting for X on Y' and state what you need. For example: 'I need access to the staging environment to move forward.'"
  3. Q: "What phrase signals I am making progress but have not finished?" A: "Say 'I am still working on X' or 'I made good progress on X but did not finish. I will complete it today.'"
  4. Q: "What do I say in a standup when I have no blockers?" A: "State it clearly: 'No blockers, I am good to go' or 'All clear on my side' so the team knows nothing is stopping you."

- [x] `frontend/app/solid-principles/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What does the Single Responsibility Principle mean in Python?" A: "A class should have only one reason to change. Each class should do one thing well. A UserManager class should not also handle emails and reporting."
  2. Q: "What is the Open Closed Principle?" A: "Software should be open for extension but closed for modification. Add new behavior through inheritance or strategies, not by editing existing classes."
  3. Q: "What is the Liskov Substitution Principle?" A: "Objects of a subclass should be replaceable with objects of the parent class without breaking the program. A Penguin subclass cannot override Bird's fly() method."
  4. Q: "What is the Dependency Inversion Principle?" A: "High-level modules should depend on abstractions, not concrete implementations. Inject dependencies so you can swap MySQLDatabase for PostgreSQLDatabase without changing business logic."

- [x] `frontend/app/como-explicar-un-bug/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What are the five parts of a good bug report?" A: "What you expected to happen, what actually happened, steps to reproduce, environment or context, and severity or impact."
  2. Q: "How do I explain a bug to a non-technical person?" A: "Remove jargon and focus on user impact. Instead of 'null pointer in checkout' say 'The checkout button stops working when the cart has more than 10 items.'"
  3. Q: "What phrases signal different bug severity levels?" A: "Critical: 'This is blocking all users'; High: 'It affects 20% of users on mobile'; Medium: 'It is inconvenient but has a workaround.'"
  4. Q: "What is a regression in software?" A: "A bug that was not present before and appeared after a recent change. Example: 'The new deploy introduced a regression in the payment flow.'"

- [x] `frontend/app/one-on-one-en-ingles/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "How should I give a status update in a 1-on-1?" A: "Connect your work to results. Instead of 'I worked on the payment service' say 'I finished the refactor and it reduced the error rate by 30%.'"
  2. Q: "How do I ask for feedback from my manager?" A: "'I would love your feedback on how I handled X' or 'What is one thing I could improve this quarter?' These show a growth mindset."
  3. Q: "How do I raise a blocker without sounding like I am complaining?" A: "Always bring a proposed solution: 'We are blocked on design specs. I think we could fix it with a weekly sync. Would you help set that up?'"
  4. Q: "What phrase works for asking for a promotion in a 1-on-1?" A: "'I have been taking on more responsibilities. I would like to talk about what it would take to move to the next level.'"

- [x] `frontend/app/scrum/page.tsx` -- add `faqSchema` const and `<script>` block with 4 Q&As:
  1. Q: "What is the difference between a Sprint Review and a Sprint Retrospective?" A: "Sprint Review focuses on what you completed and stakeholder feedback on the product. Retrospective focuses on how the team worked and what to improve next sprint."
  2. Q: "What should I say when a story is not ready to estimate?" A: "'We cannot estimate this without knowing the expected behavior' or 'This story needs more detail, we do not have the mockups yet.'"
  3. Q: "How do I push back on an unrealistic sprint goal?" A: "'I am not confident we can finish this in one sprint' or 'We should commit to less and deliver than overpromise and miss.'"
  4. Q: "What does it mean when work carries forward in Scrum?" A: "Work not completed in the current sprint that moves to the next sprint. Say: 'We ran into a blocker and this story is carrying forward.'"

- [x] `frontend/app/coding-interviews/page.tsx` -- add `faqSchema` const and `<script>` block with 2 Q&As:
  1. Q: "What should I focus on in a recruiter screen call?" A: "Keep your introduction under two minutes. Focus on your current role, relevant experience, and why you are looking for a new opportunity."
  2. Q: "How do I answer Tell me about yourself without rambling?" A: "Use the STAR method and keep it under two minutes. Focus on specific examples, not generic traits."

**Acceptance Criteria:**
- Given any eligible article is rendered, when a crawler reads the page HTML, then a valid `<script type="application/ld+json">` block with `"@type": "FAQPage"` is present.
- Given the `FAQPage` block, when validated with Google Rich Results Test, then no errors are reported.
- Given an ineligible article (`/ingles-para-programadores`, `/cefr`), when the page is rendered, then no `FAQPage` block is present.
- Given `npm run type-check` is run, then it exits with 0 errors.

## Design Notes

Pattern to use in every eligible `page.tsx` (add after `articleSchema`, before `export default`):

```ts
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Question text here?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Answer text here. Plain text only, no HTML.",
      },
    },
  ],
};
```

And in the JSX, add a third `<script>` block after the existing two:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
/>
```

## Verification

**Commands:**
- `cd frontend && npm run type-check` -- expected: exits 0, no errors

## Suggested Review Order

- Entry point: the pattern used identically across all 8 files
  [`code-review-comments/page.tsx:47`](../../frontend/app/code-review-comments/page.tsx#L47)

- Same pattern — only Q&A content differs
  [`emails-in-english/page.tsx:46`](../../frontend/app/emails-in-english/page.tsx#L46)

- Same pattern
  [`standup-phrases/page.tsx:46`](../../frontend/app/standup-phrases/page.tsx#L46)

- Same pattern
  [`solid-principles/page.tsx:46`](../../frontend/app/solid-principles/page.tsx#L46)

- Same pattern
  [`como-explicar-un-bug/page.tsx:47`](../../frontend/app/como-explicar-un-bug/page.tsx#L47)

- Same pattern
  [`one-on-one-en-ingles/page.tsx:46`](../../frontend/app/one-on-one-en-ingles/page.tsx#L46)

- Same pattern
  [`scrum/page.tsx:37`](../../frontend/app/scrum/page.tsx#L37)

- Partial (2 Q&As only — less Q&A structure in article)
  [`coding-interviews/page.tsx:46`](../../frontend/app/coding-interviews/page.tsx#L46)
