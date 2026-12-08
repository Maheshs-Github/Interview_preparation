# CSS Interview Questions with Answers

---

## 1. Basics

### 1. What is CSS?
CSS (Cascading Style Sheets) controls how HTML looks: colors, fonts, spacing, layout. It separates content (HTML) from presentation, so one stylesheet can style many pages.
```css
h1 { color: navy; font-size: 32px; }
```

### 2. What are the ways to add CSS to a page?
Three ways: inline (`style` attribute), internal (`<style>` tag in head), external (`<link>` to a `.css` file). External is preferred because it is reusable and cached by the browser.
```html
<p style="color:red">Inline</p>
<style>p{color:blue}</style>
<link rel="stylesheet" href="style.css">
```

### 3. What is the syntax of a CSS rule?
A selector picks the element, and a declaration block `{}` holds property-value pairs separated by semicolons.
```css
p { color: red; font-size: 16px; }
/* selector: p | property: color | value: red */
```

### 4. What does "Cascading" mean?
When multiple rules target the same element, the browser decides the winner using: importance (`!important`), specificity, then source order (last rule wins). Styles also inherit from parent to child.
```css
p { color: blue; }
p { color: red; }   /* wins: same specificity, later */
```

### 5. What is the difference between inline, internal, and external CSS?
Inline styles one element and has the highest priority. Internal styles one page. External styles many pages and keeps HTML clean. Use external in real projects.

### 6. What are CSS comments?
Written as `/* ... */`. They are ignored by the browser and used to explain or disable code.
```css
/* This styles the header */
header { background: #333; }
```

### 7. What is `@import`?
It loads another CSS file from inside CSS. It is slower than `<link>` because the browser finds it only after downloading the parent file.
```css
@import url("buttons.css");
```

### 8. What are vendor prefixes?
Prefixes like `-webkit-`, `-moz-` used for experimental features in specific browsers. Modern tools like Autoprefixer add them automatically.
```css
.box { -webkit-transition: all 1s; transition: all 1s; }
```

### 9. What is `!important`?
It forces a declaration to override normal specificity. Avoid overusing it because it makes CSS hard to maintain.
```css
p { color: red !important; }
```

### 10. What is inheritance in CSS?
Some properties (color, font-family, line-height) pass from parent to child automatically. Others (margin, padding, border) do not. You can force it with `inherit`.
```css
body { color: gray; }      /* all text inherits gray */
div { border: inherit; }   /* force inherit */
```

### 11. What are `inherit`, `initial`, `unset`, and `revert`?
`inherit` takes the parent's value. `initial` resets to the CSS default. `unset` acts as `inherit` for inherited properties and `initial` otherwise. `revert` goes back to the browser's default stylesheet.
```css
a { color: inherit; }
```

### 12. What is the difference between `reset.css` and `normalize.css`?
Reset removes all default browser styles (margin, padding to 0). Normalize keeps useful defaults and just makes them consistent across browsers.

### 13. How do you apply the same style to multiple elements?
Separate selectors with commas (grouping).
```css
h1, h2, h3 { font-family: Arial; }
```

### 14. What is the universal selector?
`*` matches every element. Often used for resets.
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
```

### 15. What is a CSS shorthand property?
A single property that sets several related values at once, such as `margin`, `padding`, `border`, `background`, `font`, `flex`.
```css
margin: 10px 20px 30px 40px;   /* top right bottom left */
border: 1px solid black;
```

### 16. How does the 4-value / 2-value / 1-value shorthand work?
Values go clockwise: top, right, bottom, left. Two values = vertical, horizontal. One value = all sides.
```css
padding: 10px;            /* all */
padding: 10px 20px;       /* top-bottom, left-right */
padding: 10px 20px 5px;   /* top, left-right, bottom */
```

### 17. What is the difference between `class` and `id` selectors in CSS?
`.class` can be used on many elements; `#id` is for one unique element and has higher specificity.
```css
.card { padding: 10px; }
#header { height: 60px; }
```

### 18. What is the `style` attribute vs a stylesheet?
`style` applies to one element only, has the highest specificity, and mixes content with design. Stylesheets are reusable and easier to maintain.

### 19. What does the `<meta name="viewport">` do for CSS?
It makes mobile browsers use the device width, so media queries and responsive CSS work properly.
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### 20. What are CSS properties and values? Give common ones.
Properties are style features; values are what you set. Common: `color`, `background`, `font-size`, `margin`, `padding`, `border`, `display`, `position`, `width`, `height`.

---

## 2. Selectors and Specificity

### 21. What are the types of CSS selectors?
Universal (`*`), type (`p`), class (`.a`), ID (`#a`), attribute (`[type="text"]`), grouping (`h1, h2`), combinators, pseudo-classes, and pseudo-elements.

