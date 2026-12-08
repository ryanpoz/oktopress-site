---
type: article
tag: embroidery
title: "What File Do I Need for Embroidery?"
summary: "Send a vector or a sharp logo. The shop digitizes it into a machine file such as DST or PES. Wilcom's minimum letter height is 4 mm."
pubDate: 2026-11-11
updatedDate: 2026-12-08
draft: false
cta: customer
relatedTools: [dpi-checker, embroidery-pricing-calculator]
directAnswer: "<strong>Send a vector (SVG, PDF, AI or EPS) or a high-resolution logo.</strong> The shop digitizes it into a machine stitch file such as DST or PES. A DST file is a list of stitch movements, not a vector. Wilcom's minimum for an embroidered letter is 4 mm tall.<sup class=\"cite\"><a href=\"#source-1\" aria-label=\"Source 1\">1</a>, <a href=\"#source-2\" aria-label=\"Source 2\">2</a>, <a href=\"#source-3\" aria-label=\"Source 3\">3</a></sup>"
faqs:
  - q: "Can I send a JPG?"
    a: "Yes, if it is sharp at the size it will sew. A vector file is better, and a PNG can keep a transparent background. If a JPG is all you have, send it and ask the shop whether they can digitize it."
  - q: "What's the difference between DST and PES?"
    a: "Both are machine files: a list of stitch movements the embroidery machine can sew, not an editable vector. DST is a common commercial format (Tajima and many others). PES is common on Brother and some related machines. The shop will export the format its machines use."
  - q: "What is the smallest text embroidery can show?"
    a: "Wilcom's standard minimum height for an embroidered letter is 4 mm. Smaller capitals, or fine script, may not sew cleanly. Ask your shop to check your logo at the final size."
  - q: "Does OKtoPress digitize files?"
    a: "No. OKtoPress can check your art and estimate a stitch range. Your shop, or a digitizer they work with, creates the stitch file."
  - q: "Does the colour of my logo file matter for the stitch file?"
    a: "The shop will assign thread colors when the design is digitized. A clear color logo helps them match threads, but the machine file itself is stitches and color-change commands, not a printed color image."
sources:
  - text: "Wilcom, \"Understanding embroidery files\" (design files vs machine files; EMB is editable; machine files are stitch data; avoid resizing stitch-only files by more than about ±10%). Read 2026-12-03."
    url: "https://help.wilcom.com/portal/en/kb/wilcom-international/wilcomworkspace/wilcomworkspace-overview/articles/about-embroidery-files"
  - text: "Wilcom, \"Compare .emb and .dst\" (EMB keeps stitch properties when resized; DST is a list of stitch coordinates; enlarging a DST does not add stitches). Read 2026-12-03."
    url: "https://wilcom.com/resources/blog/compare-emb-and-dst"
  - text: "Wilcom, \"How to Create Your Own Font\" (\"Standard minimum height for an embroidered letter is 4mm\"). Read 2026-12-03."
    url: "https://wilcom.com/resources/blog/how-to-create-your-own-font"
  - text: "Wikipedia, \"Machine embroidery\", file-extension table (.DST: Tajima, Brother and others; .PES: Brother, Baby Lock and others; .EMB: Wilcom). Read 2026-12-03."
    url: "https://en.wikipedia.org/wiki/Machine_embroidery"
  - text: "OKtoPress, \"What DPI do you need for a shirt print?\" (live placement table: left chest about 3.5 in, 1,050 px at 300 DPI). Read 2026-12-03."
    url: "https://www.oktopress.com/guides/dpi-for-shirt-printing"
  - text: "OKtoPress, \"Free DPI and ink color checker\", embroidery stitch FAQ. Read 2026-12-03."
    url: "https://www.oktopress.com/dpi-checker"
---

**[Check my logo first →](/dpi-checker?src=embroidery-file-format)** Pick Embroidery for a stitch range. It's an estimate, and the shop confirms it after setup.

> **Run a print shop? Put this on your site.** → [Start free](/for-shops?src=embroidery-file-format)

## What file do I need for embroidery?

Send the original logo, ideally as a vector, or as a sharp PNG or other high-resolution image. The shop will turn that art into a stitch file; you usually do not send a DST or PES file yourself unless you already have one from a previous job.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-4" aria-label="Source 4">4</a></sup>

