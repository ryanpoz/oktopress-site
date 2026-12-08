Every result is an estimate. Your print shop confirms the final ink count and screens on the proof.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a></sup>

> **Run a print shop?** Let your customers check their art before they send it, and get quote requests with the check attached. → [Start free](/?src=screen-print-color-counter)

## How do I use the color counter?

1. **Upload your file.** A PNG or JPG works best. SVG and PDF files get a simpler check (see below).
2. **Pick the shirt color.** White or light, dark, or not sure. A dark shirt usually needs a white underbase printed first, which adds a screen.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>
3. **Press Count my colors.** You get the estimated ink count, the screens for a light and a dark shirt, the main colors with swatches and how much of the art each covers, and a short list of things to check.

## How does it count the colors?

It ignores transparent pixels and a plain solid background, because those areas are bare shirt and take no ink.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> It then groups the pixels of the art into colors and cleans up the count:

- **Edge blends are folded in.** A saved image has blended pixels along its edges (anti-aliasing), which can look like extra colors.<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> Colors that sit mostly on edges, between two inks, are counted with the nearest ink.
- **Specks are ignored.** Any color covering under 0.5% of the art is treated as noise.
- **Near-identical shades are merged.** Colors closer than a ΔE of 3 are treated as the same color. ΔE is a standard measure of color difference, and a difference of about 2.3 is just noticeable.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>
- **Close shades are grouped.** Main colors closer than ΔE 15 are counted as one likely ink, and listed so you can check them.

Each counted ink is one screen.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-3" aria-label="Source 3">3</a></sup> On a dark shirt the counter adds one screen for the white underbase, since shops usually quote it as an extra color. A 2-color design on a navy shirt is printed as 3.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> Some shops build the underbase into their price instead, so ask yours.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

## What does each check look at?

| Check | What it looks at | Pass, check or note |
|---|---|---|
| Photo or gradient | How many distinct shades the art has, how much of it changes smoothly, and how far colors sit from the main inks. Smooth shading needs halftone dots, and photos are usually printed as simulated process.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a>, <a href="#source-5" aria-label="Source 5">5</a></sup> | Pass: flat colors. Check: photo, gradient or soft shading found. |
| Close shades | Shades that were counted as one ink, and separate inks that are close enough that they might print as one. | Pass: every ink is clearly different. Check: close shades are listed. |
| Small color areas | How much of the art each ink covers. A tiny area still needs its own screen if it prints.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup> | Pass: every ink covers at least 2%. Check: an ink covers under 2%. |
| Underbase | The shirt color you picked.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup> | Pass on a light shirt. Note on a dark shirt or when you're not sure: one more screen. |
| White and black | Whether the art has white or black in it. | Note: on a dark shirt, some shops print white twice (underbase and highlight white).<sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup> Black on a black shirt, or white on a white shirt, can be the bare shirt.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> |

**OKtoPress rules of thumb.** No source we found gives numbers for counting colors in a file, so these cut-offs are OKtoPress settings: colors under 0.5% of the art are ignored; colors closer than ΔE 3 are the same color; main colors closer than ΔE 15 are one likely ink; separate inks closer than ΔE 25 get a "might print as one" note; an ink under 2% of the art is a small area; a flat shade listed under close shades must cover at least 1% of the solid art, and shades closer than ΔE 5 count as one (to ignore JPG noise). Art is flagged as photo or gradient when it has over 300 distinct shades, over 25% of it changes smoothly, or colors sit on average more than ΔE 6 from the main inks, unless every color still sits within ΔE 2 of a main ink and under 15% changes smoothly (JPG noise on flat art).

> **Worked example** (Example Print Co. (demo), example numbers)
> A customer sends a PNG logo with navy text and a red icon on a transparent background, for navy shirts.
> The counter finds **2 colors**, so that's 2 screens on a white shirt and **3 screens on the navy shirt** with the underbase.
> The edge pixels along the letters are folded into the navy, so they don't add colors.
> Example Print Co. (demo) quotes 3 colors, then confirms the separations on the proof.

## What if my file is a photo, or has a gradient?

The count won't fit. A photo or a smooth fade can't print as a few solid inks. Shops print simple shading as halftone dots in a spot color, and photos or full-color art as simulated process.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a>, <a href="#source-5" aria-label="Source 5">5</a></sup> With art like this, the count depends on the method the shop picks.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup> The counter flags it, shows the main colors it found, and leaves the ink count to your shop. For photo art, also ask your shop about DTF: one shop we read prices DTF the same whatever the number of colors.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

## What if my file is an SVG or PDF?

The counter reads the fill and stroke colors written in the file, and flags gradient fills and embedded photos. It can't measure how much of the art each color covers, or see effects such as transparency and blend modes. White shapes are counted, because a vector file can't show whether white is meant as bare shirt. For the full check, also upload a PNG export of the art. AI and EPS files aren't supported here: save them as PDF or SVG.

## How does the color count affect the price?

Each screen adds setup time and materials, so more colors usually cost more.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup> See [How much does screen printing cost?](/guides/how-much-does-screen-printing-cost?src=screen-print-color-counter) and [How many colors is my design?](/guides/how-many-colors-screen-printing?src=screen-print-color-counter). To check resolution at print size and preview your art with fewer inks, use the [free DPI and ink color checker](/dpi-checker?src=screen-print-color-counter).