### 22. What are combinator selectors?
They define relationships between elements:
- Descendant: `div p` (any p inside div)
- Child: `div > p` (direct child only)
- Adjacent sibling: `h1 + p` (p right after h1)
- General sibling: `h1 ~ p` (all p siblings after h1)
```css
ul > li { list-style: none; }
```

### 23. Descendant vs child selector?
`div p` selects all paragraphs nested at any depth inside div. `div > p` selects only paragraphs that are direct children.

### 24. What are attribute selectors?
Select elements by attribute or its value.
```css
input[type="text"] { border: 1px solid gray; }
a[href^="https"] { color: green; }   /* starts with */
a[href$=".pdf"] { color: red; }      /* ends with */
a[href*="shop"] { font-weight: bold; } /* contains */
```

### 25. What are pseudo-classes?
Keywords that select an element in a special state. Written with a single colon.
```css
a:hover { color: red; }
input:focus { outline: 2px solid blue; }
li:nth-child(2) { color: green; }
input:checked + label { font-weight: bold; }
```

### 26. List common pseudo-classes.
`:hover`, `:active`, `:focus`, `:visited`, `:checked`, `:disabled`, `:first-child`, `:last-child`, `:nth-child(n)`, `:not()`, `:empty`, `:focus-within`, `:is()`, `:where()`, `:has()`.

### 27. What are pseudo-elements?
Style a specific part of an element, or insert content. Written with double colon.
```css
p::first-letter { font-size: 2em; }
p::first-line { font-weight: bold; }
.note::before { content: "Note: "; }
::selection { background: yellow; }
```

### 28. Pseudo-class vs pseudo-element?
Pseudo-class (`:hover`) targets a state of an element. Pseudo-element (`::before`) targets a part of an element or creates virtual content.

### 29. What are `::before` and `::after`? Why is `content` required?
They insert generated content before/after an element's content. Without the `content` property they do not render.
```css
.required::after { content: " *"; color: red; }
```

### 30. How does `:nth-child()` work?
Selects elements by position using a number, keyword, or formula `an+b`.
```css
li:nth-child(odd) { background: #eee; }
li:nth-child(3n) { color: red; }   /* every 3rd */
```

### 31. `:nth-child` vs `:nth-of-type`?
`:nth-child(2)` picks the element only if it is the 2nd child of any type. `:nth-of-type(2)` picks the 2nd element of that specific tag type.

### 32. What is the `:not()` selector?
Excludes elements matching the selector inside it.
```css
li:not(.active) { opacity: 0.6; }
```

### 33. What are `:is()`, `:where()`, and `:has()`?
`:is()` groups selectors to shorten code (takes highest specificity inside). `:where()` is the same with zero specificity. `:has()` is a "parent selector", selecting an element that contains a given child.
```css
:is(h1, h2, h3) a { color: red; }
.card:has(img) { padding: 0; }
```

### 34. What is CSS specificity?
A scoring system that decides which rule wins when selectors conflict. Order from lowest to highest: type/pseudo-element < class/attribute/pseudo-class < ID < inline < `!important`.

### 35. How is specificity calculated?
Count as (inline, IDs, classes, types):
- `p` → 0,0,0,1
- `.box` → 0,0,1,0
- `#main` → 0,1,0,0
- `div .box p` → 0,0,1,2
Compare left to right; the higher value wins. If equal, the later rule wins.
```css
#a { color: red; }      /* wins */
.b { color: blue; }
```

### 36. Does the universal selector add specificity?
No. `*` has zero specificity.

### 37. What is the CSS cascade order of priority?
1. Importance (`!important`)
2. Origin (author styles beat browser defaults)
3. Specificity
4. Source order (later wins)

### 38. How do you override an inline style?
Only with `!important` in a stylesheet (or by editing the inline style). Avoid it; prefer removing the inline style.

### 39. How do you select the first and last element?
```css
li:first-child { font-weight: bold; }
li:last-child { border: none; }
```

### 40. How do you style a link in all its states?
Use LVHA order (Link, Visited, Hover, Active), so later states override earlier ones.
```css
a:link { color: blue; }
a:visited { color: purple; }
a:hover { color: red; }
a:active { color: orange; }
```

---

## 3. Box Model, Display, and Positioning

### 41. What is the CSS box model?
Every element is a rectangular box made of four layers from inside out: content, padding, border, margin. Total width = content + padding + border (+ margin outside).
```css
div { width: 200px; padding: 10px; border: 2px solid; margin: 20px; }
/* visible box width = 200 + 20 + 4 = 224px (content-box) */
```

