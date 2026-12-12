GRACE ADAJI — RESEARCH PORTFOLIO
Redesigned website package

WHAT IS INCLUDED
- index.html: accessible portfolio homepage
- styles.css: responsive visual system and layout
- script.js: publication/project rendering and navigation behaviour
- data/site.json: editable publications and project summaries
- admin/: Decap CMS dashboard and GitHub backend configuration
- assets/: self-hosted fonts, favicon and social-share image
- netlify.toml: Netlify publish directory

DESIGN DIRECTION
Editorial scientific portfolio: cool blue-grey surfaces, deep navy typography, restrained teal action colour, a typographic research-note panel and one hand-drawn annotation motif.

TYPE
Noto Serif is used for display and editorial headings; Noto Sans is used for interface and long-form reading. Both families are self-hosted in assets/fonts and use font-display: swap.

CMS / AUTHENTICATION
The CMS is configured for the GitHub backend with Netlify OAuth:
- Repository: GraceAdaji/grace-research-portfolio
- Branch: main
- Netlify OAuth base URL: https://api.netlify.com
- Auth endpoint: auth

The GitHub OAuth application must be configured as a GitHub authentication provider in the Netlify site settings. Its callback URL should be https://api.netlify.com/auth/done. Keep the client secret only in Netlify; never commit it to this repository.

DEPLOYMENT
1. In GitHub, open the existing GraceAdaji/grace-research-portfolio repository.
2. Upload the contents of this package to the repository root, replacing the corresponding old files. The repository root should contain index.html, styles.css, script.js, netlify.toml, data/, admin/ and assets/.
3. Commit the changes to the main branch.
4. Wait for Netlify's production deploy to finish.
5. Test the homepage at https://graceadaji.netlify.app/.
6. Test the CMS at https://graceadaji.netlify.app/admin/ (or /admin/index.html).

If /admin/ still returns 404 after this exact folder structure is deployed, check Netlify's published file browser and the production site's publish directory. Do not add a catch-all rewrite: it can route the CMS request to the homepage.

PUBLICATION DETAILS
The third publication metadata has been checked against the MDPI article page:
Molecular Modelling of Withanolides Against EP2 Receptor for Treatment of Endometrial Cancer: A Pharmacokinetic and Molecular Docking Study.
Grace Adaji and Asmau Nasir Hamza. Chemistry Proceedings 2025, 18(1), 7.
https://www.mdpi.com/2673-4583/18/1/7

BEFORE SHARING WIDELY
- Check the current publication metadata for the first two entries against the final published article records.
- Confirm that the email address is the one you want public.
- Add LinkedIn and Google Scholar profile URLs if you want them displayed.
- Review project descriptions for any unpublished or confidential work before making them public.
