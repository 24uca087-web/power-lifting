# Prakash K — Portfolio

A responsive, static personal portfolio built with HTML, CSS, and vanilla JavaScript. It is designed to work on GitHub Pages and does not require a server, build step, or paid API.

## Personalize before publishing

1. Replace `assets/profile.svg` with your own optimized photo, or add `assets/profile.jpg` and update the image source in `index.html`. The circular profile image uses `object-fit: cover`.
2. Add your PDF as `assets/resume.pdf`. The **View My Resume** button downloads that file.
3. Replace the generic GitHub and LinkedIn links in `index.html` with your profile URLs.
4. Update each project card in `index.html` with real project descriptions, technology tags, and repository URLs when you have projects to share. The current cards are explicitly placeholders.
5. Review your contact details and education information before publishing.

The contact form opens a prefilled draft in the visitor's default email application. It does not submit to a server, send messages automatically, or store form data. To use a hosted form provider later, configure it separately and update the form behavior in `script.js`.

## Run locally

Open `index.html` in a browser, or serve the `portfolio` folder with any static file server. No dependencies or build tools are required.

## Publish with GitHub Pages

1. Create a GitHub repository for the site.
2. Upload the contents of this `portfolio` folder to the repository's root (so `index.html` is at the repository root), then commit and push to the default branch.
3. Open the repository on GitHub and go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the default branch and the `/(root)` folder, then select **Save**.
6. Wait for the Pages deployment to finish. GitHub will show the published URL in **Settings → Pages**.
7. Open the published URL and test the navigation, theme toggle, resume download, contact links, and mobile layout. Confirm that your resume and photo files are present in `assets/`.

All local assets use relative paths, so the site works both from the repository root and from a GitHub Pages project-site path.
