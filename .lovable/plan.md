# Interactive portfolio for M. Kalaiyarasu

A single-page, animated portfolio with a top menu that scrolls smoothly to each section. It is built on the project's existing setup (React + Tailwind CSS, which is HTML, CSS and JavaScript underneath).

## Sections

1. **Landing (intro)**
   - Your name, role and a short 2-3 line intro about you
   - Profile photo in a framed, softly glowing circle
   - A role line that types itself out (for example "Web Developer", "Problem Solver")
   - Two buttons: "View projects" and "Download resume"

2. **About**
   - A short paragraph about you, plus quick facts (education, location, what you are looking for)

3. **Skills** (two clearly separate groups)
   - **Technical skills**: cards with animated level bars (for example HTML, CSS, JavaScript, React, Python, Git)
   - **Soft skills**: icon cards (for example Communication, Teamwork, Problem solving, Time management, Adaptability)

4. **Projects**
   - Project cards with title, short description, tools used, and links to the live demo and code
   - Cards tilt and lift when the pointer moves over them

5. **Resume**
   - A short summary panel with a "Download resume" button that saves your resume PDF

6. **Contact**
   - Email, phone, LinkedIn and GitHub links
   - A simple message form that opens the visitor's email app with the message filled in

## Look and feel

- Dark theme: deep navy-black background, electric lime accent, off-white text
- Bold display headings (Space Grotesk) with a clean body font (Inter)
- Works on phone, tablet and desktop, with a slide-in menu on phones

## Animations

- Sections fade and slide in as you scroll to them
- Typing effect on the landing role line
- Slow moving glow blobs behind the landing section
- Skill bars fill up when they come into view
- Menu highlights the section currently on screen
- Scroll progress line at the top of the page
- Animations are reduced for visitors who turn motion off on their device

## What I need from you

I will start with realistic sample content so you can see the full design, then swap in the real details when you send them:

- Your resume PDF (until then the button downloads a sample resume)
- Your profile photo (until then a placeholder with your initials "MK")
- Your role/title, short bio, and education
- Your real skills list and 3-4 projects with links
- Email, phone, LinkedIn and GitHub

## Technical details

- One route, `src/routes/index.tsx`, composed from section components in `src/components/portfolio/` (Nav, Hero, About, Skills, Projects, Resume, Contact, Footer)
- All content in one file, `src/content/portfolio.ts`, so text can be changed in one place
- Design tokens (colors, gradients, shadows, fonts) in `src/styles.css` using oklch; fonts loaded with a `<link>` in `src/routes/__root.tsx`
- Animations with the `motion` library plus CSS keyframes; scroll reveal through `whileInView`, active menu item through IntersectionObserver
- Resume served as a fixed file at `public/downloads/resume.pdf`, linked with a same-origin `<a download>`
- Contact form uses a `mailto:` link, so no backend is needed
- Page title, description and share tags updated in the route `head()`
- Check: load the page in a browser, confirm each section renders, menu scrolling works, and the resume button downloads a non-empty PDF

## Optional ideas

- Light/dark theme switch
- Contact form that stores messages and emails them to you (needs Lovable Cloud)
- Certificates or achievements section
