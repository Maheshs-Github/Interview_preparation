# HTML Interview Questions with Simple Answers

Format: **What** it is, **Why** it's used, **Example**.

---

## 1. Basics

### 1. What is HTML?
- **What:** HyperText Markup Language, the standard language that defines the structure of web pages.
- **Why:** Browsers read it to know what is a heading, paragraph, link, image, etc.
- **Example:** `<h1>Hello</h1><p>Welcome</p>`

### 2. What does HTML stand for?
- **What:** HyperText Markup Language. *HyperText* = text with links; *Markup* = tags that describe content.
- **Why:** The name tells its job: link documents together and mark up their structure.
- **Example:** `<a href="page.html">Go</a>` (hypertext link)

### 3. HTML vs HTML5?
- **What:** HTML5 is the latest version with new semantic tags, media, forms, and APIs.
- **Why:** Removes need for plugins (Flash) and gives better structure, audio/video, storage, canvas.
- **Example:** `<video>`, `<canvas>`, `<section>`, `<input type="email">` exist only in HTML5.

### 4. Basic structure of an HTML document?
- **What:** A fixed skeleton: doctype, `<html>`, `<head>`, `<body>`.
- **Why:** Browsers need a standard layout to render pages correctly.
- **Example:**
```html
<!DOCTYPE html>
<html lang="en">
  <head><title>My Page</title></head>
  <body><h1>Hi</h1></body>
</html>
```

### 5. Purpose of `<!DOCTYPE html>`?
- **What:** A declaration at the top that tells the browser the document is HTML5.
- **Why:** Without it, browsers enter quirks mode and may render inconsistently.
- **Example:** `<!DOCTYPE html>` (first line of every page)

### 6. `<head>` vs `<body>`?
- **What:** `<head>` holds invisible info (title, meta, links). `<body>` holds visible content.
- **Why:** Separates page settings from page content.
- **Example:** `<head><title>Shop</title></head><body><p>Items</p></body>`

### 7. Tags, elements, attributes?
- **What:** Tag = `<p>`. Element = opening tag + content + closing tag. Attribute = extra info inside the opening tag.
- **Why:** Tags define type, attributes configure behavior.
- **Example:** `<a href="x.html">Link</a>` → tag `<a>`, attribute `href`, element is the whole thing.

### 8. Empty (void) elements?
- **What:** Elements with no content and no closing tag.
- **Why:** They insert something rather than wrap something.
- **Example:** `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`

### 9. Block vs inline elements?
- **What:** Block takes full width and starts on a new line. Inline takes only needed width and stays in line.
- **Why:** Controls page flow and layout.
- **Example:** Block: `<div>`, `<p>`, `<h1>`. Inline: `<span>`, `<a>`, `<strong>`.

### 10. `<div>` vs `<span>`?
- **What:** `<div>` is a block container. `<span>` is an inline container.
- **Why:** Group elements for styling/scripting when no semantic tag fits.
- **Example:** `<div>Box</div>` and `<p>Hello <span style="color:red">World</span></p>`

### 11. HTML comments?
- **What:** Notes in code ignored by the browser.
- **Why:** Explain code or temporarily disable it.
- **Example:** `<!-- This is a comment -->`

### 12. HTML entities?
- **What:** Special codes for reserved or special characters.
- **Why:** Characters like `<` would otherwise be read as tags.
- **Example:** `&lt;` → <, `&gt;` → >, `&amp;` → &, `&copy;` → ©

### 13. Display reserved characters?
- **What:** Use entity codes instead of the raw character.
- **Why:** Prevents the browser from misreading them as markup.
- **Example:** `<p>5 &lt; 10 &amp; 10 &gt; 5</p>`

### 14. What is `&nbsp;`?
- **What:** A non-breaking space entity.
- **Why:** Adds extra space or stops two words from splitting across lines. Don't use it for layout; use CSS.
- **Example:** `Mr.&nbsp;Smith`

### 15. `<br>` vs `<hr>`?
- **What:** `<br>` = line break. `<hr>` = horizontal line (thematic break).
- **Why:** `<br>` for lines in addresses/poems; `<hr>` to separate sections.
- **Example:** `Line1<br>Line2<hr>`

### 16. Heading tags, does order matter?
- **What:** `<h1>` to `<h6>`, from most to least important.
- **Why:** Gives structure; important for SEO and screen readers. Don't skip levels, use one `<h1>`.
- **Example:** `<h1>Title</h1><h2>Section</h2><h3>Subsection</h3>`

### 17. `<b>` vs `<strong>`?
- **What:** `<b>` = bold visually only. `<strong>` = bold plus important meaning.
- **Why:** Screen readers stress `<strong>`.
- **Example:** `<strong>Warning:</strong> <b>Bold text</b>`

### 18. `<i>` vs `<em>`?
- **What:** `<i>` = italic visually. `<em>` = emphasized meaning.
- **Why:** `<em>` changes tone for screen readers.
- **Example:** `I <em>really</em> mean it. <i>Titanic</i>`

### 19. `<p>` vs `<br>`?
- **What:** `<p>` makes a paragraph with spacing. `<br>` just breaks the line.
- **Why:** Use `<p>` for separate blocks of text, `<br>` for a line break inside one.
- **Example:** `<p>Para 1</p><p>Para 2</p>`

### 20. `<pre>` and `<code>`?
- **What:** `<pre>` keeps spaces and line breaks. `<code>` marks computer code.
- **Why:** Display formatted code snippets.
- **Example:** `<pre><code>let x = 5;</code></pre>`

### 21. `lang` attribute?
- **What:** Declares the page language.
- **Why:** Helps screen readers pronounce correctly, helps search engines and translators.
- **Example:** `<html lang="en">`

### 22. `charset` meta tag, why UTF-8?
- **What:** Defines the character encoding of the page.
- **Why:** UTF-8 supports almost all languages and symbols, avoiding garbled text.
- **Example:** `<meta charset="UTF-8">`

### 23. `id` vs `class`?
- **What:** `id` = unique identifier. `class` = reusable group name.
- **Why:** `id` for one specific element (JS, anchors); `class` for shared styling.
- **Example:** `<div id="header" class="box"></div>` CSS: `#header{}` `.box{}`

### 24. Same `id` on many elements? Multiple classes?
- **What:** No, an `id` must be unique. Yes, an element can have many classes.
- **Why:** Duplicate ids break JS and anchors.
- **Example:** `<p class="big red bold">Text</p>`

### 25. Global attributes?
- **What:** Attributes usable on any HTML element.
- **Why:** Common features without per-tag rules.
- **Example:** `id`, `class`, `style`, `title`, `hidden`, `lang`, `tabindex`, `data-*`, `contenteditable`

### 26. Add a title and favicon?
- **What:** `<title>` sets the tab text; `<link rel="icon">` sets the tab icon.
- **Why:** Branding, bookmarks, SEO.
- **Example:** `<title>My Site</title><link rel="icon" href="favicon.ico">`

### 27. `<base>` tag?
- **What:** Sets a base URL for all relative links in the page.
- **Why:** Avoid repeating a long path.
- **Example:** `<base href="https://example.com/images/">` then `<img src="logo.png">`

