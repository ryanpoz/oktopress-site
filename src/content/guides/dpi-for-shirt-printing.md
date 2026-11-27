---
type: guide
tag: art-and-dpi
title: "What DPI Do You Need for a Shirt Print? (Pixel Chart)"
summary: "Use 300 DPI at the printed size. A 12 in full-front print needs 3,600 px across; a 4 in chest logo needs 1,200 px. Pixel chart and free checker."
pubDate: 2026-11-27
draft: false
pillar: true
startHereOrder: 1
relatedTools: [dpi-checker, pixels-to-inches, t-shirt-print-size-guide]
cover:
  src: /images/guides/covers/dpi-for-shirt-printing.webp
  alt: "Three T-shirts showing typical print widths at 300 DPI: left chest about 3.5 inches (1,050 px), adult full front 11 to 12 inches (up to 3,600 px) and full back 10 to 14 inches (up to 4,200 px)."
directAnswer: "<strong>Use 300 DPI at the size the design will actually print on the shirt.</strong> In pixels, that's the print width in inches times 300. A 12 inch full-front print needs 3,600 px across, and a 4 inch chest logo needs 1,200 px. Vector files skip the question, because they scale to any size.<sup class=\"cite\"><a href=\"#source-1\" aria-label=\"Source 1\">1</a>, <a href=\"#source-2\" aria-label=\"Source 2\">2</a></sup>"
faqs:
  - q: "What DPI do I need for a shirt print?"
    a: "300 DPI at the size it will print. Between 150 and 299 DPI it may look soft, and the OKtoPress checker shows that as amber."
  - q: "How many pixels do I need for a 12-inch print?"
    a: "3,600 pixels across (12 × 300). At 150 DPI it's 1,800 pixels, and the print will look softer up close."
  - q: "Can I change a 72 DPI image to 300 DPI?"
    a: "You can change the setting, but it won't add detail. What matters is how many pixels you have across the print width. If the file is too small, find a bigger original or a vector file."
  - q: "Will a phone photo work on a full-front print?"
    a: "Often, yes, if it's the original full-size photo. Divide its pixel width by 12: if you get 300 or more, it's enough for a 12 inch print. If the photo was copied, sent or downloaded from somewhere, check the file you actually have, since a copy can be smaller than the original."
  - q: "How big can I print my image at 300 DPI?"
    a: "Divide the pixel width by 300. A 1,500 px wide image prints sharp up to 5 inches wide."
  - q: "Does a vector file need a set DPI or colour mode for a shirt?"
    a: "It doesn't need a DPI, because vector art scales to any size. Your shop will still check its colors and may ask for brand color numbers."
sources:
  - text: "Wikipedia, \"Pixel density\" (pixels = inches × PPI; 300 ppi for print; a 1,920 px image at 48 in is only 40 ppi). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Pixels_per_inch"
  - text: "Wikipedia, \"Vector graphics\" (images made of geometric shapes, not pixels). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Vector_graphics"
  - text: "OKtoPress live checker page and app (green/amber/red, largest size at 300 DPI, vector message, PDF embedded-image DPI, DTF checks) and the checker app. Read 2026-11-27."
    url: "https://www.oktopress.com/dpi-checker"
  - text: "W3C, \"PNG Specification (Third Edition)\" (optional pHYs pixel size; alpha channel for transparency). Read 2026-11-27."
    url: "https://www.w3.org/TR/png-3/"
  - text: "Wikipedia, \"Image scaling\" (vectors scale with no loss of quality; upscaling has to generate new pixels). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Image_scaling"
  - text: "Adobe, \"Set image size and resolution\" in Photoshop (Resample adds or removes pixels; last updated Feb 23, 2026). Read 2026-11-27."
    url: "https://helpx.adobe.com/photoshop/using/image-size-resolution.html"
  - text: "Wikipedia, \"Spot color\" (Pantone; spot colors used for brand identity). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Spot_color"
  - text: "Stahls', \"The Ultimate Guide to Design Placement\" (T-shirts: adult centered design 11 in × 11 in, youth 10.5 and 8.5 in, left chest 3.5 in, full front and full back max imprint area 12 in × 14 in, sleeve 3.5 in). Read 2026-11-27."
    url: "https://assets.stahls.com/stahls/content/pdf/ebooks/Design-Placement-Guide-Links-20160929.pdf"
  - text: "Jacelyn Wedman, \"A Guide to Industry Standard for Screen Print Placements and Dimensions\", ScreenPrinting.com (Ryonet), April 10, 2024 (left chest 2.5–5 in, many printers prefer 3–3.5 in; center chest 6–10 in; full front 12 in wide; full back 10–14 in; sleeve 1–4 in). Read 2026-11-27."
    url: "https://www.screenprinting.com/blogs/news/a-guide-to-industry-standard-for-screen-print-placements-and-dimensions"
