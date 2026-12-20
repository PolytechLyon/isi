# AGENTS.md

Slides for three courses, built with reveal.js and Vite. The content is in French.

- ISI (`index.html`), Ingénierie des Systèmes d'Information: front-end development with Vue.js, and an introduction to Nuxt 4.
- ISI 1 (`isi1.html`), Ingénierie des Systèmes d'Information I: front-end development (HTML, JavaScript, DOM, Vue.js).
- ISI 2 (`isi2.html`), Ingénierie des Systèmes d'Information II: front-end development with Nuxt 4.

The three decks live in one repository because they share slides. For now they are almost identical: only their intro differs, and the Nuxt content is not written yet. They will diverge as course-specific chapters are added, but some slides will always stay in common.

## Layout

- Each top-level HTML file (`index.html`, `isi1.html`, `isi2.html`) is one deck. It lists the slides in presentation order, one `<section data-markdown="slides/<chapter>/<slide>.md">` per slide, grouped by chapter.
- The decks share chapters. Each has its own intro (`intro/`, `intro-isi1/`, `intro-isi2/`), so editing any other chapter changes every deck that includes it.
- `npm run build` builds only `index.html` (see `vite.config.mjs`). This is on purpose. Each deck is built in its own GitHub repository and published on that repository's GitHub Pages site. The slide sources stay in this repository. For ISI 1 and ISI 2, the deck repository's GitHub Actions workflow checks out the `master` branch of this repository, replaces `index.html` with the deck's file (`isi1.html` or `isi2.html`), then builds. For example, `deploy-from-isi.yml` in `PolytechLyon/isi1` runs `mv isi1.html index.html` and builds with `BASE=/isi1/`. Don't add the other decks to the Vite build inputs. `.github/workflows/deploy.yml` in this repository deploys the ISI deck as is.
- `public/slides/<chapter>/*.md`: the slide content (Markdown with reveal.js fragments).
- `public/code/<example>/`: runnable live examples (`index.html`, `script.js`, `style.css`). A slide embeds one with `<div data-code-example="<example>">`, which `src/main.js` turns into an iframe plus links to GitHub and to the standalone page.
- Classes on code blocks in slides: `not-runnable` hides the "evaluate" button on JavaScript snippets; `fix` is a styling class defined in `style/main.css`.
- `src/components/`: custom elements (web components) that slides can use as HTML tags. See "Components" below.

## Components

Each component in `src/components/` is a pair of files: `<name>.html` holds the shadow DOM template (a `<style>` block and the markup with its `<slot>` elements), and `<name>.js` imports it with `?raw`, attaches it to a shadow root, and calls `customElements.define`. `src/components/index.js` imports every component, and `src/main.js` imports `./components`, so all decks get them.

- `<browser-frame>` draws a browser window next to a server icon. The `url` attribute sets the text in the address bar. The `content` slot fills the window; the `network` slot goes between the window and the server (request and response labels).
- `<mini-website>` draws a page with a fixed header and sidebar. Its default slot fills the main area. It is meant to go in the `content` slot of `<browser-frame>`.

Both are used in `public/slides/vue-router/vue-multipage-animation.md` and `vue-spa-animation.md`.

When working with components:

- Register a new component by importing it in `src/components/index.js`. A `<script>` in a slide does not run, because the reveal.js Markdown plugin inserts slides with `innerHTML`. The template must live under `src/`, because Vite does not process `?raw` imports from `public/`.
- Always write an opening and a closing tag; custom elements cannot be self-closing. `<mini-website />` is read as an opening tag, and the whitespace that follows ends up in the slot.
- In a slide, don't put a component's opening and closing tags alone on one line (`<browser-frame></browser-frame>`): Markdown wraps that line in a `<p>`. Put the tags on separate lines, or put the element directly inside a `<div>` block with no blank line between them.
- Slotted content stays in the slide's DOM, so reveal.js classes (`fragment`, `deferred`, `from-left`, `from-right`) and inline styles work on it. Page styles (the theme, reveal.js's reset) apply to slotted content and override `::slotted()` rules from the template, so style slotted elements from the slide when needed.
- A slotted element fills its slot because the template makes the slot's container a flex column and gives slotted elements `flex: 1`. Keep that pattern when adding slots that should be filled.

## Conventions

- When a slide shows the code of a live example, the snippet and the files in `public/code/<example>/` must say the same thing. Change both together.
- Live example files use 4-space indentation. Slide snippets may use tighter indentation (1 or 2 spaces) and fold lines so the code fits on a slide; that difference is intended.
- Examples should be driven by user actions (a button click) rather than timers (`setInterval`), so students can connect the code to what happens. The reactivity examples follow this.

## Teaching decisions (don't flag these as problems)

- In the Vue chapter, "Composants" comes before "Syntaxe de gabarit" on purpose. The template-syntax examples use names returned by `setup()` and the notion of a component instance, so components are introduced first. Templates are described orally as "augmented HTML fragments" at the start of the components section.
- Some forward references are unavoidable and are covered orally by the presenter (for example, `:`/`@`/`v-for` syntax appearing in the demo and components slides before the template-syntax section).
- Prop binding (passing values from a parent component to a child) and attribute binding (binding a value to an HTML attribute) share the `:name="value"` syntax but are taught as distinct concepts. Introducing `:name` in "Composants" and `:value` again in "Syntaxe de gabarit" is not duplication.
- Event modifiers (`.stop`, `.prevent`, `.once`, …) are introduced under "Liaison d'événement" in "Syntaxe de gabarit".
