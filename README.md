# Mads Sommer / Portfolio

A portfolio built with plain HTML, CSS and JavaScript. No frameworks, no installation, no build tools.

## Open it
1. Unzip the folder.
2. Open `index.html` in Chrome, Safari, or Firefox.
3. For development, open the folder in VS Code and use the **Live Server** extension if you like automatic refresh.

## Edit content
Edit the profile, projects and volunteer entries in `script.js`. Put new images, videos and reports in the relevant project or volunteer folder, then update the paths in the same file. Each project entry supplies both the homepage card and its case study.

For example, the TeamaGotchi cover is `assets/projects/teamagotchi/cover.webp`. Its gallery, video and report live in the same folder. Keep source exports outside the repository and put the files used by the site in these folders.

## Publish with GitHub Pages
Upload the folder contents (with `index.html` at the root of the GitHub repository), then open Repository Settings → Pages → Deploy from a branch → main / root. GitHub Pages provides a public URL.

## File structure
```
index.html
about.html
volunteer.html
style.css
script.js
CNAME
assets/
  site/       Profile photos and shared assets
  projects/   One folder per project
  volunteer/  One folder per role or award
```
