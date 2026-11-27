# Hassu Patel — Portfolio Website Project Brief

## Project overview

Build a polished, distinctive personal portfolio for **Hassu Patel**, a Full-Stack Software Developer based in Surat, Gujarat, India.

The project already has **Next.js with TypeScript installed**. Continue in the existing project. Do not recreate the project, replace its setup, or switch frameworks.

The portfolio should feel like a carefully designed developer product—not a generic resume template. Build it incrementally, one section at a time, using the same design system throughout.

## Critical visual restrictions

**Do not use images anywhere on the website.**

- No profile photos, avatars, stock images, illustrations, or generated images.
- No background images, image placeholders, or external image services.
- Do not add image components.
- Use typography, CSS, borders, layout, subtle gradients, and Lucide icons only.
- Avoid decorative graphics that do not serve the content.

## Personal and professional information

- **Name:** Hasmi Patel
- **Role:** Full-Stack Software Developer
- **Location:** Surat, Gujarat, India
- **Education:** MCA (2023–2025), 8.8 CGPA; BSC (Mathematics), 9.45 CGPA
- **Professional background:** Software development experience with PHP/Laravel, React, and backend APIs; currently learning and building with , C#, and ASP.NET Core.
- **Interests:** Backend engineering, full-stack development, maintainable applications, system design, and problem-solving.



## Design system

### Colors

- Main background: `#0D1117`
- Secondary background: `#0F172A`
- Primary accent: `#38BDF8`
- Secondary accent: `#512BD4`
- Main text: `#F8FAFC`
- Muted text: `#94A3B8`
- Borders: subtle slate tones, such as `#334155`

Use a dark theme by default. Keep contrast accessible and avoid excessive gradients.

### Visual style

- Premium, minimal, developer-oriented.
- Strong typography and intentional whitespace.
- Balanced content width and responsive layouts.
- Fine borders and restrained accent color.
- Distinct section layouts; do not repeat the same card grid everywhere.
- No generic skill progress bars or percentage ratings.
- Avoid oversized gradient text, excessive glassmorphism, and distracting animation.

## Website structure

Build these sections/pages in order. Use a consistent global navigation and shared layout.

### 1. Home / Hero

Create a strong, typography-led first impression.

Suggested headline:
“Building practical software solutions with clean code and thoughtful engineering.”

Include:
- Hasmi Patel
- Full-Stack Software Developer
- Surat, India
- Brief, natural introduction
- View Projects CTA
- Contact Me CTA
- Resume download CTA, wired only when a real resume file is supplied

Keep the hero distinctive and spacious. Do not use a portrait or image.

### 2. About

Write a concise, credible introduction covering:
- Mathematics and MCA background
- Real-world software development experience
- Experience across frontend and backend development
- Interest in backend architecture, maintainability, and problem-solving
- Continuous learning through practical projects

Avoid generic “passionate since childhood” statements.

### 3. Skills & Technologies

Organize technologies into text-based groups. Use compact tags or clean typographic lists—not progress bars.

**Frontend**
- React
- Next.js
- JavaScript
- TypeScript
- Tailwind CSS
- Redux Toolkit

**Backend**
- Node.js
- Express.js
- ASP.NET Core
- C#
- PHP
- Laravel

**Databases**
- PostgreSQL
- SQL Server
- MySQL
- MongoDB
- Redis

**Tools & Concepts**
- Git
- Docker
- Kafka
- REST APIs
- Entity Framework Core

Do not imply equal professional depth in every technology.

### 4. Projects

Create a strong projects section with varied but consistent project layouts.

Each project can include:
- Name
- Short description
- Technologies
- Key features
- GitHub link
- Live demo link, if available

Projects to include:

**Blog Management System**
- ASP.NET Core 10, SQL Server, React, TypeScript
- Content management, authentication, CRUD, categories, and tags

**Self Management SaaS**
- ASP.NET Core, PostgreSQL, Entity Framework Core
- Personal management application using Clean Architecture

**Job Portal**
- Next.js, React, TypeScript, Redux Toolkit
- REST API integration, pagination, and structured frontend state

**Fleet Management System**
- Laravel, React, MySQL
- Application involving drivers, shippers, and transporters

Do not fabricate links or functionality. Use editable placeholders until actual links are provided.

### 5. Professional Experience

Create a clean timeline or editorial layout for professional experience.

Keep employer names, dates, and detailed responsibilities editable if they are not available. Focus on real software development, APIs, database work, integrations, and frontend/backend collaboration.

Do not inflate years of experience or claim professional expertise in technologies only used in personal projects.

### 6. Education

Display:
- Master of Computer Applications (MCA), 2023–2025 — 9.0 CGPA
- Mathematics degree — 9.45 CGPA

Use a simple timeline or compact academic layout.

### 7. Beyond Coding

Keep this optional and subtle. Highlight interests such as:
- System design
- Backend engineering
- DSA and problem-solving
- Building useful software products

Do not let this section distract from professional work.

### 8. Contact

Create a clear contact CTA with editable fields/links for:
- Email
- GitHub
- LinkedIn

Do not invent addresses or profile URLs. Use placeholders until supplied. Ensure links work when real values are added.

### 9. Footer

Use a minimal footer:
“Designed & built by Hassu Patel.”

Display the current year dynamically.

## Interactions and motion

- Smooth in-page navigation
- Subtle hover states
- Restrained entrance transitions
- Clear active navigation state where appropriate
- Responsive mobile navigation
- Respect `prefers-reduced-motion`
- Avoid animation that affects readability or performance

## Technical requirements

- Continue using the existing Next.js + TypeScript project.
- Inspect the existing project structure and conventions before editing.
- Do not reinstall or recreate Next.js.
- Use reusable React components and maintainable organization.
- Use semantic HTML and accessible controls.
- Ensure responsive behavior on desktop, tablet, and mobile.
- Optimize performance and avoid unnecessary dependencies.
- Use Lucide icons only where helpful; text and CSS should do most of the visual work.
- Keep content easy to edit.
- Do not add images or image-related dependencies.

## Incremental implementation workflow — important

This brief describes the whole project, but **do not build the whole website in one pass**.

Work section by section:

1. First inspect the current codebase.
2. Establish or refine the shared theme, global styles, layout, and navigation only.
3. Stop and wait for my next prompt.
4. On each later prompt, implement only the named section.
5. Preserve the existing design system and completed sections.
6. Do not rewrite unrelated files or redesign the whole site.
7. After each section, report what changed and any information I need to provide.

## Quality bar

The finished portfolio should look like the personal website of a thoughtful software engineer: technically credible, distinctive, refined, responsive, and easy to navigate.

It should not look like a generic template or a resume pasted into a webpage. Prioritize composition, typography, whitespace, and clear content.

## First task

Start now by inspecting the existing Next.js + TypeScript codebase and implementing **only the project foundation**:
- Global design tokens and styles
- Shared layout
- Navigation and mobile navigation
- Reusable buttons and section-heading styles, if useful

Do not build the Home, About, Skills, Projects, Experience, Education, or Contact content yet. Stop after the foundation and wait for my next instruction.
