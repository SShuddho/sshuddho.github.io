# Safius Sakib Shuddho – Academic Website

Source code for my personal academic website, built with Jekyll and hosted on GitHub Pages.

**Live site:** https://sshuddho.github.io/

## Layout files

```
_layouts/default.html   page shell, theme script, print helper
_includes/navbar.html   fixed top navigation (Home, Research, CV, Background) + theme toggle
_includes/sidebar.html  fixed profile sidebar (photo, name, details, links)
_includes/footer.html   footer
assets/css/styles.css   all custom styling
assets/fonts/           self-hosted Inter (see below)
assets/pdfs/            CV, transcripts, certificates, reports
```

## Things to fill in

Placeholders are shown on the site as dashed amber boxes starting with **[TODO …]**, and as `<!-- TODO -->` comments in the source. Search for `TODO` to find them all:

- Research interest statement (`research.html`)
- Master's thesis details (`research.html`)
- ICTP internship summary and links (`research.html`, plus one line in the Home highlight)
- November 2026 online seminar details (`research.html`)
- "Currently" extras (`index.html`)

### Profile picture

The sidebar contains a placeholder. Add a square image at `assets/img/profile.jpg` and follow the comment in `_includes/sidebar.html` to swap it in.

### Inter font (self-hosted)

Download the Inter variable font and save it as `assets/fonts/InterVariable.woff2` (instructions in `assets/fonts/README.txt`). Until then the site uses the system UI font. Crimson Pro is loaded from Google Fonts.

## Theme

Light and dark colours are defined once in `assets/css/styles.css` with CSS `light-dark()`. The toggle stores the choice in `localStorage` (`theme`); without a saved choice the site follows the system setting.

## Technologies

- Jekyll (GitHub Pages)
- HTML5, CSS3
- Bootstrap 5 (grid, collapse navbar, utilities)

## Local development

```bash
bundle install
bundle exec jekyll serve
```

The site is then available at `http://localhost:4000/` (the `baseurl` in `_config.yml` is empty).

## License

This repository is the source code for my personal academic website.
