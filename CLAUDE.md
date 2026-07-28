# Portfolio project

Personal portfolio site for Sai Chaitanya Reddy Ganugapenta. Build plan and
content drafts live in `~/Downloads/files (2)/` (`portfolio-build-plan.md`,
`portfolio-content-draft.md`) until the repo is scaffolded (Phase 2).

## Hard rule: never generate personal facts

Contact details (email, phone), dates (employment, education, notice period),
and job titles must come from the user directly — never inferred, never
pulled from session/account context, never guessed from a resume/LinkedIn
mismatch. If a fact is missing or two sources disagree, ask; don't pick one
and move on.

This rule exists because of a real incident: an earlier draft filled in the
site's contact email using the Claude Code session's account email
(`chaitanya.reddy@healthyr.com`) instead of asking. That address was wrong on
two counts — it wasn't the user's email, and Healthyr is unpaid open-source
work the user contributes to, not an employer. It landed on the single most
important string on the page (the contact email) and would have made the
site unreachable if not caught before publish.