### 42. What is `box-sizing`?
Controls what `width/height` include. `content-box` (default): width is content only. `border-box`: width includes padding and border, which makes sizing predictable.
```css
* { box-sizing: border-box; }
```

### 43. Margin vs padding?
Padding is space inside the border (background shows through it). Margin is space outside the border (transparent, separates elements).

### 44. What is margin collapsing?
Vertical margins of adjacent block elements merge into one: the larger margin wins instead of adding up. It does not happen in flex/grid containers or with horizontal margins.
```css
h1 { margin-bottom: 30px; }
p  { margin-top: 20px; }   /* gap is 30px, not 50px */
```

### 45. How do you center a block element horizontally?
Give it a width and set left/right margin to `auto`.
```css
.box { width: 300px; margin: 0 auto; }
```

### 46. Can margins be negative?
Yes. Negative margins pull an element toward neighbors or make it overlap. Padding cannot be negative.

### 47. What is the `display` property?
It defines how an element behaves in layout. Common values: `block`, `inline`, `inline-block`, `none`, `flex`, `grid`, `table`.

### 48. Block vs inline vs inline-block?
Block: full width, starts on a new line, accepts width/height/margins. Inline: flows with text, ignores width/height and vertical margins. Inline-block: flows inline but accepts width/height.
```css
span { display: inline-block; width: 100px; height: 40px; }
```

### 49. `display: none` vs `visibility: hidden` vs `opacity: 0`?
`display:none` removes the element and its space. `visibility:hidden` hides it but keeps the space. `opacity:0` makes it invisible, keeps space, and it can still receive clicks.

### 50. What is the `position` property?
It sets how an element is placed: `static` (default), `relative`, `absolute`, `fixed`, `sticky`. The `top/right/bottom/left` and `z-index` only work on positioned elements (not static).

### 51. Explain `relative` positioning.
The element stays in the normal flow (its space is kept) but can be shifted from its original place using top/left. It also becomes the reference point for absolute children.
```css
.box { position: relative; top: 10px; left: 20px; }
```

### 52. Explain `absolute` positioning.
The element is removed from the flow and placed relative to the nearest positioned ancestor (not static). If none, it uses the page.
```css
.parent { position: relative; }
.child  { position: absolute; top: 0; right: 0; }
```

### 53. Explain `fixed` positioning.
Positioned relative to the viewport; it stays in place while scrolling. Good for fixed navbars or chat buttons.
```css
.nav { position: fixed; top: 0; width: 100%; }
```

### 54. Explain `sticky` positioning.
Acts like relative until you scroll to a set offset, then sticks like fixed (within its parent).
```css
th { position: sticky; top: 0; background: white; }
```

### 55. What is `z-index` and when does it work?
Controls stacking order of overlapping elements; higher value is on top. It works only on positioned elements (and flex/grid children). A new stacking context can limit its effect.
```css
.modal { position: fixed; z-index: 1000; }
```

### 56. What is a stacking context?
A group of elements stacked together as a unit. Created by root element, positioned elements with z-index, `opacity < 1`, `transform`, `filter`, etc. A child can never go above an element outside its parent's context.

### 57. How do you center an element absolutely?
```css
.box {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}
```

### 58. What is `float`?
Moves an element left or right so text wraps around it. Originally used for layouts; now mainly for wrapping text around images.
```css
img { float: left; margin-right: 10px; }
```

### 59. What is `clear` and the clearfix?
`clear: both` stops an element from sitting next to floats. Clearfix fixes a parent collapsing when all children are floated.
```css
.clearfix::after { content: ""; display: table; clear: both; }
```

### 60. What is the `overflow` property?
Controls what happens when content is bigger than its box: `visible` (default), `hidden`, `scroll`, `auto`.
```css
.box { height: 100px; overflow: auto; }
```

### 61. How do you truncate text with an ellipsis?
```css
.title { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
```

### 62. How do you clamp text to multiple lines?
```css
p { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
```

### 63. What are `min-width`, `max-width`, `min-height`, `max-height`?
Set limits on size. `max-width: 100%` is key for responsive images.
```css
img { max-width: 100%; height: auto; }
```

### 64. What is `width: auto` vs `width: 100%`?
`auto` lets a block fill the available space including its padding/border. `100%` makes content width equal to the parent's width, so adding padding can overflow (unless `border-box`).

### 65. What is the `aspect-ratio` property?
Keeps a fixed width-to-height ratio.
```css
.video { width: 100%; aspect-ratio: 16 / 9; }
```

### 66. What is `object-fit`?
Controls how an image/video fits inside its box: `fill`, `contain`, `cover`, `none`, `scale-down`.
```css
img { width: 200px; height: 200px; object-fit: cover; }
```

