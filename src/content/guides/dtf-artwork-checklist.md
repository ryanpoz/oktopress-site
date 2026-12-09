---
type: guide
tag: dtf
title: "DTF Artwork Checklist"
summary: "Send a PNG with a transparent background at 300 DPI at the transfer size. Avoid soft shadows and glows, and keep lines thick enough."
pubDate: 2026-11-17
updatedDate: 2026-12-08
draft: false
pillar: true
startHereOrder: 4
cta: shop
relatedTools: [dpi-checker, dtf-checker, t-shirt-print-size-guide]
directAnswer: "<strong>For DTF, send a PNG with a transparent background at 300 DPI at the transfer size.</strong> Avoid soft shadows, glows and fades to transparent, because DTF puts white ink and adhesive under every visible pixel. Keep lines thick enough at the print size. The free checker runs these DTF checks when you pick DTF.<sup class=\"cite\"><a href=\"#source-1\" aria-label=\"Source 1\">1</a>, <a href=\"#source-2\" aria-label=\"Source 2\">2</a>, <a href=\"#source-3\" aria-label=\"Source 3\">3</a>, <a href=\"#source-4\" aria-label=\"Source 4\">4</a></sup>"
faqs:
  - q: "What file is best for DTF?"
    a: "A PNG with a transparent background, at 300 DPI at the transfer size, or a vector file (SVG, or a PDF of shapes and outlined text). A JPG usually cannot store transparency, so a background box can transfer with the design."
  - q: "Why is there a white outline around my DTF design?"
    a: "Usually because the file has a solid background, leftover pixels or semi-transparent edges instead of a clean transparent background. For the causes, how to check and how to fix it, see <a href=\"#why-does-my-dtf-transfer-have-a-white-box-around-it\">Why does my DTF transfer have a white box around it?</a> above."
  - q: "What size should my DTF transfer be?"
    a: "The same size as the print it becomes on the shirt. A left-chest transfer is usually about 3.5 inches wide; an adult full-front is about 11 to 12 inches. See DTF transfer sizes for shirts, and check the file at 300 DPI at that size."
  - q: "Does the checker check DTF files?"
    a: "Yes. Use the free <a href=\"/dtf-checker?src=dtf-artwork-checklist\">DTF artwork checker</a>: upload the file and type the transfer width. It checks the transparent background, soft edges such as shadows and glows, resolution at print size, gang sheet fit and thin lines. Your shop confirms the file on the proof."
  - q: "Can I use a colour gradient in a DTF file?"
    a: "Yes, if the gradient stays fully opaque — for example one solid color blending into another. Avoid a fade out to transparency, or a soft shadow or glow. Those semi-transparent pixels can pick up white ink and adhesive."