---

**[Check my file at my print size →](/dpi-checker?src=dpi-for-shirt-printing)** Free, no sign-up. It's an estimate, and your shop confirms on the proof.

| Quick answer | |
|---|---|
| Target | 300 DPI at print size |
| OKtoPress amber zone | 150 to 299 DPI (may look soft) |
| Pixels needed | Print width in inches × 300 |
| Best file | Vector (SVG, or a PDF with shapes and outlined text) |
| Next best | PNG with 300 DPI at full print size |

## What DPI do I need for a shirt print?

You need 300 DPI at the final print size, whether the shirt is screen printed or DTF. Three hundred pixels per inch is the common target for sharp print work. It's also where the OKtoPress checker turns green.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-3" aria-label="Source 3">3</a></sup>

The key words are "at print size." The DPI number saved in your file doesn't change how it prints. A PNG can store an intended pixel size, but that part is optional, and if it's missing the physical size isn't set at all.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup> Only the pixels count.

<figure class="gfig"><img src="/images/guides/dpi-comparison.svg" width="960" height="430" alt="The same logo printed 4 inches wide from files with 72, 150 and 300 DPI at print size: jagged, slightly soft, and sharp." loading="lazy" decoding="async"><figcaption>A made-up logo rasterized at 288, 600 and 1,200 px, then enlarged to a 4 in print with standard resampling.</figcaption></figure>

## How many pixels is that for my print size?

Multiply the print width in inches by 300. That's the pixel width your file needs.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

| Print width | Pixels across at 300 DPI | At 150 DPI (OKtoPress amber line) |
|---|---|---|
| 3 in | 900 px | 450 px |
| 3.5 in | 1,050 px | 525 px |
| 4 in | 1,200 px | 600 px |
| 8 in | 2,400 px | 1,200 px |
| 10 in | 3,000 px | 1,500 px |
| 12 in | 3,600 px | 1,800 px |
| 14 in | 4,200 px | 2,100 px |

Check the height the same way if your design is tall and narrow. For any other size, use the [pixels to inches calculator](/pixels-to-inches?src=dpi-for-shirt-printing).

> **Worked example** (example numbers)
> A customer of Example Print Co. wants their logo in two places.
> **Full front, 12 inches wide:** 12 × 300 = **3,600 px** across.
> **Chest logo, 3.5 inches wide:** 3.5 × 300 = **1,050 px** across.
> Their file is 1,800 px wide. That's 300 DPI up to 6 inches (1,800 ÷ 300), so it's fine for the chest logo. At 12 inches it's 150 DPI (1,800 ÷ 12), which the checker shows as amber. Example Print Co. would ask for a bigger file or a vector before printing the full front.

## What size is a typical shirt print?

A left-chest logo is usually about 3.5 inches wide and an adult full-front print about 11 to 12 inches, according to published placement guides from two garment-decoration suppliers.<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a>, <a href="#source-9" aria-label="Source 9">9</a></sup> Sizes still vary by shop, shirt size and design, so treat these as starting points and confirm with your shop.

