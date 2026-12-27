# Abdul Vahaf Safir M. - Portfolio

React + Vite portfolio for a fresher Data Engineer / Web Developer.
Dark theme by default (blue and purple accents) with a light-mode toggle, sticky navigation,
scroll animations, typing effect, interactive project cards, SEO meta tags and a responsive layout.

## Folder structure

```
portfolio/
├── index.html                  SEO meta tags, fonts, theme pre-loader
├── package.json
├── vite.config.js
├── public/                     files served as-is from the site root
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── README-ADD-FILES-HERE.txt
├── .github/workflows/deploy.yml   optional GitHub Pages deployment
└── src/
    ├── main.jsx                entry point
    ├── App.jsx                 page layout (all sections in order)
    ├── data/portfolio.js       ALL your content - edit this file
    ├── styles/global.css       theme variables, layout, animations
    ├── hooks/
    │   ├── useTyping.js        typing effect
    │   ├── useTheme.js         light/dark toggle (saved in localStorage)
    │   ├── useReveal.js        scroll animations
    │   └── useActiveSection.js highlights the current nav link
    ├── assets/profile.png      profile picture
    └── components/
        ├── Navbar.jsx  Hero.jsx  About.jsx  Education.jsx  Internship.jsx
        ├── Certification.jsx  Skills.jsx  Projects.jsx  Contact.jsx  Footer.jsx
        └── Icons.jsx  Ph.jsx  SectionHeading.jsx  SkillIcon.jsx
```

## Run it in VS Code

1. Install **Node.js 20 or newer** from https://nodejs.org (LTS). Check with `node -v`.
2. In VS Code choose **File > Open Folder** and select this project folder.
3. Open the terminal with **Terminal > New Terminal** and run, one at a time:

```bash
npm install
npm run dev
```

4. Open the address Vite prints (normally http://localhost:5173). Edits save and refresh automatically.
5. Stop the server with `Ctrl + C`.

Other commands:

```bash
npm run build      # creates the production site in /dist
npm run preview    # serves the /dist build locally
```

## Fill in your own details

Everything you must replace is highlighted in **yellow** on the page and written as `[Like this]`.
Edit `src/data/portfolio.js`:

| What | Where in `portfolio.js` |
| --- | --- |
| Email and LinkedIn | `links` |
| Institution, years, grade | `education` |
| Company, role, dates, responsibilities, technologies, projects | `internship` |
| Completion date, credential ID, verify link, certificate image | `certification` |
| Project text, architecture steps, GitHub and demo links | `projects` |
| Working contact form | `formEndpoint` (see below) |

Also add to the `public/` folder:

- `Abdul-Vahaf-Safir-Resume.pdf` for the Download Resume button
- your certificate image (for example `certificate.png`), then set `certification.preview` to `"/certificate.png"`

Links left as `""` show a disabled "coming soon" button, so nothing points to a dead page.

### Contact form

By default the form opens the visitor's email app with the message filled in (no server needed).
For a form that sends directly: create a free form at https://formspree.io, copy its URL
(like `https://formspree.io/f/xxxxxxx`) and paste it into `formEndpoint`.

### Change the look

Colours are CSS variables at the top of `src/styles/global.css` (`--blue`, `--purple`, `--bg`, ...).
The light theme overrides them under `[data-theme="light"]`.

## Deploy to GitHub Pages

1. Push this project to your GitHub repository (for `Abdulvahafsafir.github.io` use the `main` branch).
2. On GitHub open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The included workflow builds and publishes the site on every push.

If you deploy to a project repo (for example `github.io/portfolio/`), set `base: "/portfolio/"` in `vite.config.js`.
After deploying, update the site URL in `index.html` (canonical, og:url, JSON-LD), `public/robots.txt` and `public/sitemap.xml`.

## Credits

Technology logos load from the open-source [Devicon](https://devicon.dev) set via jsDelivr.
If a logo cannot load, a letter badge is shown instead.