### 67. What is `visibility: collapse`? / How do you hide an element but keep it for screen readers?
Use a visually-hidden class instead of `display:none` (which hides it from screen readers).
```css
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
```

### 68. What is the `outline` property and how does it differ from `border`?
Outline is drawn outside the border and does not take up space or affect layout. Useful for focus indicators. Never remove it without a replacement.

### 69. What is `border-radius`? How do you make a circle?
Rounds corners. Use 50% on a square element for a circle.
```css
.avatar { width: 80px; height: 80px; border-radius: 50%; }
```

### 70. What is `box-shadow` and `text-shadow`?
Adds shadows. Syntax: `x y blur spread color`.
```css
.card { box-shadow: 0 4px 10px rgba(0,0,0,0.2); }
h1 { text-shadow: 2px 2px 4px gray; }
```

### 71. What is `cursor`?
Changes the mouse pointer.
```css
button { cursor: pointer; }
```

### 72. What is `pointer-events`?
`pointer-events: none` makes an element ignore mouse clicks (clicks pass through).

### 73. What is the difference between `em` and `rem`?
`em` is relative to the parent's font size (compounds in nesting). `rem` is relative to the root `<html>` font size (predictable).
```css
html { font-size: 16px; }
h1 { font-size: 2rem; }  /* 32px */
```

### 74. All CSS units: px, %, em, rem, vh, vw, vmin, vmax, ch?
`px` absolute pixel. `%` relative to parent. `em` parent font. `rem` root font. `vh/vw` 1% of viewport height/width. `vmin/vmax` smaller/larger of vw/vh. `ch` width of the "0" character.
```css
.hero { height: 100vh; }
```

### 75. What is `calc()`?
Does math with mixed units in CSS.
```css
.main { width: calc(100% - 250px); }
```

### 76. What are `min()`, `max()`, and `clamp()`?
`min()` picks smaller, `max()` larger, `clamp(min, preferred, max)` keeps a value within a range. Great for fluid typography.
```css
h1 { font-size: clamp(1.5rem, 4vw, 3rem); }
```

### 77. What are `dvh`, `svh`, `lvh` units?
Dynamic/small/large viewport height units that handle mobile browser address bars. `100dvh` avoids the mobile `100vh` overflow bug.

### 78. What is `gap`?
Space between items in flex and grid, replacing margin hacks.
```css
.row { display: flex; gap: 16px; }
```

### 79. What is the `inset` property?
Shorthand for top, right, bottom, left.
```css
.overlay { position: absolute; inset: 0; }
```

### 80. What is `isolation` and `contain`?
`isolation: isolate` creates a new stacking context. `contain` tells the browser an element's internals are independent, improving performance.

---

## 4. Flexbox

### 81. What is Flexbox?
A one-dimensional layout system that arranges items in a row or column, with powerful alignment, spacing, and sizing control. Enable it with `display: flex` on the container.
```css
.container { display: flex; }
```

### 82. What are the main flex container properties?
`flex-direction`, `flex-wrap`, `flex-flow`, `justify-content`, `align-items`, `align-content`, `gap`.

### 83. What does `flex-direction` do?
Sets the main axis: `row` (default), `row-reverse`, `column`, `column-reverse`.
```css
.container { display: flex; flex-direction: column; }
```

### 84. `justify-content` vs `align-items`?
`justify-content` aligns items along the main axis. `align-items` aligns along the cross axis. In a row, main = horizontal, cross = vertical.
```css
.center { display: flex; justify-content: center; align-items: center; }
```

### 85. Values of `justify-content`?
`flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`.

### 86. Values of `align-items`?
`stretch` (default), `flex-start`, `flex-end`, `center`, `baseline`.

### 87. What is `flex-wrap`?
By default items squeeze into one line. `flex-wrap: wrap` lets them move to the next line.
```css
.container { display: flex; flex-wrap: wrap; }
```

### 88. `align-items` vs `align-content`?
`align-items` aligns items within each line. `align-content` aligns the lines themselves when there are multiple lines (needs wrap).

### 89. What are the flex item properties?
`flex-grow`, `flex-shrink`, `flex-basis`, `flex` (shorthand), `order`, `align-self`.

### 90. Explain `flex: 1`.
Shorthand for `flex: 1 1 0%`: item can grow, can shrink, starts from 0 basis. It makes items share leftover space equally.
```css
.item { flex: 1; }
```

### 91. What do `flex-grow`, `flex-shrink`, `flex-basis` do?
`flex-grow`: how much an item grows to fill extra space. `flex-shrink`: how much it shrinks when space is short. `flex-basis`: starting size before growing/shrinking.
```css
.sidebar { flex: 0 0 250px; }  /* fixed 250px */
.main { flex: 1; }
```

