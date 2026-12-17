# Yuvraj Totade — AI, Data & Full-Stack Engineering Portfolio

A responsive, dependency-free portfolio. The new design prioritises engineering skills,
personal/academic projects and credentials. Professional experience is separate.

## Preview before publishing

Open `index.html` directly in a browser, or start a local server:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`. No Node.js, npm, build process or API keys required.

## Profile photo

The approved original portrait is bundled as `assets/profile.webp` without retouching or image editing.
The portrait frame crops it visually using CSS. The file must remain in the assets folder
when deploying. To update it later, replace `assets/profile.webp` with a new WebP photo
or update the `src`, width and height attributes of the image in `index.html`.

## Deploy to GitHub Pages

For a new site, create a public repository named `yuvrajhian.github.io` on your
GitHub account. If you already uploaded the earlier version, use that existing repository.

1. Extract the ZIP. Upload the **contents** of the ZIP directly to the repository root,
   preserving the `assets/` directory (not an enclosing portfolio folder).
2. Commit the changes to the `main` branch.
3. Open repository Settings → Pages.
4. Under Build and deployment, select Deploy from a branch, select `main` and `/ (root)`,
   then save. If already enabled for the root of main, the update deploys after commit.
5. Once deployment succeeds, visit `https://yuvrajhian.github.io/`.

## Verify public content

- Check dates, credentials, internship details and achievement claims.
- Confirm your chosen public email, GitHub and LinkedIn links. The phone number is intentionally omitted.
- Verify your original photo appears correctly in the portrait frame.
- The diagrams are illustrative concepts, not actual client app screenshots.
- No client names, internal project metrics, proprietary code, datasets or documents are included.
- Preview the navigation, project filters and expandable details on desktop and mobile.

All font files are bundled locally with their OFL licenses. No third-party analytics,
external font requests, trackers or backend services are required.