### 28. Inline, internal, external CSS?
- **What:** Inline = `style` attribute. Internal = `<style>` tag. External = separate `.css` file.
- **Why:** External is best: reusable, cacheable, clean.
- **Example:** `<p style="color:red">` | `<style>p{color:red}</style>` | `<link rel="stylesheet" href="style.css">`

### 29. Add JavaScript to HTML?
- **What:** Use the `<script>` tag, inline or external.
- **Why:** Adds interactivity.
- **Example:** `<script src="app.js"></script>` or `<script>alert("Hi")</script>`

### 30. Inline vs internal vs external scripts?
- **What:** Inline = in an attribute (`onclick`). Internal = code inside `<script>`. External = separate `.js` file.
- **Why:** External is cleanest and cached by the browser.
- **Example:** `<button onclick="go()">` | `<script>function go(){}</script>` | `<script src="main.js"></script>`

---

## 2. Text, Links, and Images

### 31. How to create a hyperlink?
- **What:** The `<a>` tag with an `href` attribute.
- **Why:** Connects pages and resources.
- **Example:** `<a href="https://google.com">Google</a>`

### 32. Absolute vs relative URLs?
- **What:** Absolute = full address. Relative = path from the current file.
- **Why:** Absolute for external sites; relative for your own files (easier to move).
- **Example:** `https://site.com/img/a.png` vs `img/a.png`

### 33. `target="_blank"` and `rel="noopener noreferrer"`?
- **What:** `_blank` opens the link in a new tab. `noopener noreferrer` stops the new page from controlling your page.
- **Why:** Security and privacy.
- **Example:** `<a href="https://x.com" target="_blank" rel="noopener noreferrer">X</a>`

### 34. Anchor link to a section on the same page?
- **What:** Link `href="#id"` to an element with that `id`.
- **Why:** Quick navigation within long pages.
- **Example:** `<a href="#contact">Contact</a> ... <section id="contact"></section>`

### 35. `mailto:` and `tel:` links?
- **What:** Special link types that open the email app or phone dialer.
- **Why:** One-tap contact.
- **Example:** `<a href="mailto:a@b.com">Email</a> <a href="tel:+911234567890">Call</a>`

### 36. `download` attribute?
- **What:** Makes the link download the file instead of opening it.
- **Why:** Offer PDFs, images, etc. for download.
- **Example:** `<a href="cv.pdf" download>Download CV</a>`

### 37. How to add an image?
- **What:** The `<img>` tag with `src` and `alt`.
- **Why:** Display pictures.
- **Example:** `<img src="logo.png" alt="Company logo">`

### 38. Why is `alt` important?
- **What:** Alternative text describing the image.
- **Why:** Accessibility (screen readers), shows if the image fails, helps SEO.
- **Example:** `<img src="dog.jpg" alt="Brown dog running">`

### 39. `<img>` vs CSS background image?
- **What:** `<img>` is content; CSS background is decoration.
- **Why:** Use `<img>` for meaningful images (alt, SEO); CSS for decorative ones.
- **Example:** `<img src="a.png" alt="">` vs `div{background:url(a.png)}`

### 40. `width` and `height` on images?
- **What:** Set the image size.
- **Why:** Browser reserves space, preventing layout shift while loading.
- **Example:** `<img src="a.jpg" width="300" height="200" alt="">`

### 41. `srcset` and `sizes`?
- **What:** Provide multiple image versions and tell the browser which to pick.
- **Why:** Load smaller images on small screens, saving data.
- **Example:** `<img src="s.jpg" srcset="s.jpg 480w, l.jpg 1200w" sizes="(max-width:600px) 480px, 1200px" alt="">`

### 42. `<picture>` element?
- **What:** Container letting the browser choose between image sources/formats.
- **Why:** Art direction and modern formats (WebP) with fallback.
- **Example:**
```html
<picture>
  <source srcset="a.webp" type="image/webp">
  <img src="a.jpg" alt="Photo">
</picture>
```

### 43. Lazy loading images?
- **What:** Loads images only when near the viewport.
- **Why:** Faster initial page load.
- **Example:** `<img src="a.jpg" loading="lazy" alt="">`

### 44. Image map?
- **What:** An image with clickable regions.
- **Why:** Different parts of one image link to different places.
- **Example:** `<img src="map.png" usemap="#m" alt=""><map name="m"><area shape="rect" coords="0,0,50,50" href="a.html"></map>`

### 45. `<figure>` and `<figcaption>`?
- **What:** `<figure>` wraps self-contained media; `<figcaption>` is its caption.
- **Why:** Semantic link between an image and its caption.
- **Example:** `<figure><img src="a.jpg" alt=""><figcaption>Sunset</figcaption></figure>`

### 46. Web image formats?
- **What:** JPEG (photos), PNG (transparency), GIF (simple animation), SVG (vector/logos), WebP/AVIF (modern, small).
- **Why:** Choose by quality vs file size.
- **Example:** Logo → SVG, photo → WebP/JPEG, screenshot → PNG.

### 47. `<mark>`, `<small>`, `<del>`, `<ins>`, `<sub>`, `<sup>`?
- **What:** Text-level tags: highlight, small print, deleted, inserted, subscript, superscript.
- **Why:** Add meaning/formatting to text.
- **Example:** `<mark>hi</mark> <del>old</del> <ins>new</ins> H<sub>2</sub>O x<sup>2</sup>`

### 48. `<abbr>`, `<blockquote>`, `<q>`?
- **What:** `<abbr>` = abbreviation with tooltip. `<blockquote>` = long quote block. `<q>` = short inline quote.
- **Why:** Semantic meaning for text.
- **Example:** `<abbr title="HyperText Markup Language">HTML</abbr> <q>Be yourself</q>`

### 49. `<time>` tag?
- **What:** Marks a date/time in machine-readable form.
- **Why:** Helps search engines and tools understand dates.
- **Example:** `<time datetime="2026-10-26">26 Oct 2026</time>`

---

## 3. Lists and Tables

### 50. Types of lists?
- **What:** Unordered (bullets), ordered (numbers), description (term + definition).
- **Why:** Organize related items.
- **Example:** `<ul>`, `<ol>`, `<dl>`

### 51. `<ul>` vs `<ol>` vs `<dl>`?
- **What:** `<ul>` bullets, `<ol>` numbers, `<dl>` term/description pairs.
- **Why:** Pick by whether order matters or you need definitions.
- **Example:**
```html
<ul><li>Tea</li></ul>
<ol><li>Step 1</li></ol>
<dl><dt>HTML</dt><dd>Markup language</dd></dl>
```

### 52. Nested list?
- **What:** A list placed inside an `<li>`.
- **Why:** Show hierarchy (menus, sub-items).
- **Example:** `<ul><li>Fruits<ul><li>Apple</li></ul></li></ul>`

### 53. `<ol>` attributes?
- **What:** `type` (1, a, A, i, I), `start` (starting number), `reversed` (count down).
- **Why:** Customize numbering.
- **Example:** `<ol type="A" start="3" reversed>`

