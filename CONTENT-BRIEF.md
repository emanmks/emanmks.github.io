# Content brief

Everything the redesign needs from you. Nothing here is design work — it's the
material the design arranges. The site gets better the moment each piece lands,
so fill these in any order.

Files live in `src/content/projects/`. Edit them in place; there's no separate
form to transcribe into.

---

## 1. Twelve outcome lines  — *the highest-value hour you can spend*

Every project file has an empty `outcome:` in its frontmatter. One sentence
each. This is the single biggest problem with the current site: twelve
descriptions that say what you touched, none that say what changed.

**The test:** could a different developer have written this sentence about
their own project? If yes, it's too generic.

```yaml
# too generic — this is what the site says now
outcome: "Refactored a legacy platform administration tool."

# specific — this is what it should say
outcome: "Cut admin page loads from 8s to under 1s while the old system stayed live."
```

Numbers are best (latency, cost, error rate, hours saved, nodes, throughput,
users). No numbers? Say what became **possible** that wasn't before:

```yaml
outcome: "Gave ops a single view of 300 dealer sites that previously had to be reconciled by hand each month."
```

Don't inflate. "Shipped it on time with no rollback" is a real outcome and
reads as more honest than a made-up percentage.

---

## 2. Five case studies

The five `featured: true` files have a template body with four headings and a
prompt under each. Write into them — rough notes are completely fine, I'll
shape the prose and you correct it.

| File | Why this one |
|---|---|
| `distributed-system-business-intelligence.md` | 300 nodes across SEA. The most technically distinctive thing you've done, and it currently gets 31 words. |
| `platform-administration-tool.md` | Legacy refactor at scale, multi-language stack. |
| `bug-prediction-system.md` | Bug-caching against merge requests. Unusual — people will remember it. |
| `aws-migration.md` | Cross-functional migration: the "worked with a team under pressure" story. |
| `e-procurement-platform.md` | Scale and stakes — biggest business group in Malaysia. |

**Spend your effort on `## Constraints`.** It's the section almost every
developer portfolio skips, and it's the one that separates senior from
mid-level. Anyone can list what they built. Explaining what you *couldn't*
change and how you worked around it is the part a hiring manager can't fake
their way past.

Not precious about the five — say the word if you'd rather swap one for
`ical-generator` or `three-way-invoice-matching`.

---

## 3. Four questions

**a. Are you available for contract work right now?**
Changes the hero and the primary CTA materially. Your current footer says
"Open to new opportunities and collaborations" — soft, and it reads as
permanently true, which means readers discount it. A dated line
("Available for contract work from March 2027") is far stronger, but only
if it's true. If you're not looking, we say nothing and lead with the work.

**b. Do you want a CV link, and is there a file?**
If yes, drop a PDF in `public/` and tell me the filename.

**c. Years.** Every `year:` is my inference from your Experience timeline and
is marked `# TODO confirm`. Correct any that are wrong — a wrong date is worse
than no date.

**d. `Venti (GEP)` and `Vacatio`** are commented out in `Portfolio.astro`.
Back in, or gone for good?

---

## 4. Optional, but it would lift the whole page

**Testimonials.** You have two strong ones. Both currently render at 0.8rem
italic, which makes the best social proof on the site the hardest thing to
read. That's fixed in the redesign. A third would be good but isn't blocking.

**A photo.** There's a `home-photo.png` in `public/` that nothing renders. A
real photo of you beats the generated `ui-avatars.com` initials currently
standing in for your testimonial authors. Your call — a dossier works fine
without one.

---

## 4b. Which project shows on the home page

Set `highlight: true` in that project's file in `src/content/projects/`.
Exactly one should have it.

Mark two and the build won't fail — it takes the **second** and prints a
warning naming both. Mark none and it falls back to the first `featured`
project, also with a warning. Either way you get a page, and the build log
tells you to go fix it.

---

## 5. The journey map — `src/data/journey.ts`

The map and its scrubber read entirely from that one file.

One `engagements` entry = one pill. Order on screen is by start date, not
array order, so you can append anywhere. `to: null` means ongoing and
renders as `now` — SIDES uses it.

**Also needs your eye:**

- **Engagement months are inferred.** I derived them from which employer you
  were at when — the same guesses flagged in the project files. The map now
  states them as fact.
- **Overlaps** — I have AddEvent, Yopeso-internal and SIDES overlapping
  through 2020-2022. The map handles concurrent clients fine, but check the
  overlaps are real rather than an artefact of my guessing.
- **CloudApps (Feb–Sep 2015)** — your CV says Remote. I assumed you were in
  Makassar, between the Indonesia years and the move to Malaysia. There's no
  client arc for that stretch because I don't know where they were.
- **Chapter months** come straight off your Experience list and should be
  right. Worth a glance anyway.
