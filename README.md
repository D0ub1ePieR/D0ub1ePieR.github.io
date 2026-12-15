# Yijie Zhong's Personal Academic Homepage

Personal academic homepage for Yijie Zhong (仲奕杰), built with Jekyll and hosted on GitHub Pages at [https://d0ub1epier.github.io](https://d0ub1epier.github.io).

## Structure

- `_config.yml` — Site metadata and Jekyll build configuration
- `_data/zh.yml` & `_data/en.yml` — Bilingual structured content (profile, news, education, research interests, publications, experience, talks, academic service)
- `_layouts/home.html` — Base HTML layout
- `_includes/` — Shared header, footer, and page content templates
- `index.md`, `publications.md`, `en/index.md`, `en/publications.md` — Bilingual page entry points
- `assets/` — Stylesheets, scripts, publication thumbnails, avatar, and downloadable CV PDF (`assets/files/cv.pdf`)

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

Then visit `http://localhost:4000`.
