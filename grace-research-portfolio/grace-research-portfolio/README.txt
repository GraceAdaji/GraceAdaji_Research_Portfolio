GRACE ADAJI — RESEARCH PORTFOLIO WEBSITE

WHAT'S INCLUDED
- index.html: responsive portfolio website
- styles.css: design and mobile styling
- admin/: visual content-management dashboard (Decap CMS)
- data/site.json: publications and research projects used by the website
- netlify.toml: Netlify publishing configuration

IMPORTANT: This is a ready-to-deploy website package, not yet a live public website. It has not been connected to a hosting account or domain. The visual editor becomes usable after the site is deployed and Netlify Identity/Git Gateway are configured.

HOW TO PUBLISH AND ENABLE THE EDITOR (FREE HOSTING OPTION)
1. Create a GitHub account if you do not already have one.
2. Create a new PUBLIC repository named grace-research-portfolio.
3. Upload the contents of this folder to the repository (upload the files inside this folder, not the folder as an extra nested folder). Ensure index.html is at the repository root.
4. Create a free account at Netlify and choose Add new site > Import an existing project > GitHub. Select the repository and deploy. The netlify.toml file supplies the publish directory.
5. In Netlify, open Site configuration / Identity (or Integrations depending on the current dashboard), enable Identity, and enable Git Gateway. Under Identity registration, set registration to Invite only. Invite your own email address and accept the invitation.
6. Open your site URL followed by /admin/ (example: https://your-site-name.netlify.app/admin/), sign in, and use the visual editor to add/edit/reorder publications and projects. The website reads these entries from data/site.json. Changes are committed to GitHub and redeployed automatically.

SECURITY
- Keep registration set to Invite only. Do not publish admin credentials or invite links.
- Do not add sensitive personal information to the public site.

BEFORE GOING PUBLIC — PLEASE CHECK
- Confirm your preferred public email address. The current template uses graceadaji@gmail.com as a placeholder.
- Confirm ORCID link and add your actual LinkedIn and Google Scholar profile URLs.
- Verify the exact title and author list for the third MDPI publication (link supplied: https://www.mdpi.com/2673-4583/18/1/7).
- Add a professional headshot and CV if desired.
- Review project descriptions and decide which projects are public and which should remain confidential.

The publications and project summaries in this starter are based on details shared in conversation. Edit them before launch as needed.
