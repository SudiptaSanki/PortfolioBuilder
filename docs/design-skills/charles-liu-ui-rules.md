# Charles Liu — 30 UI Design & Motion Engineering Rules

Source: Charles Liu (co-founder of Gleam, `https://www.facebook.com/people/Charles-Liu/61587620532182/`)

## 20 UI Animation & Micro-Interaction Rules
1. **Buttons**: scale to `0.97` on `:active`.
2. **Entrances**: start at `scale(0.95)` with `opacity: 0`, never at `scale(0)`.
3. **Tooltips**: once one is open, show the next with no delay and no animation.
4. **Popovers**: set `transform-origin` to the button that opens them (Radix and Base UI give you a CSS variable for it).
5. **Speed**: keep UI animations under `300ms` (a `180ms` select feels faster than a `400ms` one).
6. **Keyboard**: no animation on anything the arrow keys move.
7. **Things people use all day**: skip the hover animation.
8. **Hover flicker**: move a child on hover, not the hovered element itself.
9. **Tap targets**: at least `44px`, with a `::before` hit area around a smaller icon.
10. **Things entering or leaving**: `ease-out`, never `ease-in`.
11. **Things moving on screen**: `ease-in-out`.
12. **Touch screens**: put hover effects inside `@media (hover: hover) and (pointer: fine)`.
13. **Easing**: use custom curves like `cubic-bezier(0.645, 0.045, 0.355, 1)` over CSS's built-in ones.
14. **Crossfades that still feel off**: add `2px` of `filter: blur()`.
15. **Groups**: stagger them (`stagger(0.07)`) instead of animating them as one.
16. **Swapping one element for another**: `AnimatePresence mode="popLayout"`, so the new one takes its place right away.
17. **Things that travel**: move them on an arc, not a straight line.
18. **At the arc's peak**: scale up to `1.3` and grow the shadow.
19. **Numbers**: roll the digits like an odometer instead of swapping them.
20. **Shaky animations**: `will-change: transform`, so the element stays on the GPU.

## 10 Everyday UI Engineering Rules
21. **Buttons**: disable a submit button while its request runs, and change its label, so a double click can't send it twice.
22. **Hit areas**: give small icon buttons a `44px` hit area with a pseudo-element (`position: absolute; inset: -10px`), so the icon can stay small.
23. **Dark mode**: set the theme in a blocking script in the `<head>`, so the page never flashes the wrong theme on refresh.
24. **Images**: set `aspect-ratio` (or `width` and `height`) on every image, so the page doesn't jump as they load.
25. **Forms**: wrap inputs in a `<form>` with `onSubmit`, so Enter submits.
26. **Anchor links**: give anything with an `id` `scroll-margin-top` the height of the sticky header, so headings don't land under it.
27. **Validation**: validate on blur or submit, not on every keystroke, and only re-check as they type once a field has shown an error.
28. **Errors**: when a request fails, show what happened and a retry button, never a spinner that runs forever or a blank screen.
29. **Toasts**: pause the timer on hover and while the tab is hidden.
30. **Sharing**: add an Open Graph image (`1200×630`), so your link shows a preview.