### 54. How to create a table?
- **What:** `<table>` with `<tr>` rows, `<th>`/`<td>` cells.
- **Why:** Show tabular data.
- **Example:** `<table><tr><th>Name</th></tr><tr><td>Ravi</td></tr></table>`

### 55. `<thead>`, `<tbody>`, `<tfoot>`?
- **What:** Group header, body, and footer rows.
- **Why:** Structure, styling, accessibility, and repeating headers when printing.
- **Example:** `<table><thead>...</thead><tbody>...</tbody><tfoot>...</tfoot></table>`

### 56. `<th>` vs `<td>`?
- **What:** `<th>` header cell (bold, centered). `<td>` normal data cell.
- **Why:** Semantics for screen readers.
- **Example:** `<tr><th>Name</th><td>Ravi</td></tr>`

### 57. `colspan` and `rowspan`?
- **What:** Make a cell span multiple columns or rows.
- **Why:** Merge cells.
- **Example:** `<td colspan="2">Merged</td>`

### 58. `<caption>`?
- **What:** The title of a table.
- **Why:** Describes the table for users and screen readers.
- **Example:** `<table><caption>Sales 2026</caption>...</table>`

### 59. `<colgroup>` and `<col>`?
- **What:** Define styling for whole columns.
- **Why:** Style columns without repeating on each cell.
- **Example:** `<colgroup><col style="background:#eee"></colgroup>`

### 60. Tables for page layout?
- **What:** No, don't.
- **Why:** Tables are for data; layout tables hurt accessibility, responsiveness, and SEO. Use Flexbox/Grid.
- **Example:** Use `display:flex` for columns instead of `<table>`.

### 61. Make a table responsive?
- **What:** Wrap it in a scrollable container.
- **Why:** Wide tables overflow on mobile.
- **Example:** `<div style="overflow-x:auto"><table>...</table></div>`

---

## 4. Forms and Inputs

### 62. How to create a form?
- **What:** The `<form>` tag wrapping inputs and a submit button.
- **Why:** Collect user data.
- **Example:** `<form action="/login" method="post"><input name="user"><button>Login</button></form>`

### 63. `action` and `method`?
- **What:** `action` = URL that receives the data. `method` = how it's sent (GET/POST).
- **Why:** Tells the browser where and how to submit.
- **Example:** `<form action="/save" method="post">`

### 64. GET vs POST?
- **What:** GET puts data in the URL; POST sends it in the request body.
- **Why:** GET for searching/bookmarkable; POST for sensitive or large data (passwords, uploads).
- **Example:** GET: `/search?q=html`. POST: login form.

### 65. `enctype`?
- **What:** How form data is encoded on submit.
- **Why:** `multipart/form-data` is required for file uploads.
- **Example:** `<form method="post" enctype="multipart/form-data">`

### 66. Input types?
- **What:** `type` decides the kind of input.
- **Why:** Right keyboard, validation, and UI.
- **Example:** `text`, `password`, `email`, `number`, `checkbox`, `radio`, `file`, `date`, `submit`, `hidden`

### 67. New HTML5 input types?
- **What:** `email`, `url`, `tel`, `number`, `range`, `date`, `time`, `color`, `search`.
- **Why:** Built-in validation and mobile-friendly keyboards.
- **Example:** `<input type="email">` `<input type="range" min="0" max="10">` `<input type="color">`

### 68. `<input>` vs `<textarea>`?
- **What:** `<input>` = single line. `<textarea>` = multi-line.
- **Why:** Textarea for comments/messages.
- **Example:** `<textarea rows="4" cols="30"></textarea>`

### 69. `<select>`, `<option>`, `<optgroup>`?
- **What:** Dropdown list, its choices, and groups of choices.
- **Why:** Pick from a fixed set of options.
- **Example:** `<select><optgroup label="Fruits"><option>Apple</option></optgroup></select>`

### 70. Radio buttons and checkboxes?
- **What:** Radio = choose one. Checkbox = choose many. Radios with the same `name` form a group.
- **Why:** Single vs multiple selection.
- **Example:** `<input type="radio" name="g" value="m"> <input type="checkbox" name="c">`

### 71. `<button>` vs `<input type="button">`?
- **What:** `<button>` can hold HTML (icons, text). `<input>` only a text value.
- **Why:** `<button>` is more flexible.
- **Example:** `<button><b>Save</b></button>` vs `<input type="button" value="Save">`

### 72. Button types?
- **What:** `submit` (sends form), `reset` (clears form), `button` (does nothing by default).
- **Why:** Control form behavior.
- **Example:** `<button type="submit">Send</button> <button type="reset">Clear</button>`

### 73. `<label>` and `for`?
- **What:** Text description tied to an input via `for` = input's `id`.
- **Why:** Clicking the label focuses the input; screen readers read it.
- **Example:** `<label for="n">Name</label><input id="n">`

### 74. `name` vs `id` in forms?
- **What:** `name` = key sent to the server. `id` = unique ID for CSS/JS/label.
- **Why:** Without `name`, the value isn't submitted.
- **Example:** `<input id="u1" name="username">`

### 75. `placeholder`, `value`, `defaultValue`?
- **What:** `placeholder` = hint text. `value` = actual content. `defaultValue` = initial value (JS property).
- **Why:** Guide the user or prefill.
- **Example:** `<input placeholder="Enter name" value="Ravi">`

### 76. `readonly` vs `disabled`?
- **What:** `readonly` can't be edited but is submitted and focusable. `disabled` can't be edited, isn't submitted, and isn't focusable.
- **Why:** Lock fields differently.
- **Example:** `<input readonly value="A1"> <input disabled value="B1">`

### 77. `required`?
- **What:** Field must be filled before submit.
- **Why:** Basic built-in validation.
- **Example:** `<input required>`

### 78. `min`, `max`, `step`, `maxlength`, `minlength`, `pattern`?
- **What:** Validation rules: number range, step size, text length, regex match.
- **Why:** Enforce valid input without JS.
- **Example:** `<input type="number" min="1" max="10" step="1">` `<input pattern="[0-9]{10}" maxlength="10">`

### 79. HTML5 vs JS validation?
- **What:** HTML5 = built-in attribute rules. JS = custom code.
- **Why:** HTML5 is quick; JS handles complex rules. Always also validate on the server.
- **Example:** `<input type="email" required>` vs `if(!email.includes("@")){...}`

### 80. `autofocus`, `autocomplete`, `novalidate`?
- **What:** `autofocus` focuses on load. `autocomplete` toggles browser suggestions. `novalidate` skips validation.
- **Why:** UX control.
- **Example:** `<input autofocus autocomplete="off">` `<form novalidate>`

### 81. `<datalist>`?
- **What:** Suggestion list for an input, which still allows custom text.
- **Why:** Autocomplete-like hints.
- **Example:** `<input list="c"><datalist id="c"><option value="Pune"></datalist>`

### 82. `<fieldset>` and `<legend>`?
- **What:** Group related fields with a caption.
- **Why:** Organization and accessibility.
- **Example:** `<fieldset><legend>Gender</legend>...</fieldset>`

### 83. `<output>`?
- **What:** Displays a calculation result.
- **Why:** Semantic result display in forms.
- **Example:** `<output name="r">0</output>`

