# [Creative Concrete](https://www.creativeconcreteltd.ca/)

A Jekyll website for my brother's concrete business.

- Each service has its own page, written in `_services/` (one Markdown file per service).
- Projects and photos come from `_data/stories.yml` and appear on the gallery and the matching service pages.
- Service areas are set in `_data/service_area.yml`.
- The previous single-page site is kept at `/v1/` (hidden from search engines).
- Old `/v2/` preview links are redirected by `404.html`.

## How to add images

1. place the raw image files in the `images/originals` folder
2. add references to the images in `_data/stories.yml`
3. build the site using `jekyll serve`

## Image checks

You can run `bun run preflight-check` to ensure that the images are big enough and have non-draft titles (titles with hyphens are a false positive for now)

## Deployment

The site is automatically deployed from the docs folder, which gets generated/committed automatically on commit hook.
