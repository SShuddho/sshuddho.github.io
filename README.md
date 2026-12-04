# Safius Sakib Shuddho – Academic Website

Source code for my personal academic website, built with Jekyll and hosted on GitHub Pages.

**Live site:** https://sshuddho.github.io/

## Layout files

```
_layouts/default.html   page shell, theme script, print helper
_includes/navbar.html   fixed top navigation (Home, Research, CV, Background, Web Development) + theme toggle
_includes/sidebar.html  fixed profile sidebar on desktop; full block on mobile, with a compact strip that appears once it scrolls away
_includes/footer.html   footer
_includes/page-toc.html in-page table of contents (rail on wide screens, sticky bar on small ones)
assets/js/page-toc.js   scroll-spy and anchor offsets for the table of contents
assets/css/styles.css   all custom styling
assets/fonts/           self-hosted Inter (see below)
assets/pdfs/            CV, transcripts, certificates, reports
```

### Profile picture

The photo is `assets/img/image_shuddho.jpg`, used twice in `_includes/sidebar.html` (the desktop sidebar and the mobile strip). To change it, replace that file, or update both `<img>` tags if you rename it. Use a square image.

### Inter font (self-hosted)

Download the Inter variable font and save it as `assets/fonts/InterVariable.woff2` (instructions in `assets/fonts/README.txt`). Until then the site uses the system UI font. Crimson Pro is loaded from Google Fonts.

## Theme

Light and dark colours are defined once in `assets/css/styles.css` with CSS `light-dark()`. The toggle stores the choice in `localStorage` (`theme`); without a saved choice the site follows the system setting.

## Technologies

- Jekyll (GitHub Pages)
- HTML5, CSS3
- Bootstrap 5 (grid, collapse navbar, utilities)
- A little vanilla JavaScript (theme toggle, table-of-contents scroll-spy, screenshot zoom)

## Local development

```bash
bundle install
bundle exec jekyll serve
```

The site is then available at `http://localhost:4000/` (the `baseurl` in `_config.yml` is empty).

## License

This repository is the source code for my personal academic website.
