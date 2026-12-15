<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The Prestamype marketing page is implemented at `/` with local semantic design tokens and self-contained page sections; this keeps the branded layout cohesive while external account and help links continue to lead to the official site.
- Images and icons taken from the official Prestamype site are stored through project-scoped asset pointers; this avoids runtime hotlinking and keeps them available in preview.
- Page styling lives in `src/styles.css` as plain section classes driven by brand tokens measured from the reference landing (https://www.prestamype.com/invertir-factoring); re-measure the reference rather than eyeballing when a section must match it.
- Investment comparison values live in a shared browser-safe module and have focused rule tests; this keeps rates, minimums and terms consistent across page sections.