A vector file (SVG, PDF, AI or EPS) is made of shapes, so the digitizer can trace clean edges at any size. A raster file (PNG or JPG) can work if it is sharp at the size it will sew. For a left-chest logo about 3.5 inches wide, plan on at least 1,050 pixels across at 300 DPI. See the [shirt print size guide](/guides/dpi-for-shirt-printing?src=embroidery-file-format) and the [pixels to inches calculator](/pixels-to-inches?src=embroidery-file-format).<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

A JPG is fine as a starting point if that is all you have, but it cannot have a transparent background and it may be too soft if it was saved small. Ask the shop; they may still be able to digitize it, or they may ask for a better file.

> **Worked example** (Example Print Co., demo — example numbers)
> A customer sends a PNG logo that is 800 px wide for a 3.5 inch left chest.
> 800 ÷ 3.5 ≈ **229 DPI**, which the checker would rate amber (150 to 299). Example Print Co. (demo) would ask for a vector, or a sharper file of at least 1,050 px across, before digitizing.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-6" aria-label="Source 6">6</a></sup>

If you already have a DST or PES from a previous order, send that too, along with the original logo if you still have it. The shop can often sew an existing machine file as-is, but they may not be able to resize it cleanly (see below), and they will still want to confirm it on their machines.

OKtoPress does not digitize files. The checker looks at your art and can give a stitch range. The shop, or a digitizer they work with, still builds the stitch file.

## What is digitizing, and is a DST file the same as a vector?

Digitizing is the work of turning a logo into stitches a machine can sew. A DST file is not a vector: it is a list of stitch coordinates and machine commands.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-4" aria-label="Source 4">4</a></sup>

Wilcom, a maker of embroidery software, splits files into two kinds:<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

- **Design files**, such as Wilcom's EMB format, hold the objects, stitch settings, colors and other information needed to edit the design. If you resize an EMB file, the software can rebuild the stitches and keep the spacing.
- **Machine files**, such as DST or PES, tell the machine where to move the hoop and when to change color or trim the thread. They generally do not include the original objects.

Wilcom describes a DST file as “a long list of stitch coordinates.” If you enlarge a DST file, the gaps between stitches get wider and the stitch count stays the same. If you shrink it, the same stitches are packed into a smaller area and the sew-out can feel stiff. Wilcom advises against resizing a stitch-only machine file by more than about ±10%.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

PES is another common machine format, used by Brother and several other home and commercial machines. DST is widely used on Tajima, Brother and other commercial machines. The right export depends on the shop's equipment.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

The usual path is: your logo → a digitizer's design file (for example EMB) → a machine file (DST or PES) → the embroidery machine. Keep the design file if you may need to edit or resize the job later.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

## What is the minimum text size for embroidery?

Wilcom's standard minimum height for an embroidered letter is 4 mm. Below that, a satin column can become too narrow to sew cleanly.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

That figure is for capital letters, as a standard minimum. Script, serifs and very thin strokes may need to be larger. If your logo's type is smaller than that at the final sew-out size, the shop may suggest a change, or they may not be able to sew it as drawn. See also [Embroidery placement and logo sizes](/guides/embroidery-placement-and-logo-sizes?src=embroidery-file-format) and [Embroidery hoop sizes](/guides/embroidery-hoop-sizes?src=embroidery-file-format).

## Will my logo embroider well?

It has a better chance if the shapes are simple enough to sew, the lettering meets that 4 mm minimum at the final size, and the file is a vector or a sharp image.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-5" aria-label="Source 5">5</a></sup>

Tiny details, thin lines and busy photographic tones do not always translate into thread. A logo with a few solid shapes and clear lettering is easier to digitize than a photo-like mark. If the design is intricate, the shop may suggest dropping hairlines, merging close colors, or making the type a little larger so it meets the 4 mm minimum at the sew-out size.

The free checker can flag low-resolution art and give a stitch range when you pick Embroidery. Photos and other hard-to-estimate files may get a “closer look” message instead of a number.<sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup>

For how that stitch range becomes a price, see [How to price embroidery](/guides/how-to-price-embroidery?src=embroidery-file-format).