sources:
  - text: "Wikipedia, \"Direct-to-film printing\" (the design is typically mirrored and printed in CMYK on PET film, followed by a white-ink backing and thermoplastic adhesive powder, then heat-pressed onto the garment; the carrier film is peeled; transfers can be stored and pressed later). Read 2026-12-03."
    url: "https://en.wikipedia.org/wiki/Direct-to-film_printing"
  - text: "TPOP Help Center, \"Technical Constraints\" (DTF: a white-ink underlayer is printed under the colored areas; semi-transparent pixels may receive white ink and adhesive, causing halos, whitish borders or grayish areas; all visible parts should be 100% opaque or completely transparent; solid-color gradients are fine; avoid gradients toward transparency, soft shadows, glows and low-opacity strokes): https://help.tpop.com/en/impression-a-la-demande/on-demand-products/technical-constraints (read 2026-12-03). Their separate 2,000 px / 150 DPI production note is not used as a target here. Read 2026-12-03."
  - text: "W3C, \"PNG Specification (Third Edition)\" (alpha channel can store transparency). Reopened 2026-12-03."
    url: "https://www.w3.org/TR/png-3/"
  - text: "OKtoPress live /dpi-checker (pick DTF: flags soft shadows and glows / semi-transparent areas, lines thinner than 0.5 mm at print size, CMYK color mode, and a missing transparent background; green at 300 DPI or more) and the live shirt DPI guide (300 DPI at print size; pixels = width × 300): https://www.oktopress.com/dpi-checker and. Reopened 2026-12-03."
    url: "https://www.oktopress.com/guides/dpi-for-shirt-printing"
  - text: "Punch Transfers, \"How to Prepare Artwork for DTF Printing: File Types, Resolution, and DPI\", October 25, 2026 (a white box means the file's background wasn't transparent, so the printer treated it as part of the design: remove the background and re-export as a PNG with transparency turned on; background removal tools often leave faint pixels at the edges or loose specks that print too, so zoom in to 200% or more and clean up edges; open your PNG on a dark background to see whether the background is transparent; a white area in the file prints white ink, and if you wanted the shirt to show through that area needs to be transparent; Photoshop and Illustrator export steps; JPG has no transparency) (read 2026-12-08)"
    url: "https://punchtransfers.com/blogs/tips-tricks/how-to-prepare-artwork-for-dtf-printing"
  - text: "Wellington House, \"Artwork Guidelines for DTF\" (\"Backgrounds In Artwork Will Be Printed\": any backgrounds included in the artwork file will print, even if they are just to represent the substrate color; if you do not want a solid background printed, save the file in a format that allows transparencies, .PDF or .PNG; JPG and JPEG files have solid backgrounds) (read 2026-12-08)"
    url: "https://www.housedtf.com/resources/artwork-guidelines.html"
  - text: "OKtoPress, \"Free DTF Artwork Checker\" (Transparent background check: whether the file has an alpha channel and how much of it is transparent; every opaque pixel prints; pass: at least 1% of the file is transparent; warning: the outer edge is solid, so there may be a box; fail: no alpha channel or the background is opaque; a JPG fails the background check; the checker cannot measure the background of an SVG or PDF) (live; reopened 2026-12-08)"
    url: "https://www.oktopress.com/dtf-checker"
---

**[Check my DTF file →](/dtf-checker?src=dtf-artwork-checklist)** Upload your file and type the transfer width to test the background, soft edges, resolution, gang sheet fit and thin lines. Free, no sign-up. It's an estimate, and your shop confirms on the proof.

> **Run a print shop? Add this check to your DTF order form so customers fix art before they send it.** → [Start free](/for-shops?src=dtf-artwork-checklist)
>
> Price the order from the transfer size and quantity automatically. Try Pro free for 30 days ($39/month after the trial; the trial needs a card).

## What DPI do I need for DTF transfers?

You need 300 DPI at the transfer size, which is the size of the print it becomes on the shirt.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a>, <a href="#source-1" aria-label="Source 1">1</a></sup>

That is the same rule as other shirt prints, and it's where the OKtoPress checker turns green. A 12 inch full-front transfer needs 3,600 pixels across (12 × 300). A 3.5 inch left-chest transfer needs 1,050 pixels. A vector file (SVG, or a PDF of shapes and outlined text) does not need a DPI, because it scales to the transfer size.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

For typical widths by placement, see [DTF transfer sizes for shirts](/guides/dtf-transfer-sizes?src=dtf-artwork-checklist) or the [T-shirt print size chart](/guides/t-shirt-print-size-chart?src=dtf-artwork-checklist). If you don't know the final width yet, plan the file for the largest size you might want.

In direct-to-film printing, the design is typically printed, mirrored, in CMYK on a PET film, then given a white-ink backing and an adhesive powder, and heat-pressed onto the garment. The carrier film is peeled after the press. So the file has to be right at the size that ends up on the shirt.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

## Why does my DTF transfer have a white box around it?

A white box prints when the file has a solid background instead of transparency.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-4" aria-label="Source 4">4</a></sup>

DTF prints white ink and adhesive under every visible pixel, so a white or colored background transfers too. Export a PNG with a transparent background. PNG files can store transparency as an alpha channel. A JPG usually cannot, so a JPG of a logo on a white canvas will bring that box with it.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a></sup>

**What else can cause a white box?** A few file problems look like a background even when the designer thought it was gone: <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-6" aria-label="Source 6">6</a></sup>

- **A background that was only there to show the shirt color.** Wellington House says any background included in the artwork file will print, "even if they are just to represent the substrate color". If you don't want a solid background printed, save the file as a PNG or PDF, which can hold transparency. <sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup>
- **Leftover pixels after background removal.** Background removal tools often leave faint pixels at the edges or loose specks around the design, and those print too. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>
- **White parts of the design that should show the shirt.** A white area in the file prints white ink. If you wanted the shirt to show through, that area needs to be transparent instead. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

