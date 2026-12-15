# Greena.le — Natural & Eco-Friendly Personal Care

A responsive, static B2C storefront prototype with a browser-local admin studio. Built with HTML5, CSS3 and vanilla JavaScript. No npm, framework, build step, or database required.

## Project structure

```text
greena-le-ecommerce/
├── index.html
├── admin.html
├── README.md
├── vercel.json
├── netlify.toml
├── .nojekyll
├── css/
│   └── style.css
├── js/
│   ├── store.js
│   ├── main.js
│   ├── motion.js
│   └── admin.js
└── assets/
    └── images/
```

## Run locally

1. Extract the ZIP.
2. Open `index.html` directly in a modern browser, or serve the folder using any static server.
3. Open `admin.html` or choose **Admin demo** in the footer.
4. Demo credentials: `admin` / `greena123`.

A local server is recommended for consistent browser behavior, but no build step is needed. Example: `python -m http.server 8000`, then visit `http://localhost:8000`.

## Admin features

- Demo login interface.
- Product create, read, update and delete.
- Microblog create, read, update and delete.
- Sample catalogue and articles are seeded automatically.
- Data is stored in the current browser's `localStorage`; the demo login session uses `sessionStorage`.
- Storefront content reads the same localStorage data and updates when refreshed.

**Security and data limitations:** this is a frontend demonstration only. The login credentials and checks are visible in client-side JavaScript and are not secure authentication. localStorage is not a shared database, does not sync across devices or visitors, and can be edited by the browser user. Do not use it for real customer information, orders, payments, or production access control. A production store needs a backend, database, secure server-side authentication, validation, and payment integration.

## Motion and compatibility

The hero uses a small Three.js WebGL particle layer loaded from a CDN. It is decorative progressive enhancement; the page remains usable if the CDN, WebGL, or animation is unavailable. CSS illustration is the fallback. The experience respects `prefers-reduced-motion`. WebGPU is not required for the website to function.

## Deploy

### Vercel

1. Push the extracted project contents to a Git repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Select **Other** as the framework preset.
4. Leave the build command empty; the static files are served from the project root.
5. Deploy.

The included `vercel.json` enables clean URLs.

### Netlify

1. Push the project to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Leave the build command empty and set the publish directory to `.`.
5. Deploy.

The included `netlify.toml` sets the publish directory and basic security headers.

### GitHub Pages

1. Create a GitHub repository and upload the *contents* of this project to the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Wait for the published URL shown in the Pages settings.

The `.nojekyll` file is included, and all local CSS/JS references are relative so project-site URLs such as `username.github.io/repository/` work.

## Notes

- Prices and products are demonstration data, not live inventory.
- Product imagery is represented by lightweight CSS product illustrations, avoiding large external image dependencies.
- Google Fonts and Three.js are loaded from CDNs; if unavailable, local system font and CSS visual fallbacks are used.
