# Lucid Dreamworks

Static GitHub Pages site for luciddreamworks.in. Serve the repository root over HTTP to preview local routes, for example with `python -m http.server 4174 --bind 127.0.0.1`. No build is needed.

## Adding a project

Copy one `article.project` inside `#projects` in `index.html`, give it a unique ID, and replace its artwork, alternative text, category, availability, title, description and links. Remove the secondary link if there is no preview. The grid adds rows automatically and stacks on phones. Set a custom `object-position` in `studio.css` if the subject is off-center. Refresh `assets/studio/showcase.jpg` when the featured products change.

## Content

- `astral-drift/` hosts the flight experience and player resources. Its gallery uses `flight.js` and `assets/flight/`.
- `assets/studio/` contains The Quiet Tide artwork and a signed-out workspace capture from Lucid Co-Director, the studio social preview and posters for the YouTube catalog.

## YouTube catalog

The homepage lists the public [channel uploads](https://www.youtube.com/playlist?list=UUeNBVESNbAH3hrQvfkD1r7g), including Shorts. The catalog is static. It uses local posters and links to YouTube for playback. No API key, background service or GitHub Actions job is required.

For each new upload, copy a `#work .film` link in `index.html`. Update the watch or Shorts URL, local poster, duration, category, title and optional `data-keywords` for search. Keep the category spelling consistent. The buttons follow the order of the first video in each category. Visitors without JavaScript can still see every video.
