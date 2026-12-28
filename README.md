# Lucid Dreamworks

Static GitHub Pages site for luciddreamworks.in. Serve the repository root over HTTP to preview local routes, for example with `python -m http.server 4174 --bind 127.0.0.1`. No build is needed.

## Google Search Console

After GitHub Pages deploys, open [sitemap.xml](https://luciddreamworks.in/sitemap.xml) and [robots.txt](https://luciddreamworks.in/robots.txt) to confirm both are public. In the [Search Console Sitemaps report](https://support.google.com/webmasters/answer/7451001), select the property for `luciddreamworks.in` and submit `https://luciddreamworks.in/sitemap.xml`. If the form already shows the domain, enter only `sitemap.xml`. Check the report for processing errors. Keep the existing Google verification tag in the homepage head.

The sitemap is maintained by hand. When adding, moving or removing a public page, keep its sitemap entry, internal links and canonical URL in sync. Use the HTTPS directory URL with a trailing slash. Keep image entries under the page that displays them, including previews and gallery images loaded by JavaScript. The app subdomain and YouTube links are outside this sitemap.

## Adding a project

Copy one `article.project` inside `#projects` in `index.html`, give it a unique ID, and replace its artwork, alternative text, category, availability, title, description and links. Remove the secondary link if there is no preview. The grid adds rows automatically and stacks on phones. Set a custom `object-position` in `studio.css` if the subject is off-center. Refresh `assets/studio/showcase.jpg` when the featured products change.

## Content

- `astral-drift/` hosts the flight experience and player resources. Its gallery uses `flight.js` and `assets/flight/`.
- `assets/studio/` contains The Quiet Tide artwork and a signed-out workspace capture from Lucid Co-Director, the studio social preview and posters for the YouTube catalog.

## YouTube catalog

The homepage lists the public [channel uploads](https://www.youtube.com/playlist?list=UUeNBVESNbAH3hrQvfkD1r7g), including Shorts. The catalog is static. It uses local posters and links to YouTube for playback. No API key, background service or GitHub Actions job is required.

For each new upload, copy a `#work .film` link in `index.html`. Update the watch or Shorts URL, local poster, duration, category, title and optional `data-keywords` for search. Keep the category spelling consistent. The buttons follow the order of the first video in each category. Visitors without JavaScript can still see every video.