### 84. File upload?
- **What:** `<input type="file">`, add `multiple` for many files.
- **Why:** Let users upload files.
- **Example:** `<input type="file" multiple accept="image/*">`

### 85. Hidden input?
- **What:** An input not shown to the user.
- **Why:** Send extra data (IDs, tokens) with the form.
- **Example:** `<input type="hidden" name="userId" value="42">`

### 86. `submit` vs `reset`?
- **What:** `submit` sends the form; `reset` restores default values.
- **Why:** Finish vs clear.
- **Example:** `<input type="submit"> <input type="reset">`

### 87. Prevent form submission?
- **What:** Use JS `event.preventDefault()` on the submit event.
- **Why:** Validate or send via fetch/AJAX first.
- **Example:** `form.addEventListener("submit", e => e.preventDefault());`

### 88. `form` attribute on an input?
- **What:** Links an input to a form by id even if it's outside the form tag.
- **Why:** Flexible layouts.
- **Example:** `<form id="f1"></form><input form="f1" name="q">`

### 89. `<progress>` vs `<meter>`?
- **What:** `<progress>` = task completion. `<meter>` = a value within a known range.
- **Why:** Different meaning: upload progress vs disk usage.
- **Example:** `<progress value="40" max="100"></progress> <meter value="0.6"></meter>`

---

## 5. Semantic HTML

### 90. What is semantic HTML?
- **What:** Using tags that describe their meaning.
- **Why:** Better SEO, accessibility, readability.
- **Example:** `<nav>`, `<article>`, `<footer>` instead of many `<div>`s.

### 91. Semantic vs non-semantic elements?
- **What:** Semantic tags show meaning; non-semantic tags don't.
- **Why:** Clear structure for browsers and tools.
- **Example:** Semantic: `<header>`, `<form>`, `<table>`. Non-semantic: `<div>`, `<span>`.

