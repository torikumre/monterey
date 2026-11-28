# montereybay.ai — rules for anyone editing this repo (people and AI)

## The home page is FROZEN. Do not change it.

Tori approved the home page exactly as it is. **Never edit, regenerate,
reformat, or "fix" any of these files**, even if a task seems to call for it,
and even if a shared change would be "nicer" there too:

- `index.html`
- `assets/home/` (everything in it — the home page's own frozen copy of styles)
- `assets/tori-kumre.jpg`, `assets/tori-signature.png` (used on the home page)

The home page does NOT use `assets/scrapbook.css` or `assets/scrapbook.js`.
Those files belong to the other pages, so they can change freely without
touching home.

If a request would change the home page, stop and ask Tori first, in plain
words: "This would change the home page. Do you want me to change it?"
Only proceed if she says yes for that specific change.

A GitHub check (`.github/workflows/protect-home.yml`) fails any pull request
that touches these files, unless the pull request has the label
`home-change-approved` (only add that label after Tori says yes).

## How the other pages work

- Base site styles: `assets/site.css`
- Hand-drawn scrapbook layer for inner pages: `assets/scrapbook.css` +
  `assets/scrapbook.js` (versioned with `?v=<hash>` in each page's `<head>`)
- Design system (colors, drawings, motion, rules, Tori's corrections) lives in
  the Monterey Bay AI Claude project as `montereybay-ai-design-system.json`.
