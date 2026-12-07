# Portfolio site — Abdulrahman Ashraf

Three files, no build step, no frameworks, no external requests.

- `index.html` — the whole page
- `styles.css` — all styling, mobile-first, dark
- `script.js` — three small extras (footer year, scroll progress bar, fade-in on scroll). The page reads fine without it.

Open `index.html` in any browser, or serve the folder with `python3 -m http.server`.

`preview-phone.png` (390px CSS wide, rendered at 1.5x) and `preview-desktop.png` (1440px CSS wide, rendered at 1.25x) are full-page renders for review.

`assets/og.png` is the 1200x630 link-preview image, rendered from the page's own type and colours. It is referenced by the `og:image` and `twitter:image` tags as an absolute URL, so those two tags have to match wherever the site is published.

## Link preview

The head carries `og:title`, `og:description`, `og:image`, `og:url`, `og:type` (profile), `og:site_name`, image width, height and alt, and a `twitter:card` set to `summary_large_image` with matching title, description and image.

Both absolute URLs currently read `https://body184200-beep.github.io/portfolio/`, which assumes the repo is called `portfolio`. If it is published anywhere else, change `og:url`, `og:image` and `twitter:image` in `index.html` and nothing else. Scrapers cache aggressively: after a change, re-check the preview in a fresh chat before sending the link.

## Structure

Hero → 01 Selected work (Rafeeqi, SALUS, Exam App, ElectroViz 3D) → 02 More apps (10 tiles) → 03 Skills → 04 Education → 05 Get in touch.

Each project card has a `.shot-row` slot. All four cards are filled today; the strip is a horizontal scroll-snap row on phones and a three-up row above 560px. Dropping different images into a card is a copy of the existing `<ul class="shot-row">` block, no layout change.

## Screenshots

| Project | Images | Source |
| --- | --- | --- |
| Rafeeqi | `rafeeqi-1..3.jpg` | Official Google Play listing |
| SALUS | `salus-1..3.jpg` | Screenshots from his phone |
| Exam App | `quiz-1..3.jpg` | Stills from a screen recording he sent |
| ElectroViz 3D | `electroviz-1..3.jpg` | Screenshots from his phone |

The Rafeeqi, SALUS and ElectroViz shots are 576×1230 after cropping the phone status bar off the top, so they sit the same inside the frames. The Exam App stills were already cropped when he sent them, 576×1230, and were not cropped again. One supplied ElectroViz image (an onboarding slide) was left out on purpose: its title text overlaps the body text.

Nothing from the recording's login, profile or gallery screens is used, and no app screen anywhere on the page is mocked up or generated.

## Facts and links

Everything on the page comes from the CV (v6), the project's own repo, or things checked live on 7 Dec 2026:

- Rafeeqi on Google Play: `com.abdulrahman.rafeeqi`, developer Abdulrahman Ashraf, rated 5.0, 100+ installs, last updated 6 Nov 2026. `rafiki_app` has 10 test files in `test/`. Described as Android only, because the Play listing is the only store release so far.
- SALUS: `salus` repo README — React 18 + TypeScript front end, Node/Express API, SQLite via better-sqlite3, nine active ingredients across three categories, deterministic safety layer before the AI step.
- Exam App: `exam_app` repo — `lib/features/` holds auth, subjects, exams, questions and results; questions load per exam over Dio from a REST API; Provider holds state; a service locator wires repositories and data sources; the account flow covers register, verify code, sign in, reset password and edit profile. No test suite in the repo, so the page claims none.
- ElectroViz 3D: `elctroviz3d` repo — Flutter, `provider` 6.1.2, `vector_math` 2.1.4, two test files in `test/`. It is a university physics project and the card says so.
- Diar: `diar` repo README — offline-first marketplace with cart and catalogue in Hive. It sits in More apps, not Selected work, because there are no screenshots of it.
- GitHub account has 68 public repos, shown as "60+ on GitHub".

The Play numbers drift. Recheck rating, install count and the update date before publishing.

## Before publishing

The page is not published anywhere. When it goes up, the likely home is GitHub Pages on this repo folder.