### 92. Semantic elements in HTML5?
- **What:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<time>`.
- **Why:** Describe page regions.
- **Example:** `<header><nav>...</nav></header><main>...</main><footer></footer>`

### 93. `<header>` vs `<head>`?
- **What:** `<header>` = visible intro/top of a page or section. `<head>` = hidden metadata.
- **Why:** Different jobs.
- **Example:** `<header><h1>Site</h1></header>` vs `<head><title>..</title></head>`

### 94. `<section>` vs `<article>` vs `<aside>` vs `<div>`?
- **What:** `<section>` = themed group. `<article>` = standalone content (blog post). `<aside>` = side info. `<div>` = no meaning.
- **Why:** Meaningful structure.
- **Example:** `<article><h2>Post</h2></article> <aside>Ads</aside>`

### 95. `<nav>`, `<main>`, `<footer>`?
- **What:** Navigation links, main unique content, bottom info.
- **Why:** Screen readers can jump between them.
- **Example:** `<nav><a href="/">Home</a></nav>`

### 96. Multiple `<header>`, `<footer>`, `<main>`?
- **What:** Multiple header/footer are allowed (per section). Only one visible `<main>` per page.
- **Why:** `<main>` marks the page's core content.
- **Example:** `<article><header></header></article>` is valid.

### 97. `<address>`?
- **What:** Contact info for a page/author.
- **Why:** Semantic contact block.
- **Example:** `<address>Pune, India<br>a@b.com</address>`

### 98. `<details>` and `<summary>`?
- **What:** A toggle that shows/hides content.
- **Why:** Accordion/FAQ without JS.
- **Example:** `<details><summary>FAQ</summary>Answer here</details>`

### 99. `<dialog>`?
- **What:** A native popup/modal.
- **Why:** Modals without custom code.
- **Example:** `<dialog id="d">Hi</dialog>` then `d.showModal()` in JS.

### 100. How semantic HTML helps SEO and accessibility?
- **What:** Gives meaning to content.
- **Why:** Search engines rank structure better; screen readers navigate by landmarks.
- **Example:** `<nav>` is announced as "navigation"; a `<div>` is not.

---

## 6. HTML5 Features

### 101. New features of HTML5?
- **What:** Semantic tags, audio/video, canvas, SVG, new input types, form validation, storage, geolocation, drag & drop, web workers, web sockets.
- **Why:** Richer web apps without plugins.
- **Example:** `<video>`, `<canvas>`, `localStorage`.

### 102. New HTML5 APIs?
- **What:** Browser JavaScript APIs that come with HTML5.
- **Why:** Add native app-like features.
- **Example:** Geolocation, Web Storage, Drag & Drop, Web Workers, WebSocket, History, Canvas, Fetch.

### 103. `<canvas>`?
- **What:** A drawing area controlled by JavaScript.
- **Why:** Draw graphics, charts, games.
- **Example:** `<canvas id="c"></canvas>` then `c.getContext("2d").fillRect(10,10,50,50)`

### 104. `<canvas>` vs `<svg>`?
- **What:** Canvas = pixel-based, drawn via JS. SVG = vector-based, XML shapes.
- **Why:** Canvas for games/heavy drawing; SVG for scalable icons/logos.
- **Example:** `<svg><circle cx="50" cy="50" r="40"/></svg>`

### 105. Embed audio and video?
- **What:** `<audio>` and `<video>` with `<source>` and `<track>` (subtitles).
- **Why:** Native media without Flash.
- **Example:** `<video controls><source src="a.mp4" type="video/mp4"></video>`

### 106. `<video>` attributes?
- **What:** `controls`, `autoplay`, `loop`, `muted`, `poster`, `preload`.
- **Why:** Control playback behavior.
- **Example:** `<video src="a.mp4" controls muted loop poster="p.jpg"></video>`

### 107. `<iframe>` and security concerns?
- **What:** Embeds another web page inside yours.
- **Why:** Embed maps, YouTube. Risks: clickjacking, untrusted content.
- **Example:** `<iframe src="https://example.com" width="400" height="300"></iframe>`

### 108. `sandbox` on iframe?
- **What:** Restricts what the embedded page can do.
- **Why:** Security for untrusted content.
- **Example:** `<iframe src="x.html" sandbox="allow-scripts"></iframe>`

### 109. `<embed>` vs `<object>` vs `<iframe>`?
- **What:** All embed external content. `<iframe>` = web pages, `<object>` = flexible with fallback, `<embed>` = simple plugin/media.
- **Why:** `<iframe>` is most common today.
- **Example:** `<object data="a.pdf" type="application/pdf"></object>`

### 110. Geolocation API?
- **What:** Gets the user's location (with permission).
- **Why:** Maps, nearby search.
- **Example:** `navigator.geolocation.getCurrentPosition(p => console.log(p.coords))`

### 111. Drag and Drop API?
- **What:** Lets users drag elements and drop them elsewhere.
- **Why:** File uploads, kanban boards.
- **Example:** `<div draggable="true" ondragstart="drag(event)"></div>`

### 112. Web Workers?
- **What:** JS running in a background thread.
- **Why:** Heavy tasks without freezing the UI.
- **Example:** `const w = new Worker("worker.js"); w.postMessage(10);`

### 113. WebSockets?
- **What:** Two-way, real-time connection between browser and server.
- **Why:** Chat, live updates.
- **Example:** `const ws = new WebSocket("wss://site.com"); ws.onmessage = e => console.log(e.data);`

### 114. Server-Sent Events?
- **What:** Server pushes updates to the browser over one-way HTTP.
- **Why:** Live feeds, notifications.
- **Example:** `const es = new EventSource("/stream"); es.onmessage = e => console.log(e.data);`

### 115. Web Storage API?
- **What:** Store key-value data in the browser (`localStorage`, `sessionStorage`).
- **Why:** Save settings/data without server or cookies.
- **Example:** `localStorage.setItem("theme","dark")`

### 116. localStorage vs sessionStorage vs cookies?
- **What:** localStorage = stays until cleared. sessionStorage = cleared when tab closes. Cookies = small, sent to server with each request, can expire.
- **Why:** Choose by lifetime and need to send to the server.
- **Example:** Cookies for login tokens; localStorage for theme.

### 117. IndexedDB?
- **What:** A browser database for large structured data.
- **Why:** Offline apps, big data storage.
- **Example:** `indexedDB.open("myDB", 1)`

### 118. History API?
- **What:** Lets JS change the URL and manage navigation without reload.
- **Why:** Single Page Apps (React Router uses it).
- **Example:** `history.pushState({}, "", "/about")`

### 119. Fetch API?
- **What:** Modern way to make HTTP requests.
- **Why:** Get/send data to servers (replaces XMLHttpRequest).
- **Example:** `fetch("/api/users").then(r => r.json()).then(console.log)`

### 120. Service Workers and PWA?
- **What:** Service worker = background script that caches and intercepts requests. PWA = web app that works offline and is installable.
- **Why:** Offline use, push notifications, app-like experience.
- **Example:** `navigator.serviceWorker.register("/sw.js")`

### 121. Web Components, Custom Elements, Shadow DOM, `<template>`?
- **What:** Build reusable custom tags. Shadow DOM isolates styles. `<template>` holds unrendered markup.
- **Why:** Reusable, encapsulated UI parts.
- **Example:** `class MyBtn extends HTMLElement{}; customElements.define("my-btn", MyBtn);`

### 122. `<slot>`?
- **What:** A placeholder inside a web component for outside content.
- **Why:** Customize component content.
- **Example:** `<slot name="title"></slot>`

### 123. `data-*` attributes?
- **What:** Custom attributes to store extra data on elements.
- **Why:** Pass info to JS/CSS without extra variables.
- **Example:** `<div data-id="5"></div>` → `el.dataset.id`

### 124. `contenteditable`?
- **What:** Makes an element's text editable by the user.
- **Why:** Simple inline editors.
- **Example:** `<p contenteditable="true">Edit me</p>`

### 125. `draggable`?
- **What:** Makes an element draggable.
- **Why:** Needed for drag & drop.
- **Example:** `<div draggable="true">Drag</div>`

### 126. `hidden` attribute vs `display: none`?
- **What:** `hidden` hides the element via browser default styles. `display:none` is a CSS rule.
- **Why:** Both remove it from view/layout; CSS can override `hidden`.
- **Example:** `<p hidden>Secret</p>`

### 127. `spellcheck`?
- **What:** Turns spell-checking on/off for editable text.
- **Why:** Better writing or disable for code/IDs.
- **Example:** `<textarea spellcheck="false"></textarea>`

### 128. `<noscript>`?
- **What:** Content shown when JavaScript is disabled.
- **Why:** Fallback message.
- **Example:** `<noscript>Please enable JavaScript</noscript>`

### 129. `async` vs `defer`?
- **What:** Both load scripts without blocking HTML. `async` runs as soon as it's loaded (any order). `defer` runs after HTML parsing, in order.
- **Why:** Faster page load.
- **Example:** `<script src="a.js" async></script> <script src="b.js" defer></script>`

### 130. Where to place `<script>`?
- **What:** End of `<body>`, or in `<head>` with `defer`.
- **Why:** Scripts block rendering if placed early without defer.
- **Example:** `<script src="app.js" defer></script>` in head.

### 131. `preload`, `prefetch`, `preconnect`, `dns-prefetch`?
- **What:** Resource hints. preload = need now. prefetch = may need later. preconnect = open connection early. dns-prefetch = resolve domain early.
- **Why:** Improve performance.
- **Example:** `<link rel="preload" href="font.woff2" as="font" crossorigin>`

### 132. Intersection Observer API?
- **What:** Detects when an element enters/leaves the viewport.
- **Why:** Lazy loading, infinite scroll, scroll animations.
- **Example:** `new IntersectionObserver(e => console.log(e)).observe(el)`

---

## 7. Meta Tags, SEO, and Performance

### 133. Meta tags?
- **What:** Tags in `<head>` giving info about the page.
- **Why:** Control encoding, responsiveness, SEO, social previews.
- **Example:** `<meta charset="UTF-8">`, `<meta name="viewport" ...>`, `<meta name="description" ...>`

### 134. Viewport meta tag?
- **What:** Tells mobile browsers how to scale the page.
- **Why:** Needed for responsive design.
- **Example:** `<meta name="viewport" content="width=device-width, initial-scale=1.0">`

### 135. `description`, `keywords`, `author`, `robots`?
- **What:** `description` = search result summary. `keywords` = mostly ignored now. `author` = page author. `robots` = crawler instructions.
- **Why:** SEO and crawling control.
- **Example:** `<meta name="robots" content="noindex, nofollow">`

### 136. Open Graph and Twitter Cards?
- **What:** Meta tags controlling how links look when shared.
- **Why:** Nice previews on social media.
- **Example:** `<meta property="og:title" content="My Page"><meta property="og:image" content="img.jpg">`

### 137. `<link>` tag?
- **What:** Links external resources to the page.
- **Why:** Load CSS, icons, canonical, preload.
- **Example:** `<link rel="stylesheet" href="style.css">`

### 138. Canonical URL?
- **What:** The preferred URL for a page with duplicates.
- **Why:** Avoids duplicate-content SEO issues.
- **Example:** `<link rel="canonical" href="https://site.com/page">`

### 139. SEO-friendly HTML?
- **What:** Clean, semantic structure with proper tags.
- **Why:** Search engines understand and rank it better.
- **Example:** One `<h1>`, descriptive `<title>`, meta description, `alt` on images, semantic tags, fast loading.

### 140. Structured data (Schema.org / JSON-LD)?
- **What:** Extra machine-readable data about content.
- **Why:** Rich results in Google (ratings, FAQs).
- **Example:** `<script type="application/ld+json">{"@type":"Person","name":"Mahesh"}</script>`

### 141. Improve HTML page performance?
- **What:** Reduce size and blocking resources.
- **Why:** Faster load, better UX and SEO.
- **Example:** Lazy-load images, `defer` scripts, minify files, use WebP, add `width/height`, preload key assets.

### 142. Critical rendering path?
- **What:** Steps browser follows: parse HTML → build DOM → build CSSOM → render tree → layout → paint.
- **Why:** Understanding it helps remove render-blocking resources.
- **Example:** Big CSS/JS in `<head>` delays first paint.

### 143. `<link>` vs `@import`?
- **What:** Both load CSS. `<link>` loads in parallel; `@import` loads after the parent CSS is read.
- **Why:** `<link>` is faster.
- **Example:** `<link rel="stylesheet" href="a.css">` vs `@import url("a.css");`

### 144. `integrity` (SRI)?
- **What:** A hash to verify a CDN file hasn't been altered.
- **Why:** Security.
- **Example:** `<script src="cdn.js" integrity="sha384-abc..." crossorigin="anonymous"></script>`

### 145. `crossorigin`?
- **What:** Controls how cross-domain requests send credentials/CORS.
- **Why:** Needed for fonts, SRI, and CORS resources.
- **Example:** `<img src="https://cdn.com/a.png" crossorigin="anonymous">`

### 146. `rel="nofollow"`?
- **What:** Tells search engines not to follow/endorse the link.
- **Why:** User-generated links, ads.
- **Example:** `<a href="https://x.com" rel="nofollow">Link</a>`

### 147. `http-equiv` meta tag?
- **What:** Simulates an HTTP header from HTML.
- **Why:** Refresh, content-type, CSP.
- **Example:** `<meta http-equiv="refresh" content="5;url=home.html">`

---

## 8. Accessibility

### 148. Web accessibility (a11y)?
- **What:** Making sites usable by everyone, including people with disabilities.
- **Why:** Inclusion, legal compliance, better SEO.
- **Example:** `alt` text, keyboard navigation, good contrast, labels.

### 149. ARIA?
- **What:** Accessible Rich Internet Applications, attributes that add accessibility info.
- **Why:** Helps screen readers understand custom widgets.
- **Example:** `role="button"`, `aria-expanded="true"`, `aria-label="Close"`

### 150. First rule of ARIA?
- **What:** Use native HTML elements if possible instead of ARIA.
- **Why:** Native elements already have built-in accessibility.
- **Example:** Use `<button>` instead of `<div role="button">`.

### 151. `aria-label` vs `aria-labelledby` vs `aria-describedby`?
- **What:** `aria-label` = text label directly. `aria-labelledby` = points to another element as label. `aria-describedby` = points to extra description.
- **Why:** Name and describe elements for screen readers.
- **Example:** `<button aria-label="Close">X</button>`

### 152. `aria-hidden`?
- **What:** Hides an element from screen readers only.
- **Why:** Hide decorative content.
- **Example:** `<span aria-hidden="true">★</span>`

### 153. `role` attribute?
- **What:** Defines an element's purpose for assistive tech.
- **Why:** Give meaning to generic elements.
- **Example:** `<div role="navigation">`

### 154. `tabindex`?
- **What:** Controls keyboard focus order. `0` = natural order, `-1` = focusable by JS only, positive = forced order (avoid).
- **Why:** Keyboard accessibility.
- **Example:** `<div tabindex="0">Focusable</div>`

### 155. Make forms, images, tables accessible?
- **What:** Use labels, alt text, and proper table headers.
- **Why:** Screen reader users understand the content.
- **Example:** `<label for="e">Email</label><input id="e">`, `<img alt="...">`, `<th scope="col">`

### 156. Skip link?
- **What:** A hidden-until-focused link to jump to main content.
- **Why:** Keyboard users skip repeating menus.
- **Example:** `<a href="#main" class="skip">Skip to content</a>`

### 157. How screen readers use semantic HTML?
- **What:** They read landmarks, headings, lists, and form labels.
- **Why:** Users jump through sections quickly.
- **Example:** Screen reader lists all `<h2>` headings to navigate.

### 158. WCAG?
- **What:** Web Content Accessibility Guidelines, the accessibility standard.
- **Why:** Defines levels A, AA, AAA for compliance.
- **Example:** Contrast ratio at least 4.5:1 for normal text (AA).

### 159. Ensure keyboard navigation?
- **What:** All interactive items reachable and usable with Tab/Enter/Space.
- **Why:** Needed for users without a mouse.
- **Example:** Use `<button>`/`<a>`, keep visible `:focus` styles, logical tab order.

---

## 9. Browser, DOM, and Rendering

### 160. DOM?
- **What:** Document Object Model, a tree representation of the HTML page.
- **Why:** JS uses it to read/change the page.
- **Example:** `document.getElementById("a").textContent = "Hi"`

### 161. HTML vs DOM?
- **What:** HTML is the source text; DOM is the live object tree the browser builds from it.
- **Why:** DOM can change via JS while the HTML file stays the same.
- **Example:** JS adds a `<li>` → DOM changes, HTML file doesn't.

### 162. How does a browser render HTML?
- **What:** Parse HTML → DOM, parse CSS → CSSOM, combine → render tree, layout, paint.
- **Why:** Explains performance and blocking.
- **Example:** CSS blocks render; sync JS blocks parsing.

### 163. Reflow vs repaint?
- **What:** Reflow = recalculating layout (size/position). Repaint = redrawing appearance (color).
- **Why:** Reflow is costlier; avoid unnecessary layout changes.
- **Example:** Changing `width` → reflow; changing `color` → repaint.

### 164. Quirks mode vs standards mode?
- **What:** Quirks = old browser behavior when doctype is missing. Standards = modern behavior.
- **Why:** Always use the doctype to get consistent rendering.
- **Example:** `<!DOCTYPE html>` triggers standards mode.

### 165. HTML vs XHTML?
- **What:** XHTML is stricter XML-style HTML (closed tags, lowercase).
- **Why:** HTML5 is more forgiving and is the modern standard.
- **Example:** XHTML `<br />` must be closed; HTML `<br>` is fine.

### 166. HTML vs XML?
- **What:** HTML displays data with fixed tags. XML stores/transports data with custom tags.
- **Why:** Different purposes: presentation vs data.
- **Example:** `<p>Hi</p>` (HTML) vs `<user><name>Ravi</name></user>` (XML)

### 167. Cross-browser compatibility?
- **What:** Making sites work the same in all browsers.
- **Why:** Users use Chrome, Firefox, Safari, etc.
- **Example:** Test in browsers, use standard code, prefixes, caniuse.com, polyfills.

### 168. Polyfills and fallbacks?
- **What:** Polyfill = code adding a missing feature to old browsers. Fallback = backup content.
- **Why:** Support older browsers.
- **Example:** `<video>Your browser doesn't support video</video>`

