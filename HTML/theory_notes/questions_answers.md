### Yes. Both `<video>` and `<audio>` are **paired (container) elements**, not self-closing elements.

**Syntax:**

```
<!-- Video -->
<video controls>
  <source src="video.mp4" type="video/mp4">
</video>

<!-- Audio -->
<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
</audio>
```

- `<video>` displays video content.
- `<audio>` plays audio content.
- Both can contain `<source>` elements to specify media files.

**Interview point:** Both require opening and closing tags.



### <br> Element

- `<br>` inserts a line break.
- It is a void element (no closing tag).
- It should be used when a line break is meaningful, such as in addresses or poems.
- Avoid using multiple `<br>` tags for spacing or page layout.
- Use CSS margin, padding, Flexbox, or Grid for layout instead.

Example:
<p>
  First line<br>
  Second line
</p>



### Global Attributes in HTML

Global attributes can be applied to almost all HTML elements.

Common global attributes:

- `id` – Gives an element a unique identifier.
- `class` – Assigns one or more CSS classes.
- `style` – Applies inline CSS.
- `title` – Provides additional information (tooltip).
- `hidden` – Hides an element.
- `lang` – Specifies the element's language.
- `data-*` – Stores custom data on an element.
- `tabindex` – Controls keyboard focus order.
- `contenteditable` – Makes element content editable.

Example:

<div id="user" class="container" title="User information">
  Hello!
</div>



### Ways to Add JavaScript in HTML

**1. Inline JavaScript**
- Write JS directly inside an HTML element using event attributes.

<button onclick="alert('Hello!')">Click Me</button>

**2. Internal JavaScript**
- Write JS inside the `<script>` tag in the HTML file.

<script>
  alert("Hello World!");
</script>

**3. External JavaScript**
- Write JS in a separate `.js` file and link it using `src`.

HTML:
<script src="script.js"></script>

script.js:
alert("Hello from external JS!");

### Script Loading Attributes

- `defer`: Downloads JS while HTML is parsing but executes it after HTML parsing is complete.
- `async`: Downloads JS while HTML is parsing and executes it as soon as downloading finishes. Execution order is not guaranteed.





### Lazy Loading

- Lazy loading means loading resources only when they are needed.
- It improves initial page loading performance.
- It reduces unnecessary resource loading.

### Lazy Loading Images

- Images are loaded when they are about to enter the user's viewport.
- HTML supports this using `loading="lazy"`.

Example:
<img src="image.jpg" alt="Sample" loading="lazy">

### Other Applications
- Images
- Videos
- Iframes
- JavaScript modules (dynamic imports)





### HTML Input Types

1. text       - Single-line text input.
2. password   - Hides entered characters.
3. email      - Accepts email addresses.
4. number     - Accepts numeric values.
5. tel        - Accepts telephone numbers.
6. url        - Accepts URLs.
7. search     - Search input field.
8. date       - Date picker.
9. time       - Time picker.
10. datetime-local - Date and time picker.
11. checkbox  - Allows multiple selections.
12. radio     - Allows one selection from a group.
13. file      - Allows file uploads.
14. color     - Color picker.
15. range     - Slider input.
16. submit    - Submit button.
17. reset     - Resets form fields.
18. button    - Clickable button.
19. hidden    - Stores data not displayed to users.
20. month     - Month and year picker.
21. week      - Week and year picker.
22. image     - Image-based submit button.





They are **table section elements**, not individual cells or rows. They group rows (`<tr>`) into different sections.

- `<thead>` – Groups the header rows.
- `<tbody>` – Groups the main data rows.
- `<tfoot>` – Groups footer rows, usually containing totals or summaries.

### **Notes (Markdown)**

```
### HTML Table Structure

- `<table>` – Defines the table.
- `<thead>` – Groups header rows.
- `<tbody>` – Groups body/data rows.
- `<tfoot>` – Groups footer rows.
- `<tr>` – Defines a table row.
- `<th>` – Defines a header cell.
- `<td>` – Defines a data cell.

Example:

<table border="1">
  <thead>
    <tr>
      <th>Name</th>
      <th>Marks</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>Mahesh</td>
      <td>85</td>
    </tr>
    <tr>
      <td>Rahul</td>
      <td>90</td>
    </tr>
  </tbody>

  <tfoot>
    <tr>
      <td>Total</td>
      <td>175</td>
    </tr>
  </tfoot>
</table>
```

**Remember the hierarchy:**

```
<table>
  <thead> → <tr> → <th>
  <tbody> → <tr> → <td>
  <tfoot> → <tr> → <td>
</table>
```

**Interview point:** `<thead>`, `<tbody>`, and `<tfoot>` group table rows; `<tr>` represents a row, while `<th>` and `<td>` represent cells.