| Placement | Typical width (supplier guides) | Plan for, at 300 DPI |
|---|---|---|
| Left chest | 3.5 in<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup>; 3 to 3.5 in is common, under 4 in<sup class="cite"><a href="#source-9" aria-label="Source 9">9</a></sup> | 1,050 px (3.5 in) |
| Center chest | 6 to 10 in<sup class="cite"><a href="#source-9" aria-label="Source 9">9</a></sup> | 3,000 px (10 in) |
| Adult full front | 11 in<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup>; 12 in<sup class="cite"><a href="#source-9" aria-label="Source 9">9</a></sup> | 3,600 px (12 in) |
| Youth full front | 8.5 to 10.5 in, by youth size<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> | 3,150 px (10.5 in) |
| Full back | 10 to 14 in<sup class="cite"><a href="#source-9" aria-label="Source 9">9</a></sup>; 12 in max area<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> | 4,200 px (14 in) |
| Sleeve | 1 to 4 in<sup class="cite"><a href="#source-9" aria-label="Source 9">9</a></sup>; 3.5 in area<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> | 1,200 px (4 in) |

The last column is the biggest typical width times 300, so a file that size covers the whole range.

<figure class="gfig"><img src="/images/guides/shirt-placement.svg" width="960" height="630" alt="Typical shirt print widths from supplier guides: left chest about 3.5 inches (1,050 px), adult full front 11 to 12 inches (up to 3,600 px), full back 10 to 14 inches (up to 4,200 px), at 300 DPI." loading="lazy" decoding="async"><figcaption>Typical widths from Stahls’ and ScreenPrinting.com placement guides. Pixels are width × 300.</figcaption></figure>

If you don't know the width yet, plan for the biggest size you might want. A file that's sharp at 12 inches is also sharp at 4 inches. It doesn't work the other way round.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

## Does a vector file need a DPI?

No. A vector file is made of shapes, not pixels, so it can be printed at any size with no loss of quality.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup> That's why it helps to ask whoever designed your logo for the original file, often an SVG, PDF, AI or EPS. When you upload an SVG or vector PDF to the OKtoPress checker, it says "Vector art scales to any size" instead of giving a DPI.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

One catch: a PDF can hold a photo inside it. In that case the checker reports the DPI of the image inside the PDF.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

## What if my image is too small?

Find a bigger original or a vector version, because changing the DPI setting won't add detail. Making an image bigger means software has to create new pixels it never had. It can guess, but it can't recover detail that wasn't captured.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-6" aria-label="Source 6">6</a></sup> Your options, in order:

1. **Ask whoever made the logo for the original file**, ideally SVG, PDF, AI or EPS.
2. **Print smaller.** The checker shows the largest size your file can print at 300 DPI.
3. **Ask your shop.** Some shops can redraw or clean up a small logo. Ask what it costs before you order.

Images made for screens often look fine there but print small, because a sharp print needs far more pixels per inch than a screen shows. An image that fills a screen may only have enough pixels for a small print.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

## How do I check my file?

Upload it to the [free DPI checker](/dpi-checker?src=dpi-for-shirt-printing) and type the print width you want. In a few seconds you'll see:<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

- Your effective DPI at that width: green (300+), amber (150 to 299) or red (under 150)
- The largest size your file can print at 300 DPI
- How many ink colors it uses, for screen printing
- DTF checks if you pick DTF, such as soft shadows and a missing transparent background

## What should I send my printer?

Send this with your order:

- [ ] The **original vector file** if you have one (SVG, PDF, AI or EPS), with fonts turned into outlines
- [ ] Or a **PNG with 300 DPI at the full print size** (check the pixel width against the chart above)
- [ ] A **transparent background** for DTF, so a box doesn't print around your design. PNG files can store transparency.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>
- [ ] The **placement** (full front, chest, back, sleeve) and the **print width** you want
- [ ] The **shirt color**, plus any exact brand colors (Pantone numbers if you have them)<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

It's an estimate until your shop confirms everything on the proof.