### 169. `window` vs `document` vs `navigator`?
- **What:** `window` = browser window (global). `document` = the page. `navigator` = browser/device info.
- **Why:** Different scopes of the browser API.
- **Example:** `window.innerWidth`, `document.title`, `navigator.userAgent`

### 170. `innerHTML` vs `innerText` vs `textContent`?
- **What:** `innerHTML` = HTML inside. `innerText` = visible text only. `textContent` = all raw text.
- **Why:** Pick based on need; avoid `innerHTML` with user input (XSS).
- **Example:** `el.innerHTML = "<b>Hi</b>"` vs `el.textContent = "<b>Hi</b>"` (shown as plain text)

### 171. Event bubbling and capturing?
- **What:** Bubbling = event goes from child up to parents. Capturing = from top down to child.
- **Why:** Understand event handling and delegation.
- **Example:** Click button inside div → div's handler also fires. `e.stopPropagation()` stops it.

### 172. `<script>` vs `defer` vs `async` vs `type="module"`?
- **What:** Normal blocks parsing. `defer` waits until parsed. `async` runs when ready. `module` is deferred by default and supports `import`.
- **Why:** Control load order and speed.
- **Example:** `<script type="module" src="main.js"></script>`

### 173. Content Security Policy (CSP)?
- **What:** A security rule defining which sources can load scripts/styles/images.
- **Why:** Prevents XSS and injection.
- **Example:** `<meta http-equiv="Content-Security-Policy" content="script-src 'self'">`

