# Flags

Every European country, the EU and the transcontinental neighbours (51 files), by ISO 3166-1
alpha-2 code (`xk` is Kosovo), drawn beside a country's name in a 4:3 box. The whole set is here so that a
new country, or another project, only has to copy a file.

They are files rather than emoji because a flag emoji is a pair of regional indicator letters and Windows
ships no glyph for the pair: every Windows reader saw `ES` where the page meant Spain.

## Showing one

The files are square-cornered; the rounding and the hairline border belong to the page, so that a flag
looks the same everywhere and a border never cuts into the drawing:

```html
<img src="/img/flags/se.svg" alt="" width="24" height="18" class="h-4.5 w-6 shrink-0 rounded-sm border border-line object-cover" />
```

`rounded-sm` at 24×18, `rounded-md` at 36×27. Outside Tailwind: `border-radius: 4px` or `6px`, with a 1 px
border.

## Source

[flag-icons](https://github.com/lipis/flag-icons) 7.2.3, `flags/4x3`, copied here so the site fetches
nothing from anywhere else. The one exception is `es.svg`: that file's three stripes without the coat of
arms, which at this size is a smudge of ten colours.

```text
The MIT License (MIT)

Copyright (c) 2013 Panayiotis Lipiridis

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, and to permit persons to whom the Software is furnished to do
so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
