Every result is an estimate. Your print shop confirms the final details on your proof.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

> **Run a print shop? Put this on your site.** Give your customers this free art checker on your own website. → [Put the checker on my site](/for-shops?src=dpi-checker)

## How do I check my image's DPI at print size?

Upload your file, pick how it's being printed, and type the print width in inches. The checker supports PNG, JPG, SVG and PDF files. In a few seconds you get a green, amber or red rating, the largest size your file can print at 300 DPI, and a short list of fixes in plain words.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-6" aria-label="Source 6">6</a></sup>

## What DPI does my image need to print well?

Aim for 300 DPI at the final print size. That's the common target for sharp print work. It's also the line where this checker turns green.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

The math is one line:

**Print width in inches × 300 = pixels you need across.**

So a 10 inch print needs 3,000 px, and a 4 inch print needs 1,200 px. The number of pixels in a print is its size in inches times its pixels per inch.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

> **Worked example** (example numbers)
> A customer of Example Print Co. has a logo that's 1,200 px wide. They want it 12 inches across the front of a shirt.
> 1,200 ÷ 12 = **100 DPI**, so the checker shows **red**.
> Largest size at 300 DPI: 1,200 ÷ 300 = **4 inches**.
> That file is fine for a small chest logo. It's too small for a full front. Example Print Co. would confirm the final size on the proof.

## What do green, amber and red mean?

They compare your effective DPI at print size with the 300 DPI target.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

<figure class="gfig"><img src="/images/guides/dpi-rating-bands.svg" width="760" height="250" alt="DPI ratings at print size: green at 300 or more, amber from 150 to 299, red under 150." loading="lazy" decoding="async"><figcaption>Ratings used by the OKtoPress art checker. Effective DPI = pixel width ÷ print width.</figcaption></figure>

| Rating | Effective DPI at print size | What it means |
|---|---|---|
| Green | 300 or more | Should print sharp at this size |
| Amber | 150 to 299 | May look a little soft. Ask your shop, or find a bigger file |
| Red | Under 150 | Likely blurry or jagged. Use a bigger original or a vector file |

Vector files (SVG, and most PDFs from design software) are made of shapes, not pixels. They scale to any size with no loss of quality, so the checker marks them as vector instead of giving a DPI.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-6" aria-label="Source 6">6</a></sup>

## Why doesn't the DPI in my file's properties matter?

The DPI saved in a file is only a label, and what counts is how many pixels you have across the printed width. A PNG, for example, can store an intended pixel size, but that part of the file is optional. If it's missing, the physical size isn't set at all.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup> Your screen also guesses. Macs have long assumed 72 pixels per inch and Windows 96, which is why the same file can show different "DPI" in different apps.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

So the checker ignores the saved DPI. It works from your pixel width and the print width you type.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

<figure class="gfig"><img src="/images/guides/dpi-comparison.svg" width="960" height="430" alt="The same logo printed 4 inches wide from files with 72, 150 and 300 DPI at print size: jagged, slightly soft, and sharp." loading="lazy" decoding="async"><figcaption>A made-up logo rasterized at 288, 600 and 1,200 px, then enlarged to a 4 in print with standard resampling.</figcaption></figure>

## What else does the checker look at?

Besides DPI, it also:<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-6" aria-label="Source 6">6</a></sup>

- **Counts ink colors** for screen printing. Vector fills in SVG and PDF are read exactly. PNG and JPG are estimated after the background is removed. The report can say something like "8 colours found, likely 3 inks after blending", because soft edges add shades you can't see. See [How many colors is my design?](/guides/how-many-colors-screen-printing?src=dpi-checker)
- **Previews fewer inks.** For PNG, JPG and SVG you can pick 1 to 6 inks and see a preview next to your original.
- **Flags photos and gradients.** They usually need halftone dots or DTF, not flat spot colors.
- **Runs DTF and print checks** when you pick DTF or screen print. It looks for soft shadows and glows (semi-transparent areas), lines thinner than 0.5 mm at your print size, CMYK color mode, and DTF files without a transparent background.
- **Gives you a report** you can download as a PDF and share with your shop.

## Does it estimate embroidery stitches?

Yes. Pick **Embroidery** as the print type and the report adds a stitch range, such as "About 5,000–8,000 stitches. The shop will confirm the exact count after setting up your design." (That's the result for a simple two-shape test file at 4 inches wide.)<sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup>

It's a range on purpose, because the real count depends on how the design is digitized. Photos, low-resolution art and other hard-to-estimate files get "This design needs a closer look before we can estimate stitches" instead of a number. Your shop confirms the final count.<sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup>

## What can't the checker tell you?

It's a quick first check, not your shop's proof. Known limits today:

- Color counts for complex PDFs can come in low. Spot (Pantone) color spaces and some PDF features aren't read yet, and only the first 5 pages are checked.
- In vector files, white counts as an ink. In PNG and JPG, a plain white background is removed and doesn't count, but white inside the art does.
- It can't tell you the price, the shirt color, or how your shop will set up the job.