### 174. XSS and HTML escaping?
- **What:** XSS = attacker injects malicious script into your page. Escaping converts `<` to `&lt;`.
- **Why:** Prevents injected code from running.
- **Example:** Use `textContent` instead of `innerHTML` for user input.

### 175. CSRF and forms?
- **What:** Cross-Site Request Forgery tricks a logged-in user into submitting a request.
- **Why:** Protect with CSRF tokens in forms.
- **Example:** `<input type="hidden" name="csrf_token" value="abc123">`

---

## 10. HTML with CSS and Responsive Design

### 176. CSS box model?
- **What:** Every element is a box: content + padding + border + margin.
- **Why:** Controls size and spacing.
- **Example:** `div{width:200px; padding:10px; border:1px solid; margin:20px;}`

### 177. `display: none` vs `visibility: hidden`?
- **What:** `none` removes the element and its space. `hidden` hides it but keeps the space.
- **Why:** Choose whether layout should shift.
- **Example:** `.a{display:none} .b{visibility:hidden}`

### 178. `inline` vs `block` vs `inline-block`?
- **What:** Block = full width, new line. Inline = flows in text, no width/height. Inline-block = flows inline but accepts width/height.
- **Why:** Control layout behavior.
- **Example:** `span{display:inline-block; width:100px;}`

### 179. `position` values?
- **What:** `static` (default), `relative` (offset from itself), `absolute` (relative to nearest positioned parent), `fixed` (relative to viewport), `sticky` (sticks on scroll).
- **Why:** Precise placement.
- **Example:** `header{position:sticky; top:0;}`

### 180. Flexbox vs Grid?
- **What:** Flexbox = one-dimensional layout (row or column). Grid = two-dimensional (rows and columns).
- **Why:** Flexbox for navbars/alignment; Grid for full page layouts.
- **Example:** `.box{display:flex; gap:10px}` / `.grid{display:grid; grid-template-columns:1fr 1fr}`

### 181. Media queries?
- **What:** CSS rules applied based on screen size/conditions.
- **Why:** Responsive design.
- **Example:** `@media (max-width:600px){ .menu{display:none} }`

### 182. Make a website responsive?
- **What:** Use the viewport meta tag, flexible units, Flexbox/Grid, media queries, responsive images.
- **Why:** Works on all screen sizes.
- **Example:** `<meta name="viewport" content="width=device-width, initial-scale=1">` + `img{max-width:100%}`

### 183. Mobile-first design?
- **What:** Design for small screens first, then add styles for bigger screens.
- **Why:** Better performance and simpler CSS.
- **Example:** Base CSS for mobile, then `@media (min-width:768px){...}`

### 184. `em`, `rem`, `px`, `%`, `vh`, `vw`?
- **What:** `px` = fixed. `em` = relative to parent font. `rem` = relative to root font. `%` = relative to parent. `vh/vw` = 1% of viewport height/width.
- **Why:** Flexible, scalable sizing.
- **Example:** `h1{font-size:2rem} .hero{height:100vh}`

### 185. Pseudo-classes and pseudo-elements?
- **What:** Pseudo-class = special state (`:hover`). Pseudo-element = part of an element (`::before`).
- **Why:** Style states/parts without extra HTML.
- **Example:** `a:hover{color:red} p::first-line{font-weight:bold}`

### 186. CSS specificity?
- **What:** Rules deciding which style wins: inline > id > class > tag.
- **Why:** Resolve style conflicts.
- **Example:** `#a{color:red}` beats `.b{color:blue}` beats `p{color:green}`.

### 187. `z-index`?
- **What:** Controls stacking order of positioned elements.
- **Why:** Put elements on top of others (modals, dropdowns).
- **Example:** `.modal{position:fixed; z-index:999}`

### 188. Center a div horizontally and vertically?
- **What:** Use Flexbox (or Grid).
- **Why:** Simplest modern way.
- **Example:** `.parent{display:flex; justify-content:center; align-items:center; height:100vh}`

### 189. Priority of `<link>` styles vs inline styles?
- **What:** Inline styles beat external/internal styles (unless `!important`).
- **Why:** Inline has the highest specificity.
- **Example:** `<p style="color:red">` overrides `p{color:blue}` in the CSS file.

---

## 11. Practical / Scenario-Based

### 190. Responsive navigation bar?
- **What:** `<nav>` with a list of links styled with Flexbox and a media query.
- **Why:** Works on desktop and mobile.
- **Example:**
```html
<nav><ul><li><a href="#">Home</a></li><li><a href="#">About</a></li></ul></nav>
<style>
nav ul{display:flex; gap:20px; list-style:none}
@media(max-width:600px){nav ul{flex-direction:column}}
</style>
```

### 191. Login/registration form with validation?
- **What:** A form with labeled inputs using HTML5 validation attributes.
- **Why:** Collect valid data.
- **Example:**
```html
<form>
  <label for="e">Email</label><input id="e" type="email" required>
  <label for="p">Password</label><input id="p" type="password" minlength="8" required>
  <button type="submit">Login</button>
</form>
```

### 192. Embed YouTube or Google Map?
- **What:** Use an `<iframe>` with the embed URL.
- **Why:** Show external content.
- **Example:** `<iframe src="https://www.youtube.com/embed/VIDEO_ID" width="560" height="315" allowfullscreen></iframe>`

### 193. Dropdown menu with HTML and CSS only?
- **What:** Nested list shown on `:hover`.
- **Why:** No JS needed.
- **Example:** `<li>Menu<ul class="sub">...</ul></li>` with `.sub{display:none} li:hover .sub{display:block}`

### 194. Tabs or accordion without JS?
- **What:** Use `<details>` / `<summary>` for an accordion.
- **Why:** Native, accessible toggle.
- **Example:** `<details><summary>Question</summary>Answer</details>`

### 195. Sticky header or footer?
- **What:** CSS `position: sticky` or `fixed`.
- **Why:** Keep navigation visible.
- **Example:** `header{position:sticky; top:0}` `footer{position:fixed; bottom:0}`

### 196. Open a link in a new tab safely?
- **What:** `target="_blank"` with `rel="noopener noreferrer"`.
- **Why:** Prevents security/privacy issues.
- **Example:** `<a href="https://x.com" target="_blank" rel="noopener noreferrer">Open</a>`

