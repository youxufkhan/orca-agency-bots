---
name: landing-page-design
description: Use to design or redesign a landing page for a campaign, offer or lead form, including mobile layout, form design and launch measurement.
---

# Landing page design

## When to use

A campaign needs a destination, a page is not converting, or an offer changes.

## Inputs

Required: offer, audience, traffic source with its exact promise, the one action, brand assets.
Ask for, and continue without: analytics for the old page, sales objections, real proof, legal text, form fields the sales team uses.

## Workflow

1. **Message match.** Write the promise from the ad or email next to your headline. A visitor must see the same offer, in the same words, without scrolling at 390 by 844 px.
2. **One action.** One primary button label, repeated. Every other link must be justified or removed.
3. **Order by questions.** What is it, is it for me, why believe it, what does it cost, what happens next. One block per question; mark proof as "needed from client" when absent.
4. **Form.** Ask only for fields someone will use; record who uses each. Visible labels, `autocomplete`, errors in text at the field, no re-typing of data already given (WCAG 3.3.2, 1.3.5, 3.3.1, 3.3.7).
5. **Build the mockup.** Mobile first, from 320 CSS px with no sideways scrolling (1.4.10). Targets at least 24 by 24 CSS px (2.5.8), visible focus (2.4.7).
6. **Images.** Set dimensions; give the largest first-screen image in the initial HTML, not lazy-loaded. Record source and licence; photos of identifiable people need a model release or the client's written confirmation. Label AI-generated images in the asset log; never use one to depict a customer, staff member or result.
7. **Look.** Screenshot at 390, 768 and 1440 px (house rule), open each, then check long headline, error and success states.
8. **Measure.** Name the events to track (view, form start, submit, error) and the one success measure. Tests of variants change one stated thing and have a stopping rule agreed before launch.

## Quality checklist

Pass, fail or not applicable (with why), each.

- Headline, offer and primary button visible in the first screen at 390 by 844 px (house rule).
- The page works with images off and by keyboard only.
- Every claim traces to a client source.
- Every asset has a licence entry.
- Form fields each have a named use.
- Success and error states are designed.

## Output format

```markdown
# Landing page: <offer> (<date>)
Promise from source / headline used:
| Block | Visitor question | Content | Status |
| Form field | Who uses it |
| Asset | Source | Licence | AI-generated? |
Files and screenshots:
Events and success measure:
Needed from client:
```

## Stop and ask

- No single action, or two audiences with different offers.
- The claim is about health, money, safety or a guarantee and has no approved wording.
- The page collects personal data and there is no privacy notice.

## Optional skills

- `frontend-design` for visual direction when none is approved. Missing: follow brand rules and keep type and colour simple.
- `unslop` to remove generic-looking patterns. Missing: compare against the brand's own material and cut decoration that carries no information.
- `claude-in-chrome` for screenshots. Missing: use the Orca browser; with no browser, mark visual checks Not tested.
