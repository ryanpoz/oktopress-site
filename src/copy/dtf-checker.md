Every result is an estimate. Your print shop or transfer supplier has the final say and confirms the file on the proof.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

> **Run a print shop?** Let your customers check their art before they send it, and get quote requests with the check attached. → [Start free](/?src=dtf-checker)

## How do I use the DTF artwork checker?

1. **Upload your file.** A PNG with a transparent background is best. JPG, SVG and PDF files also work, with fewer checks (see below).
2. **Enter the print width.** Type the width the transfer will be in inches, or pick a common size. The common sizes are the top of the typical ranges in one supplier's pixel chart.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>
3. **Press Check my file.** Each check shows pass, warning or fail, with a short fix, and a table shows whether the design fits common film widths.

## What does each check look at?

| Check | What it measures | Pass, warning, fail |
|---|---|---|
| Transparent background | Whether the file has an alpha (transparency) channel, and how much of it is transparent. Every opaque pixel prints.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup> | Pass: at least 1% of the file is transparent. Warning: the outer edge is solid, so there may be a box. Fail: no alpha channel, or the background is opaque. |
| Semi-transparent pixels | The share of visible pixels in soft areas, such as shadows, glows and fades. A thin edge on a hard shape is normal.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a></sup> | Pass: under 0.2%. Warning: 0.2% to under 1%. Fail: 1% or more. |
| Resolution at print size | Pixel width divided by print width.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-11" aria-label="Source 11">11</a></sup> | Pass: 300 DPI or more. Warning: 150 to 299. Fail: under 150. |
| Gang sheet fit | The print width against film widths suppliers list.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-6" aria-label="Source 6">6</a>, <a href="#source-7" aria-label="Source 7">7</a>, <a href="#source-8" aria-label="Source 8">8</a>, <a href="#source-9" aria-label="Source 9">9</a>, <a href="#source-10" aria-label="Source 10">10</a></sup> | Pass: fits 22 in. Warning: needs 24.5 in. Fail: wider than 24.5 in. |
| Thin lines | The share of the art thinner than 0.5 mm (0.02 in) at your print size.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup> | Pass: under 0.5%. Warning: 0.5% to under 3%. Fail: 3% or more. |

The cut-off shares for soft pixels (0.2% and 1%) and thin lines (0.5% and 3%) are OKtoPress rules of thumb. The suppliers we read say to avoid partly see-through pixels and thin lines, but none gives a percentage.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-11" aria-label="Source 11">11</a></sup>

## Which gang sheet widths does it compare against?

It lists 13, 16, 22 and 24.5 inch film, which are widths suppliers state on their gang sheet pages, and 20 inches, the widest design Wellington House prints.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-6" aria-label="Source 6">6</a>, <a href="#source-7" aria-label="Source 7">7</a>, <a href="#source-8" aria-label="Source 8">8</a>, <a href="#source-9" aria-label="Source 9">9</a>, <a href="#source-10" aria-label="Source 10">10</a></sup> Four of the suppliers we opened use 22 inch film, so a design that fits 22 inches passes.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-7" aria-label="Source 7">7</a>, <a href="#source-8" aria-label="Source 8">8</a>, <a href="#source-9" aria-label="Source 9">9</a></sup> The "side by side" count leaves a 0.5 inch gap between copies. One Roland DGA specialist prefers 0.5 inches, and some print-for-you services ask for 0.25 to 0.5 inches.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup> Your supplier's usable print area can be a little smaller than the film, so ask before you lay out a sheet.

> **Worked example** (Example Print Co. (demo), example numbers)
> A customer sends a 2,400 px wide PNG with a transparent background and a soft drop shadow, for a 12 inch full front.
> 2,400 ÷ 12 = **200 DPI**, so resolution shows a warning. It would need 12 × 300 = **3,600 px** for 300 DPI.
> The shadow is a soft area, so the semi-transparent check flags it. The background passes. At 12 inches the design fits a 22 inch sheet, with one copy across.
> Example Print Co. (demo) would ask for a larger file with the shadow removed.

## What if my file is a JPG, SVG or PDF?

A JPG cannot hold transparency, so it fails the background check, and the checker names a solid white or colour background when it can see one.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup> SVG and PDF files are vector art, so resolution is not a limit, and the checker looks for shapes set below 100% opacity and for fit. It cannot measure the background, soft edges or line thickness of a vector file. Export a transparent PNG at print size to have those measured.
