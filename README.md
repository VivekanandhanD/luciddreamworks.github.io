# Lucid Dreamworks

Static GitHub Pages site for luciddreamworks.in. Serve the repository root over HTTP to preview local routes, for example with `python -m http.server 4174 --bind 127.0.0.1`. No build is needed.

## Adding a project

Copy one `article.project` inside `#projects` in `index.html`, give it a unique ID, and replace its artwork, alternative text, category, availability, title, description and links. Remove the secondary link if there is no preview. The grid adds rows automatically and stacks on phones. Set a custom `object-position` in `studio.css` if the subject is off-center. Refresh `assets/studio/showcase.jpg` when the featured products change.

## Content

- `astral-drift/` hosts the flight experience and player resources. Its gallery uses `flight.js` and `assets/flight/`.
- `assets/studio/` contains The Quiet Tide artwork and a signed-out workspace capture from Lucid Co-Director, the channel's Generic Coffee Ad poster and the studio social preview.
- Update the poster, film URL and accessible label together when changing the featured YouTube video.