All visible parts of the design should be fully opaque, and everything that should not print should be fully transparent — not a pale gray, and not a background you hoped would disappear.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

**How can I check for a white box before I order?** You can check two ways.

By eye: open your PNG on a dark background. If you see a white or colored box around the design, the background isn't transparent yet. To look for leftover specks, zoom in to 200% or more and clean up the edges before you export. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

With the free [DTF artwork checker](/dtf-checker?src=dtf-artwork-checklist): upload the file and type the print width. Its "Transparent background" check looks at whether the file has an alpha (transparency) channel and how much of it is transparent, because every opaque pixel prints. It gives a pass when at least 1% of the file is transparent, a warning when the outer edge is solid ("there may be a box"), and a fail when there is no alpha channel or the background is opaque. A JPG fails the background check, because it cannot hold transparency. The checker cannot measure the background of an SVG or PDF, so export a transparent PNG at print size to have it measured. <sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

**How do I fix a white box?** Remove the background and export the file again as a PNG with transparency turned on. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup> One guide gives the steps for common tools: in Photoshop, delete or hide the background layer and export as PNG with Transparency checked; in Illustrator, export as PNG and set the background to Transparent. If your file is a JPG, it cannot hold transparency, so convert it to a transparent PNG first. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>


## Why do soft shadows and glows print badly on DTF?

Because semi-transparent pixels still get white ink and adhesive, which can show up as halos or pale edges that looked fine on screen.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-4" aria-label="Source 4">4</a></sup>

On a screen, a shadow or glow at 30 or 50 percent opacity blends with whatever is behind it. In DTF, those pixels are treated as something to print. A technical help article on DTF constraints describes the result as halos, whitish borders or grayish areas that were not obvious on the display. Gradients from one solid color to another are fine if every pixel stays fully opaque. What to avoid is a fade out to transparency, a soft drop shadow, a glow, or a soft edge.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

If you need a shadow, build it with solid, hard-edged shapes, or with a pattern of fully opaque dots (a halftone), rather than with a soft, see-through blur.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

The free checker looks for soft shadows and glows (semi-transparent areas) when you pick DTF.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

> **Worked example** (example numbers; a made-up test file)
> A customer of Example Print Co. (demo) sends a logo PNG with a soft drop shadow. On screen the shadow looks faint and natural. In DTF, the shadow pixels can pick up white ink and adhesive, so a pale halo may transfer around the mark. Example Print Co. would ask for a version with a hard-edged shadow, or with no shadow, before pressing the transfer.

## How thin is too thin?

The OKtoPress checker flags lines thinner than 0.5 mm at your print size when you pick DTF.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

That 0.5 mm figure is the checker's default, not a universal industry rule. Very thin strokes can break up or disappear when the design is printed on film and pressed. If your type or line work is close to that limit at the transfer size, ask the shop before you order, or make the lines a little heavier.

## RGB or CMYK for DTF?

Ask your shop which color mode they want.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

When you pick DTF, the free checker flags CMYK color mode. That is a check, not a promise that every shop requires CMYK. Some shops work from RGB and convert; some ask for CMYK. If you have exact brand colors, send the color numbers (Pantone, if you have them) with the file so the shop can match them on the press.

## Can I use a JPG for DTF?

Only if you don't need transparency — and for a typical logo transfer, you do.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

A JPG does not store a transparent background the way a PNG can. If the logo sits on a white or colored canvas in the JPG, that background can transfer as a box. Use a PNG with transparency, or a vector file, unless the shop has asked for something else.

## What should I send with my DTF order?

Send this with the file:

- [ ] A **PNG with a transparent background**, at 300 DPI at the transfer size, or a **vector file** (SVG, or a PDF of shapes and outlined text)
- [ ] No soft shadows, glows, or fades to transparent
- [ ] Lines thick enough at the print size (the checker flags strokes under 0.5 mm)
- [ ] The **transfer width** you want, and the **placement** (left chest, full front, back, sleeve)
- [ ] The **shirt color**, plus any exact brand colors

It's an estimate until your shop confirms everything on the proof. For how DTF compares with screen printing or DTG, see [DTF vs screen printing](/guides/dtf-vs-screen-printing?src=dtf-artwork-checklist) and [DTG vs DTF](/guides/dtg-vs-dtf?src=dtf-artwork-checklist).