### 197. Responsive table on small screens?
- **What:** Wrap in a scroll container or restyle with CSS.
- **Why:** Prevent horizontal page overflow.
- **Example:** `<div style="overflow-x:auto"><table>...</table></div>`

### 198. Add a tooltip?
- **What:** The `title` attribute (or custom CSS tooltip).
- **Why:** Show extra info on hover.
- **Example:** `<button title="Save file">Save</button>`

### 199. Print-friendly page?
- **What:** Use a print stylesheet or `@media print`.
- **Why:** Hide menus/ads when printing.
- **Example:** `@media print{nav, footer{display:none}}`

### 200. Structure a blog/landing page semantically?
- **What:** Use semantic tags for each region.
- **Why:** SEO and accessibility.
- **Example:**
```html
<header><nav></nav></header>
<main><article><h1>Title</h1><section></section></article><aside></aside></main>
<footer></footer>
```

### 201. Embed SVG?
- **What:** Inline `<svg>`, via `<img src="a.svg">`, or via `<object>`.
- **Why:** Inline lets you style/animate with CSS/JS; `<img>` is simplest.
- **Example:** `<svg width="50" height="50"><circle cx="25" cy="25" r="20" fill="red"/></svg>`

### 202. Avoid layout shift when images load?
- **What:** Set `width` and `height` (or CSS `aspect-ratio`).
- **Why:** Browser reserves space; better Core Web Vitals (CLS).
- **Example:** `<img src="a.jpg" width="600" height="400" alt="">`

### 203. Debug and validate HTML?
- **What:** Use browser DevTools and the W3C Validator.
- **Why:** Find unclosed tags, wrong nesting, missing attributes.
- **Example:** Right-click → Inspect, or validator.w3.org.

### 204. Best practices for clean HTML?
- **What:** Follow standards and keep code tidy.
- **Why:** Maintainable, accessible, fast.
- **Example:** Use doctype, semantic tags, lowercase tags, proper indentation, `alt` text, close tags, avoid inline styles, one `<h1>`.

---

## 12. Frequently Asked "Difference Between" Questions

### 205. `<div>` vs `<span>`
- **Difference:** `div` = block container; `span` = inline container.
- **Example:** `<div>Box</div> <span>text</span>`

### 206. `<section>` vs `<article>` vs `<div>`
- **Difference:** `section` = themed group; `article` = standalone content; `div` = no meaning.
- **Example:** `<article>Blog post</article>`

### 207. `id` vs `class`
- **Difference:** `id` unique, one element; `class` reusable on many.
- **Example:** `<p id="intro" class="text">`

### 208. `<b>` vs `<strong>`
- **Difference:** `b` = visual bold; `strong` = important meaning.
- **Example:** `<strong>Important</strong>`

### 209. `<i>` vs `<em>`
- **Difference:** `i` = visual italic; `em` = emphasis.
- **Example:** `<em>Really</em>`

### 210. `<ul>` vs `<ol>`
- **Difference:** `ul` = bullets (no order); `ol` = numbered (order matters).
- **Example:** `<ol><li>Step 1</li></ol>`

### 211. `<th>` vs `<td>`
- **Difference:** `th` = header cell; `td` = data cell.
- **Example:** `<tr><th>Name</th><td>Ravi</td></tr>`

### 212. GET vs POST
- **Difference:** GET = data in URL, visible, bookmarkable; POST = data in body, safer for sensitive data.
- **Example:** `<form method="post">`

### 213. `<button>` vs `<input type="button">`
- **Difference:** `button` can contain HTML; `input` only text via `value`.
- **Example:** `<button><b>Go</b></button>`

### 214. `readonly` vs `disabled`
- **Difference:** `readonly` is submitted and focusable; `disabled` is neither.
- **Example:** `<input readonly>` `<input disabled>`

### 215. localStorage vs sessionStorage vs cookies
- **Difference:** localStorage = permanent; sessionStorage = until tab closes; cookies = small, sent to server, can expire.
- **Example:** `localStorage.setItem("a","1")`

### 216. `<canvas>` vs `<svg>`
- **Difference:** canvas = pixels via JS; svg = scalable vector shapes in the DOM.
- **Example:** SVG logo, canvas game.

### 217. `async` vs `defer`
- **Difference:** `async` runs ASAP, unordered; `defer` runs after parsing, in order.
- **Example:** `<script src="a.js" defer></script>`

### 218. `<link>` vs `@import`
- **Difference:** `<link>` loads CSS in parallel (faster); `@import` loads later.
- **Example:** `<link rel="stylesheet" href="a.css">`

### 219. `<embed>` vs `<object>` vs `<iframe>`
- **Difference:** `iframe` = embed web pages; `object` = flexible with fallback content; `embed` = simple plugin content.
- **Example:** `<iframe src="page.html"></iframe>`

### 220. HTML vs XHTML vs XML
- **Difference:** HTML = lenient, for display; XHTML = strict XML-style HTML; XML = custom tags for data.
- **Example:** `<br>` (HTML) vs `<br />` (XHTML)

### 221. HTML4 vs HTML5
- **Difference:** HTML5 adds semantic tags, media, canvas, new inputs, APIs; simpler doctype.
- **Example:** `<!DOCTYPE html>` and `<video>` are HTML5.

### 222. `innerHTML` vs `innerText` vs `textContent`
- **Difference:** `innerHTML` parses HTML; `innerText` = visible text; `textContent` = all text, faster and safer.
- **Example:** `el.textContent = "Hi"`

### 223. `display:none` vs `visibility:hidden` vs `hidden` attribute
- **Difference:** `display:none` removes space; `visibility:hidden` keeps space; `hidden` attribute is the HTML way (same effect as display:none by default).
- **Example:** `<p hidden>Hidden</p>`

### 224. `absolute` vs `relative` vs `fixed` vs `sticky`
- **Difference:** relative = shifts from its own spot; absolute = relative to positioned parent; fixed = stays on screen; sticky = sticks after scrolling to a point.
- **Example:** `nav{position:fixed; top:0}`

### 225. `<header>` vs `<head>`
- **Difference:** `header` = visible top section; `head` = hidden metadata.
- **Example:** `<header><h1>Logo</h1></header>`

### 226. `<br>` vs `<p>`
- **Difference:** `br` = line break; `p` = paragraph block with spacing.
- **Example:** `<p>One</p><p>Two</p>`

### 227. `<audio>` vs `<video>`
- **Difference:** `audio` = sound only; `video` = video (with sound).
- **Example:** `<audio controls src="a.mp3"></audio>`

### 228. `<progress>` vs `<meter>`
- **Difference:** `progress` = task progress; `meter` = measurement within a range.
- **Example:** `<progress value="30" max="100"></progress>`

### 229. Block vs inline vs inline-block
- **Difference:** block = new line, full width; inline = flows in text; inline-block = inline with width/height support.
- **Example:** `div` (block), `span` (inline), `img` (inline-block-like).

### 230. Cookies vs Web Storage vs IndexedDB
- **Difference:** Cookies = tiny, sent to server; Web Storage = ~5MB key-value; IndexedDB = large structured database.
- **Example:** Login token → cookie; theme → localStorage; offline data → IndexedDB.
