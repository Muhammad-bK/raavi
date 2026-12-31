# The Raavi Diaries

A static Jekyll journal for GitHub Pages. The editor publishes each post by committing a Markdown file. The site has no AI connection, tracking, or external font requests. Its only browser storage is the theme preference.

## Publish from GitHub

All files and commit history in this public repository are visible to everyone. Keep personal notes, drafts and chat exports elsewhere.

Pushes to `main` automatically build and deploy the Jekyll site with GitHub Actions. If Pages has not been enabled yet, open **Settings → Pages** and set the source to **GitHub Actions**. The site will be available at <https://muhammad-bk.github.io/raavi/> after the first successful deployment. Check **Actions** for build errors, then verify Archive, About, dark mode and the copy-link button. Opening `index.html` directly cannot render Jekyll.

## Publish an entry

In the repository use **Add file → Create new file**. For example, choose the filename _posts/2027-01-02-a-new-entry.md. Substitute the publication date and a unique lowercase slug. Use this format, including the dashes and the quotes around the number.

```markdown
---
layout: journal
title: "A New Entry"
number: "002"
---

First paragraph.

Second paragraph.
```

Preview your text and commit to main when ready. The homepage displays the newest dated post. Archive lists all posts. A future date may require another build after that date. Keep the filename stable to preserve shared URLs. The template supplies the Raavi signature.

## Appearance

Edit assets/style.css for type, spacing and colors. The canvas drawing in assets/site.js generates the river scene locally. The two font subsets use the SIL Open Font License. Retain the accompanying license files. The Urdu subset is for the word راوی.

[GitHub Pages documentation](https://docs.github.com/en/pages)
