# Magical JOBS LINKS

All fresh job links in one place: careers pages for 124 employers, Naukri search by skill and role, a resume builder, a profile, an application tracker and career tools.

- Website: https://ajitx412.github.io/magical-jobs-links/
- Claude version: https://claude.ai/artifact/W5kPp1Sfbs814ALFciw6n2

## Files

- `index.html`: the main site (job board, login, resume builder, profile).
- `features.js`, `features.css`: tracker, shortlist and recommendations, more job sites, and career tools (AI writing, salary calculator, offer comparison, templates, skill gaps, freshers corner).
- `logos/`: company logos.
- `backup/index-before-redesign.html`: the site before the redesign.
- `data/120_Plus_Company_Career_Links.xlsx`: the original list of companies and career sites.

## Editing the company list

In `index.html`, find the line that starts with `var JOBS=`. Each company is one entry: name, industry, description, careers link, skills, hiring levels (`f` fresher, `m` 1 to 4 years, `s` 5+ years), and `1` if the link is a web search rather than a direct careers page.

## Good to know

- **Login is a demo.** Accounts, profiles, resumes and tracked applications are saved only in the browser you use. Nothing goes to a server.
- **AI writing help** works only in the Claude version. On the website it shows as not available.
- **Libraries loaded from the web:** Google Fonts, jsPDF, pdf.js and mammoth from cdnjs. The site needs an internet connection.

## Publishing changes

Commit and push to `main`. GitHub Pages republishes the site in a minute or two.
