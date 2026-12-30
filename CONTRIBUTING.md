# Editing the notes

Corrections in Bulgarian or English are welcome. In an issue, include the section, the page in the [2009 PDF](mathematical-logic.pdf) and the proposed correction. For a formula, give both versions so readers can compare them.

## Edit a chapter

Edit and preview the [Markdown chapters](markdown/) directly on GitHub. Keep the original PDF and TeXmacs file unchanged for comparison.

- Use the existing numbered headings, blank lines between paragraphs and `**bold labels**`. Mark editorial notes as in [section 3.1](markdown/03-axioms.md).
- Preserve the backslash in step labels like `1\)` so GitHub keeps the original proof numbering.
- Follow [GitHub's math syntax](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/writing-mathematical-expressions). Use `$...$` for inline formulas. Where symbols overlap with Markdown syntax, use backticks inside the dollar signs, as in ``$`p_{1}`$``.
- Use fenced `math` blocks for multi-line formulas and [truth tables](markdown/13-monadic.md).

Before submitting a pull request, preview the edited chapter and check the formulas and links. If you add or rename a chapter, update the [table of contents](README.md#съдържание) and the navigation links in the adjacent chapters.