### 92. What is `order`?
Changes visual order of flex items without changing HTML. Default is 0.
```css
.item-3 { order: -1; }
```

### 93. What is `align-self`?
Overrides `align-items` for one individual item.
```css
.item { align-self: flex-end; }
```

### 94. How do you push one flex item to the far end?
Use `margin-left: auto` on that item.
```css
.nav .login { margin-left: auto; }
```

### 95. Flexbox vs Grid?
Flexbox is one-dimensional (row OR column), content-driven; good for components like navbars. Grid is two-dimensional (rows AND columns), layout-driven; good for page layouts. They are often used together.

---

## 5. CSS Grid

### 96. What is CSS Grid?
A two-dimensional layout system for rows and columns.
```css
.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
```

### 97. What is the `fr` unit?
A fraction of the available space in a grid container.
```css
grid-template-columns: 1fr 2fr;  /* second column twice as wide */
```

### 98. `grid-template-columns` and `grid-template-rows`?
Define column and row sizes.
```css
.grid { grid-template-columns: 200px 1fr 1fr; grid-template-rows: auto 100px; }
```

### 99. What is `repeat()`?
Shortcut for repeating track sizes.
```css
grid-template-columns: repeat(3, 1fr);
```

### 100. What is `minmax()`?
Sets a size range for a track.
```css
grid-template-columns: repeat(3, minmax(200px, 1fr));
```

### 101. `auto-fit` vs `auto-fill`?
Both create as many columns as fit. `auto-fill` keeps empty tracks; `auto-fit` collapses empty tracks so items stretch. Together with `minmax` it makes a responsive grid with no media queries.
```css
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
```

### 102. How do you place items in a grid?
Use line numbers or `span`.
```css
.item { grid-column: 1 / 3; grid-row: 1 / 2; }
.wide { grid-column: span 2; }
```

### 103. What are `grid-template-areas`?
Name regions and lay them out visually.
```css
.layout {
  display: grid;
  grid-template-areas: "header header" "sidebar main" "footer footer";
}
header { grid-area: header; }
```

### 104. `justify-items`, `align-items`, `place-items`?
Align items inside their grid cells. `place-items: center` centers both ways.
```css
.grid { display: grid; place-items: center; }
```

### 105. `justify-content` and `align-content` in Grid?
Align the whole grid inside the container when the grid is smaller than the container.

### 106. Implicit vs explicit grid?
Explicit = tracks you define. Implicit = tracks the browser auto-creates for extra items, controlled by `grid-auto-rows` / `grid-auto-columns`.

### 107. What is subgrid?
Lets a nested grid use its parent's tracks so children align across levels. `grid-template-columns: subgrid;`

### 108. How do you center a div in the middle of the screen?
```css
.parent { display: grid; place-items: center; min-height: 100vh; }
/* or flex: display:flex; justify-content:center; align-items:center; */
```

---

## 6. Colors, Backgrounds, Typography

### 109. Ways to define colors in CSS?
Named (`red`), HEX (`#ff0000`), RGB (`rgb(255,0,0)`), RGBA (with alpha), HSL (`hsl(0,100%,50%)`), HSLA, and modern `oklch()`.
```css
color: #3498db; background: rgba(0,0,0,0.5);
```

### 110. What is `opacity` vs `rgba`?
`opacity` makes the whole element (and children) transparent. `rgba` only makes that one color transparent.

### 111. What are the background properties?
`background-color`, `background-image`, `background-repeat`, `background-position`, `background-size`, `background-attachment`.
```css
.hero { background: url(a.jpg) center/cover no-repeat; }
```

### 112. `background-size: cover` vs `contain`?
`cover` fills the whole box (may crop). `contain` shows the whole image (may leave empty space).

### 113. How do you make a gradient?
```css
.box { background: linear-gradient(to right, red, blue); }
.circle { background: radial-gradient(circle, yellow, orange); }
```

### 114. Multiple backgrounds?
Separate with commas; the first is on top.
```css
background: url(a.png), linear-gradient(#fff, #ccc);
```

