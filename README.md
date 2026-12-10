# Little Buds School homepage

The website for Little Buds School, Indrapalem, Kakinada (littlebudsschool.in). A static site built with
[Astro](https://astro.build) and TypeScript.

## Working on it

Needs Node 22 or newer.

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Install dependencies                                    |
| `npm run dev`     | Start a local server at `http://localhost:4321`         |
| `npm run check`   | Type-check the project and validate the content files   |
| `npm run build`   | Build the site into `dist/`                             |
| `npm run preview` | Serve the built site locally                            |

## Changing the content

| To change                                   | Edit                                                             |
| ------------------------------------------- | ---------------------------------------------------------------- |
| An event                                    | A file in `src/content/events/` (one Markdown file per event)    |
| Photos and videos                           | `src/content/gallery/gallery.yaml`                               |
| Phone, email, address, hours, social links  | `src/data/site.ts`                                               |
| Page text                                   | The page in `src/pages/`, or `src/components/AboutIntro.astro`   |
| Colours, fonts, corner sizes                | `src/styles/tokens.css`                                          |

### Events

Copy an existing file in `src/content/events/` and change the details at the top. `startDate` is required;
`endDate`, `time`, `location`, `audience` and `image` are optional. Text below the second `---` line is the
description.

Events move from "Upcoming Events" to "Past Events" by themselves on the day after they end.

### Photos and videos

Put the photo in `src/assets/gallery/` and add an entry for it to `gallery.yaml`, with a short description in
`alt` for people who cannot see the image. Add `showOnHome: true` to show it on the home page as well. The
build makes the small and large versions of each photo.

A video is either a YouTube link (`youtube:`) or a file placed in `public/media/` (`file: media/name.mp4`).
YouTube is the better choice for anything long, because video files are served as they are.

`npm run check` reports a mistake in any of these files, for example a missing date or a photo that does not
exist.

## Contact form

The form posts to [Web3Forms](https://web3forms.com), which emails each message to the school. It needs an
access key, set as `PUBLIC_WEB3FORMS_KEY` (a repository variable for deployments, or a line in a local `.env`
file). The key is public by design. Without a key, submitting the form opens the visitor's email app with the
message filled in.

## Deployment

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`. The workflow
passes the address Pages serves the site from to the build, so the same code works under
`https://littlebudsschool.github.io/lbs-homepage/` and at the root of the school's own domain.

Copies served from anywhere other than `littlebudsschool.in` are marked `noindex` so they stay out of search
results.
