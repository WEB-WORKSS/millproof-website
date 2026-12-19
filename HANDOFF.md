# Millproof: handoff notes

What was built, what it rests on, and what to confirm before the site goes live. Written 19 December 2026.

## Facts to fill in

All in `src/config.json`; the site leaves anything blank off rather than inventing it.

| Field | Status |
|---|---|
| **Team** | Isa Ahmad, CEO (19 Dec 2026). Not listed as a founder: the footer says "Led by", and the structured data lists Isa Ahmad as an employee, not a founder. Add a photo, LinkedIn link or bio in `config.json` if wanted. |
| Legal name, registration country | Blank. Terms has no governing-law clause until the country is set. |
| Address | Blank. |
| Company LinkedIn | Blank. The concept says `linkedin.com/company/millproof` could not be verified. |
| Form endpoint | Blank, so the contact form opens a pre-filled email to `hello@millproof.site`. `infra/contact-form/` has an optional Lambda + SES handler. |

## Name and domain

| Item | Status |
|---|---|
| **Domain** | `millproof.site` is **registered in your Spaceship account** (registered 17 Dec 2026, auto-renew on). The site uses `millproof.site` and `hello@millproof.site`. No DNS or email has been set up. |
| Name conflict | The concept found no company called Millproof; the closest is Bradken's MillSafe, a mining product. Not re-checked here. Run a CAC name search before registering the company. |
| **Overlap with Specbound** | The concept itself flags that Millproof overlaps with Specbound, which also checks mill test certificates. To keep them apart, this site leads with what Specbound does not: **site weigh checks of reinforcing bar, heat-number matching on delivery, and steel dealers as customers**. Decide whether both should exist. |

## Positioning choices made on the site

- **Nigeria first, reinforcing bar first.** The concept says the global MTR-checking market is crowded and the Nigeria rebar angle looks underserved. The site leads with contractors, developers, engineers and steel dealers in Nigeria; fabricators are listed, with plate, pipe and sections on the roadmap.
- **The weigh check is a core feature.** The concept's risks note that a forged certificate can pass every document check, and that much local rod arrives with no certificate. The weigh check measures the steel itself, so it is presented as one of the six parts, not an add-on.
- **No standards text.** Standards (ASTM, EN, NIS) are copyrighted. The site says Millproof checks against limits the customer's engineer enters, and the demo's limits are labelled as samples.
- **Not a lab, never "safe".** Every page that describes checks says Millproof does not test steel, does not certify safety, and leaves release to the engineer. The Terms section is titled "Document checks, not testing or engineering advice".

## Industry figures: used and not used

Checked on 19 December 2026.

**Used:**

| Figure | Source | Note |
|---|---|---|
| About 145 building collapses in Nigeria, 2022 to Sept 2025, about half in Lagos | Leadership, 14 Oct 2025 | Article opened and read. The count is Leadership's own, built on a Building Collapse Prevention Guild figure. |
| 29% of SMU survey respondents concerned other mills cut corners on testing; Kobe Steel scandal over falsified test certifications | Steel Market Update, 21 Oct 2017 | Article opened and read. It does **not** say exactly what Kobe employees did, so the site says only "falsified test certifications". |
| 53% of steel-industry professionals surveyed affected by counterfeit steel | Zawya press release (Steel Alliance Against Counterfeiting), 2017 | The TradeArabia article the concept cited has been removed. The site cites the Zawya release by its headline and calls it a small, industry-run survey. Open the link once to confirm before launch. |
| Steel dealers' union warned again about substandard rods, Feb 2026 | Sahara Reporters | Page would not load; cited by its headline only. Open it to confirm. |
| SON threatened to prosecute makers and sellers of substandard steel, Sep 2024 | AllAfrica | Cited by its headline only. Open it to confirm. |
| 16 mm bar weighs 1.578 kg/m; 14 mm weighs 1.208 kg/m | Calculation | From diameter and 7,850 kg/m³. |

**Left out** because the original source could not be confirmed:

- The concept's "276,000 nuclear documents, 3,817 (1.3%) irregular" figure for South Korea. The World Nuclear News pages that were found give different numbers.
- "COREN says a rod marked Y-16 measures as Y-14". No COREN statement could be found. Press reports quote a House of Representatives committee giving different under-size figures, but those pages would not open.
- NIS 117:2004 as the Nigerian rebar standard. Its scope and status could not be confirmed online, so the site doesn't name it except to say the demo's limits are not its text.
- The Bisok "no standard layout" claim and the forged-impact-test case study. Both ideas appear as plain statements, with no figures.

## Prices

None set. The pricing page shows two planned models with "Not set": a monthly price per active site for contractors and developers, and a monthly price by certificate volume for dealers and fabricators. ERP links are marked Roadmap. The concept calls the pricing "untested".

## AWS

Eleven services, all marked **Proposed**. The first six are from the concept: Textract, Bedrock, S3, Lambda, DynamoDB and API Gateway. Added to complete the picture: Step Functions, SES (inbound only), Cognito, KMS, and CloudWatch with CloudTrail. The AWS Region is not chosen.

## Commitments the site makes

These are worded as design commitments, not claims about a running service:

- Customer data stays private and is not used to train AI models.
- Every finding names its value and limit.
- A person releases or rejects steel, never the software.
- Millproof never fills in a value that isn't on a certificate.
- Data protection under the Nigeria Data Protection Act 2023 is to be reviewed before pilots.

## What the demo contains

- **Setting:** fictional contractor Ridgeline Builders, project Palmview Court (Gbagada, Lagos). Eight deliveries (49.1 t) from three fictional mills and one fictional dealer.
- **Starting state:** D01 ready; D02 heat mismatch; D03 no certificate and weighs −23.4% (about a 14 mm bar); D04 yield 448 MPa; D05 CEV 0.53; D06 and D07 identical results on different heats; D08 grade 250 and not weighed.
- **Flows tested in the browser on 19 Dec 2026:**
  - releasing a delivery;
  - changing the tolerance to ±3.5%, which puts D06 on hold;
  - clearing a finding with a reason, then releasing;
  - logging a weigh test, including rejecting a 20 m sample length;
  - rejecting a delivery;
  - searching the records by heat number;
  - state surviving a reload;
  - reset.
- **Checked on every page and demo view, at phone and desktop width:** nothing runs off the side, and each page has exactly one main heading. `/contact/?plan=volume` preselects the right option.