### 115. Common font properties?
`font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `font` (shorthand).
```css
body { font: 16px/1.5 "Segoe UI", sans-serif; }
```

### 116. What is a font stack and fallback?
A list of fonts; the browser uses the first available.
```css
font-family: "Poppins", Arial, sans-serif;
```

### 117. How do you use custom/web fonts?
Via `@font-face` or Google Fonts `<link>`.
```css
@font-face { font-family: "MyFont"; src: url("my.woff2") format("woff2"); font-display: swap; }
```

### 118. What does `font-display: swap` do?
Shows fallback text immediately and swaps to the custom font when loaded, avoiding invisible text.

### 119. Text properties?
`text-align`, `text-decoration`, `text-transform`, `letter-spacing`, `word-spacing`, `line-height`, `text-indent`, `white-space`.
```css
a { text-decoration: none; }
h1 { text-transform: uppercase; letter-spacing: 2px; }
```

### 120. `white-space` values?
`normal`, `nowrap` (no wrapping), `pre` (keep spaces/breaks), `pre-wrap`, `pre-line`.

### 121. `word-break` vs `overflow-wrap`?
Both handle long words. `overflow-wrap: break-word` breaks only if needed. `word-break: break-all` breaks anywhere.

### 122. What is `line-height` and good value?
Space between lines. Unitless value like `1.5` is recommended since it scales with font size.

### 123. What are CSS variables (custom properties)?
Reusable values defined with `--name` and used with `var()`. They are dynamic and can change at runtime or per theme.
```css
:root { --primary: #3498db; }
button { background: var(--primary, blue); }
```

### 124. How do you build dark mode with CSS?
Use variables with a media query or a class toggle.
```css
:root { --bg: white; --text: black; }
@media (prefers-color-scheme: dark) { :root { --bg: #111; --text: #eee; } }
body { background: var(--bg); color: var(--text); }
```

### 125. What are `currentColor` and `color-scheme`?
`currentColor` reuses the element's text color (handy for borders/icons). `color-scheme: light dark` tells the browser the page supports both themes.

---

## 7. Responsive Design

### 126. What is responsive web design?
Designing pages that adapt to any screen size using flexible layouts, flexible images, and media queries.

### 127. What are media queries?
Apply CSS only when conditions match (screen width, orientation, color scheme, print).
```css
@media (max-width: 768px) { .menu { display: none; } }
```

### 128. What is mobile-first vs desktop-first?
Mobile-first: write base CSS for small screens, then add `min-width` queries for larger. Desktop-first: base for large, then `max-width` queries for smaller. Mobile-first is preferred (lighter CSS, better performance).
```css
.box { width: 100%; }
@media (min-width: 768px) { .box { width: 50%; } }
```

### 129. Common breakpoints?
Roughly: 480px (phones), 768px (tablets), 1024px (laptops), 1200px+ (desktops). Choose breakpoints where your content breaks, not just device sizes.

### 130. How do you make images responsive?
```css
img { max-width: 100%; height: auto; }
```
Also use `srcset` and `<picture>` in HTML.

### 131. How do you create responsive typography?
Use `rem`, `vw`, or `clamp()`.
```css
h1 { font-size: clamp(1.5rem, 5vw, 3rem); }
```

### 132. What are container queries?
Style an element based on its container's size instead of the viewport.
```css
.card-wrap { container-type: inline-size; }
@container (min-width: 400px) { .card { display: flex; } }
```

### 133. How do you build a responsive layout without media queries?
Use Grid `auto-fit/minmax`, Flexbox with `wrap`, `clamp()`, and relative units.

### 134. How do you hide elements on mobile?
```css
@media (max-width: 600px) { .desktop-only { display: none; } }
```

### 135. How do you make a responsive navbar?
Flex row on desktop; on mobile stack or toggle with a hamburger.
```css
nav ul { display: flex; gap: 20px; }
@media (max-width: 600px) { nav ul { flex-direction: column; } }
```

### 136. Other media features?
`orientation`, `prefers-color-scheme`, `prefers-reduced-motion`, `hover`, `print`, `min-resolution`.
```css
@media print { nav, footer { display: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none; } }
```

### 137. What is the difference between `px`, `%`, and `vw` for responsive layout?
`px` is fixed, `%` follows parent size, `vw` follows viewport width. Use `%`/`fr`/`vw` for fluid layouts and `px` for small fixed things like borders.

---

## 8. Transitions, Transforms, Animations

### 138. What is a CSS transition?
Smoothly animates property changes over time when a state changes.
```css
.btn { background: blue; transition: background 0.3s ease; }
.btn:hover { background: red; }
```

### 139. Transition properties?
`transition-property`, `transition-duration`, `transition-timing-function`, `transition-delay`. Timing: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()`.

### 140. What are CSS transforms?
Visually move/rotate/scale/skew an element without affecting layout: `translate`, `rotate`, `scale`, `skew`.
```css
.box:hover { transform: scale(1.1) rotate(5deg); }
```

### 141. `transform-origin`?
Sets the point around which a transform happens (default center).

### 142. What are CSS animations and `@keyframes`?
Define multi-step animations with `@keyframes` and apply via `animation`.
```css
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
.box { animation: fade 1s ease-in-out infinite alternate; }
```

### 143. Animation properties?
`animation-name`, `-duration`, `-timing-function`, `-delay`, `-iteration-count`, `-direction`, `-fill-mode`, `-play-state`.

### 144. Transition vs animation?
Transition needs a trigger (hover/class change) and goes from A to B. Animation can run automatically, have many steps, and loop.

### 145. Which properties are best to animate for performance?
`transform` and `opacity`: they use GPU and avoid reflow. Avoid animating `width`, `height`, `top`, `left`.

### 146. What does `will-change` do?
Hints the browser that a property will change so it can optimize. Use sparingly.
```css
.box { will-change: transform; }
```

### 147. What are 3D transforms?
Use `perspective` and `rotateX/Y/Z`, `translateZ`.
```css
.card { transform: perspective(600px) rotateY(30deg); }
```

### 148. How do you make a loading spinner?
```css
.spinner { width: 40px; height: 40px; border: 4px solid #ddd; border-top-color: blue;
  border-radius: 50%; animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
```

### 149. What is `scroll-behavior`?
`html { scroll-behavior: smooth; }` makes anchor jumps scroll smoothly.

---

## 9. Advanced Topics

### 150. What is BEM?
A naming convention: Block__Element--Modifier. Keeps CSS readable and avoids conflicts.
```css
.card { }
.card__title { }
.card--featured { }
```

### 151. What are CSS preprocessors (Sass/SCSS)?
Tools that add variables, nesting, mixins, and functions, compiled into normal CSS.
```scss
$primary: blue;
.nav { a { color: $primary; &:hover { color: red; } } }
```

### 152. What is CSS nesting (native)?
Modern CSS now supports nesting without Sass.
```css
.card { color: black; &:hover { color: red; } .title { font-weight: bold; } }
```

### 153. What are CSS frameworks? Name some.
Prewritten CSS/components: Bootstrap, Tailwind CSS, Bulma, Foundation. Tailwind is utility-first; Bootstrap is component-based.

### 154. What are CSS Modules and CSS-in-JS?
CSS Modules scope class names locally per component file. CSS-in-JS (styled-components, Emotion) writes styles inside JavaScript. Both avoid global class clashes in React.

### 155. What is `@supports`?
Feature query: apply CSS only if the browser supports a property.
```css
@supports (display: grid) { .layout { display: grid; } }
```

### 156. What is `@layer`?
Controls cascade order by grouping styles into layers; later layers win regardless of specificity.
```css
@layer reset, base, components;
```

### 157. What are CSS counters?
Auto-numbering with CSS.
```css
body { counter-reset: sec; }
h2::before { counter-increment: sec; content: counter(sec) ". "; }
```

### 158. What are logical properties?
Direction-aware properties (`margin-inline`, `padding-block`, `inset-inline-start`) that work for both LTR and RTL languages.

### 159. What are `filter` and `backdrop-filter`?
`filter` applies effects (blur, grayscale) to an element. `backdrop-filter` blurs what is behind it (glassmorphism).
```css
.glass { backdrop-filter: blur(10px); background: rgba(255,255,255,0.2); }
img { filter: grayscale(100%); }
```

### 160. What is `mix-blend-mode`?
Blends an element with the content behind it, like Photoshop layers.

### 161. What is `clip-path`?
Cuts an element into a shape.
```css
.tri { clip-path: polygon(50% 0, 0 100%, 100% 100%); }
```

### 162. What is `scroll-snap`?
Makes scrolling snap to items, like carousels.
```css
.slider { scroll-snap-type: x mandatory; overflow-x: auto; }
.slide { scroll-snap-align: start; }
```

### 163. What are CSS shapes and `shape-outside`?
Wrap text around non-rectangular shapes with `float` + `shape-outside`.

### 164. How do you style forms and inputs?
Use `appearance`, `accent-color`, `:focus`, `:invalid`, and `::placeholder`.
```css
input:focus { outline: 2px solid blue; }
input:invalid { border-color: red; }
input::placeholder { color: gray; }
input[type="checkbox"] { accent-color: green; }
```

### 165. How do you style a custom checkbox or toggle?
Hide the real input and style its `label` using `:checked + label`.
```css
input:checked + .slider { background: green; }
```

### 166. How can you improve CSS performance?
Minify files, remove unused CSS, avoid deep selectors and `@import`, use `transform/opacity` for animations, load critical CSS first, use `contain`/`will-change` carefully.

### 167. What is critical CSS?
The minimum CSS needed to render above-the-fold content, inlined in `<head>`, while the rest loads later. Speeds up first paint.

### 168. What are render-blocking resources?
CSS in `<head>` blocks rendering until loaded. Reduce by splitting, minifying, and using `media` attributes.
```html
<link rel="stylesheet" href="print.css" media="print">
```

### 169. What is the difference between reflow and repaint?
Reflow recalculates layout (size/position), which is expensive. Repaint redraws visuals (color) and is cheaper. Changing `width` causes reflow; changing `color` causes repaint; `transform` often avoids both.

### 170. How do you debug CSS?
Use browser DevTools: inspect element, see computed styles, toggle rules, check box model, and add temporary `outline: 1px solid red` to see layouts.

---

## 10. Practical and Scenario Questions

### 171. How do you center a div both horizontally and vertically?
```css
.parent { display: flex; justify-content: center; align-items: center; height: 100vh; }
```

### 172. How do you create a sticky footer?
```css
body { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
```

### 173. How do you make equal-height columns?
Flexbox/Grid does it by default.
```css
.row { display: flex; }
.col { flex: 1; }
```

### 174. How do you create a dropdown menu with CSS?
```css
.menu li { position: relative; }
.submenu { display: none; position: absolute; }
.menu li:hover .submenu { display: block; }
```

### 175. How do you create a tooltip with CSS?
```css
.tip { position: relative; }
.tip::after { content: attr(data-tip); position: absolute; bottom: 120%; left: 0;
  background: #333; color: #fff; padding: 4px 8px; opacity: 0; transition: .2s; }
.tip:hover::after { opacity: 1; }
```

### 176. How do you make a card layout?
```css
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
.card { border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,.15); padding: 16px; }
```

### 177. How do you make a hamburger menu show/hide with CSS only?
Use a hidden checkbox and `:checked ~ nav`.
```css
#toggle:checked ~ nav { display: block; }
```

### 178. How do you make a full-screen background image?
```css
body { background: url(bg.jpg) center / cover no-repeat fixed; min-height: 100vh; }
```

### 179. How do you make a responsive 2-column layout that stacks on mobile?
```css
.layout { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }
@media (max-width: 768px) { .layout { grid-template-columns: 1fr; } }
```

### 180. How do you create a sticky navbar?
```css
nav { position: sticky; top: 0; z-index: 100; background: white; }
```

---

## 11. Frequently Asked "Difference Between" Questions

### 181. `display:none` vs `visibility:hidden`
`none` removes the element from layout; `hidden` keeps its space.

### 182. `relative` vs `absolute` vs `fixed` vs `sticky`
Relative shifts from its own spot; absolute positions against a positioned parent; fixed against the viewport; sticky toggles between relative and fixed on scroll.

### 183. `margin` vs `padding`
Margin is outside the border; padding is inside it.

### 184. `em` vs `rem`
`em` follows parent font size; `rem` follows root font size.

### 185. `class` vs `id`
Class is reusable; id is unique and more specific.

### 186. `px` vs `%` vs `vw`
Fixed pixels vs percent of parent vs percent of viewport width.

### 187. `block` vs `inline` vs `inline-block`
Block fills width on a new line; inline flows with text; inline-block flows but accepts width/height.

### 188. `Flexbox` vs `Grid`
Flex is 1D (row or column); Grid is 2D (rows and columns).

### 189. `transition` vs `animation`
Transition needs a trigger and goes A to B; animation uses keyframes and can run on its own.

### 190. `:hover` vs `::before`
`:hover` is a pseudo-class (state); `::before` is a pseudo-element (generated content).

### 191. `inline` vs `internal` vs `external` CSS
Inline on an element, internal in a `<style>` tag, external in a `.css` file.

### 192. `opacity` vs `rgba`
`opacity` fades the whole element including children; `rgba` fades only one color.

### 193. `content-box` vs `border-box`
`content-box`: width excludes padding/border. `border-box`: width includes them.

### 194. `reset.css` vs `normalize.css`
Reset removes all defaults; normalize makes defaults consistent.

### 195. `@import` vs `<link>`
`<link>` loads in parallel and is faster; `@import` loads sequentially.

### 196. `min-width` vs `max-width` media queries
`min-width` applies from that width upward (mobile-first); `max-width` applies up to that width (desktop-first).

### 197. `float` vs `flex` for layout
Float is the old approach for wrapping text and needs clearfix; Flex is the modern layout tool.

### 198. `nth-child` vs `nth-of-type`
`nth-child` counts all siblings; `nth-of-type` counts only siblings of the same tag.

### 199. `vh` vs `dvh`
`vh` is a fixed viewport height; `dvh` adapts to mobile browser bars.

### 200. `CSS variables` vs `Sass variables`
CSS variables work at runtime and can change dynamically; Sass variables are compiled away at build time.
