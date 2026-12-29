# Editing the notes

Corrections in Bulgarian or English are welcome. In an issue, include the section, the page in the [2009 PDF](mathematical-logic.pdf) and the proposed correction. For a formula, give both versions so readers can compare them.

Edit the appropriate UTF-8 file in [latex/chapters](latex/chapters/). Keep the original PDF and TeXmacs file unchanged for comparison. Mark editorial notes explicitly, as in sections 3.1 and 11.1. Keep the web edition in sync when changing a chapter.

## Typeset the LaTeX edition

Use LuaLaTeX with Bulgarian language support, AMS fonts, FreeSerif, fontspec, geometry and hyperref. On Debian or Ubuntu, the packages are listed in the [workflow](.github/workflows/latex.yml). From the repository root, run

```sh
cd latex
lualatex -no-shell-escape -halt-on-error main.tex
lualatex -no-shell-escape -halt-on-error main.tex
```

The second run fills the table of contents. The output is `latex/main.pdf` and will have different page breaks from the 2009 edition. GitHub Actions also builds this edition on changes to the LaTeX files and saves it as a workflow artifact.

## Rebuild the website

The checked-in `index.html` works offline with the adjacent `web/` directory. It uses native MathML. Rebuilding requires Node.js 20 or later and npm. From the repository root, run

```sh
npm install --ignore-scripts
npm run build
```

Commit the regenerated `index.html` with your source changes. The [builder](web/build.mjs) reads the chapter order from `latex/main.tex`. It supports section and subsection headings, blank lines between paragraphs, simple `\textbf{...}` labels, inline `$...$` and display `\[...\]` math. Use [KaTeX-supported math](https://katex.org/docs/supported.html). Extend the builder if you introduce new LaTeX commands outside formulas.

Open `index.html` and check the edited paragraph, its formulas and the link to the original PDF. Try searching for a Bulgarian term such as „Линденбаум“ and a command such as `\forall`.

## GitHub Pages

In the repository's [Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), choose **Deploy from a branch**, select the default branch and **/ (root)**, then save. The site uses relative paths and works under any repository name. The empty `.nojekyll` file keeps the generated HTML and original source files available as static files.
