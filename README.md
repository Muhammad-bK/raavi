# The Raavi Diaries

A static Jekyll journal for GitHub Pages. The editor publishes each post by committing a Markdown file. The site has no AI connection, tracking, or external font requests. Its only browser storage is the theme preference.

## Publish from GitHub

1. Create a public repository named **raavi**. Initialize it with a README if you want to use the browser uploader. All files and history will be public. Keep personal notes, drafts and chat exports elsewhere.
2. Extract the ZIP. On desktop choose **Add file → Upload files**. Drag the contents of the extracted folder into GitHub, including the folders themselves. If you already created a README, you can skip uploading this README.
3. Commit to main. Check that index.html, archive.html, about.md, _config.yml, assets/, _layouts/ and _posts/ are in the repository root. Do not add a .nojekyll file. Keep the HTML permalinks flat so relative links work.
4. Choose **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. Check **Actions** for build errors. Use the link from Pages when the build completes.
5. Check Archive, About, dark mode and the copy-link button on the published site. Opening the source index.html directly cannot render Jekyll.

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
