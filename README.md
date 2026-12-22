# Minimalist Data Analyst Portfolio

A lightweight, responsive portfolio built with **HTML, CSS, and vanilla JavaScript**. No dependencies, build tools, or paid hosting needed.

## Files
- `index.html`: page sections and content structure
- `styles.css`: responsive design
- `config.js`: **edit your name, links, and project list here**
- `script.js`: renders projects and handles the mobile menu
- `favicon.svg`: simple site icon
- `.nojekyll`: bypasses Jekyll processing on GitHub Pages

## Customize before publishing
1. Open `config.js` and replace `Your Name`, email, GitHub username, LinkedIn profile, Google Docs résumé link, and all sample project entries. **The four projects are illustrative, not verified real projects.**
2. Open `index.html` and edit the About, Skills, Experience, Education, availability statement, and contact text to reflect your actual background.
3. Make your Google Docs résumé viewable by people with the link (Viewer permission) if you want visitors to access it. Check the link in a private browser window.
4. Open `index.html` locally to preview. An internet connection is not required.
5. Replace the generic meta description in `index.html` with a personal summary.

## Publish on GitHub Pages
1. Create a **public** repository called `YOUR_USERNAME.github.io` (replace with your GitHub username), or choose another repository name for a project site.
2. Upload the site files to the repository root, keeping `index.html` at the top level.
3. In the repository, go to **Settings → Pages → Build and deployment**.
4. Select **Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
5. Visit `https://YOUR_USERNAME.github.io/` for a username-named repository. For another repo, visit `https://YOUR_USERNAME.github.io/REPO_NAME/`.

### Git command alternative
```bash
git init
git add .
git commit -m "Add data analyst portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
git push -u origin main
```
Create the empty remote repository first and replace `YOUR_USERNAME` before running commands. If you already cloned a repository, do not run `git init` or add a duplicate remote.

## Notes
- The contact button uses `mailto:` and opens the visitor's email application. There is no backend contact form.
- External profile and project links open in new tabs.
- No tracking, cookies, or external JavaScript libraries are included.
- The project cards are populated from `config.js`. Update or remove any sample you cannot substantiate.

Documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
