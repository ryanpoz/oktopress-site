---
type: guide
tag: colors-and-screen-printing
title: "How Many Colors Is My Design for Screen Printing?"
summary: "Each ink is its own screen. Count the solid colors in your logo, expect a white underbase on dark shirts, and preview it with fewer inks for free."
pubDate: 2026-11-27
updatedDate: 2026-12-03
draft: false
pillar: true
startHereOrder: 2
relatedTools: [dpi-checker, screen-print-color-counter]
cover:
  src: /images/guides/covers/how-many-colors-screen-printing.webp
  alt: "A 2-color logo split into one screen per ink, plus a white underbase screen printed first on a dark shirt."
directAnswer: "<strong>Count each solid ink color in your design. That's how many screens your printer needs, because screen printing puts down one color at a time.</strong> A logo with navy text and a red icon is a 2-color print on a white shirt. On a dark shirt, expect one more: a white underbase printed first so the colors show up.<sup class=\"cite\"><a href=\"#source-1\" aria-label=\"Source 1\">1</a>, <a href=\"#source-2\" aria-label=\"Source 2\">2</a></sup>"
faqs:
  - q: "How many colours is my logo for screen printing?"
    a: "One per solid ink you can see. Add a white underbase if it's printing on a dark shirt. Run it through the free checker for an estimate, and your shop confirms the count on the proof."
  - q: "Do I need a white underbase?"
    a: "Usually on dark shirts, yes. An underbase is a light layer of ink, usually white, printed first so the colors on top look bright. It often counts as an extra color."
  - q: "Can the checker count colors in a photo?"
    a: "Not as a spot-ink count. Photos and gradients print with halftone dots, so the checker flags them and says they need halftones or DTF instead of giving a misleading number."
  - q: "How do I reduce the number of colors in my design?"
    a: "Merge shades that look alike, drop extra shadow or outline colors, and leave areas unprinted where the shirt color works. Preview it with 1 to 6 inks in the free checker."
  - q: "Does white ink count as a color?"
    a: "Yes, if it's printed. White in the design counts, and a white underbase on a dark shirt usually counts as another screen. White background that's left as bare shirt doesn't count."
  - q: "Is the checker's color count final?"
    a: "No. It's an estimate. Your shop confirms the final ink count and separations on your proof."
sources:
  - text: "Wikipedia, \"Screen printing\" (one color printed at a time, several screens for multi-color; CMYK uses halftones). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Screen_printing"
  - text: "Scott Fresener, \"Printing on Dark Shirts\", Screenprinting & Graphic Imaging Association International technical guide, hosted by PRINTING United Alliance (what an underbase is; often an extra color). Read 2026-11-27."
    url: "https://www.printing.org/docs/default-source/default-document-library/resources/tgb-99-printing-on-dark-shirts.pdf"
  - text: "Wikipedia, \"T-shirt\", Screen printing section (typically one to four spot colors; process for light shirts, simulated process for dark). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/T-shirt"
  - text: "Wikipedia, \"Spot color\" (cost rises with more spot colors; Pantone; brand matching). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Spot_color"
  - text: "Wikipedia, \"Spatial anti-aliasing\" (blended boundary pixels smooth edges). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Spatial_anti-aliasing"
  - text: "Wikipedia, \"Halftone\" (dots of varying size or spacing simulate continuous tone). Read 2026-11-27."
    url: "https://en.wikipedia.org/wiki/Halftone"
  - text: "OKtoPress, \"Free DPI and ink color checker\" (live: ink color count, likely-ink grouping, white handling, photo/gradient flag, fewer-inks preview; test files run 2026-11-27). Read 2026-11-27."
    url: "https://www.oktopress.com/dpi-checker"
  - text: "Johnny Shell, \"Popular Garment Printing Techniques\", SGIA Journal, Third Quarter 2009, hosted by PRINTING United Alliance (average spot color jobs 2–3 colors, 1 to 10; CMYK; simulated process for dark shirts; index needs at least 6, sometimes 8–10; 8- to 14-color presses common). Read 2026-11-27."
    url: "https://www.printing.org/docs/default-source/default-document-library/journal/09-3-popular-garment-printing-techniques.pdf"
---

**[Count my colors for free →](/dpi-checker?src=how-many-colors-screen-printing)** It's an estimate, and your shop confirms the final ink count on your proof.

<!-- NEW TOOL SLOT: /screen-print-color-counter (planned; 404 today). Interim: the checker above. -->

## How many colors is my logo for screen printing?

Your logo has as many colors as it has separate solid inks. Screen printing prints one color at a time, so a multi-color design uses several screens.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> Most commercial T-shirt prints use a small number of solid "spot" colors, typically one to four.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

To count yours:

1. **Count the flat colors you can see.** Ignore tiny shade differences for now (more on that below).
2. **Check the shirt color.** On a dark shirt, add a white underbase.
3. **Look for photos, gradients or soft shadows.** Those need halftone dots, which changes the method (see below).

> **Worked example** (OKtoPress test files, not real customer art; results from the live checker code, 2026-11-27)
> **Test file 1:** `two_colour_logo.svg`, a made-up logo with two flat fills. The checker reads the fills exactly and reports **2 inks**.
> **Test file 2:** `ui_screenshot_like.png`, a small made-up image built to look like a screenshot of a flat logo. The checker reports **"4 colours found, likely 3 inks after blending."** It lists all 4 colors, then groups the edge blends into likely inks.
> If a customer sent either file to Example Print Co., the shop would confirm the real count on the proof.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

## Why does color count change the price?

Each color needs its own screen and its own pass on the press, so more colors means more setup.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> In printing generally, cost and complexity go up as you add more spot colors.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup> That's why many shops price screen printing by the number of colors. Every shop prices differently, so ask yours how it charges.

For what drives a quote — with no dollar figures, because shops set their own prices — see [How much does screen printing cost?](/guides/how-much-does-screen-printing-cost?src=how-many-colors-screen-printing).

<figure class="gfig"><img src="/images/guides/screens-setup.svg" width="960" height="556" alt="A 2-color logo needs 2 screens on a white shirt and 3 on a dark shirt. Each extra screen adds set-up: a screen to coat and expose, a press spot to line up, ink, a print pass on every shirt, and clean-up." loading="lazy" decoding="async"><figcaption>What each extra color adds. Prices vary by shop.</figcaption></figure>

A dark shirt adds a step: the white underbase is its own screen, and the shop usually flash-cures it before the top colors go on.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup> Presses also have a fixed number of stations, so a design with more colors than the press can hold needs a bigger press or a different method. Trade guides describe 8- to 14-color presses as common in garment shops.<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup>

## How many colors do different kinds of art use?

It depends on the kind of art. Here's what published trade and reference sources describe as typical. Your design may differ, and your shop confirms the count.

| Kind of art | Typical inks | What it looks like |
|---|---|---|
| Spot color (logos, type, line art) | Usually 2 or 3; anywhere from 1 to about 10<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup>. Most commercial tees use 1 to 4<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> | Flat, solid colors |
| Four-color process (CMYK) | 4: cyan, magenta, yellow and black<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> | Full color on light shirts<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> |
| Simulated process | A set of spot inks printed as dots, for example white, black, red, green, blue and gold<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> | Photo-like on dark shirts<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a>, <a href="#source-8" aria-label="Source 8">8</a></sup> |
| Index color | At least 6, sometimes 8 to 10<sup class="cite"><a href="#source-8" aria-label="Source 8">8</a></sup> | Photo-like, made of same-size square dots |
| Any of these on a dark shirt | Add 1 for a white underbase, if the shop uses one<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup> | Brighter colors on top |

## Why does my file show more colors than I see?

Because image files blend colors at the edges. To make curves look smooth on a screen, software adds in-between shades where two colors meet. This is called anti-aliasing.<sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup> Zoom in on a "2-color" PNG logo and you'll often find a thin rim of extra shades around each shape. Those shades aren't real inks.

<figure class="gfig"><img src="/images/guides/antialias-zoom.svg" width="960" height="470" alt="Zoomed edge of a two-color test logo: a thin rim of in-between shades. The checker found 3 colors and grouped them into 2 likely inks." loading="lazy" decoding="async"><figcaption>OKtoPress test file, zoomed. Edge blends are grouped into the ink they belong to.</figcaption></figure>

The OKtoPress checker is built for this. It lists every color it finds. Then it groups edge blends and near shades into **likely inks**, and says why: "these are close and could print as one ink."<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

## Does white count as a color?

Yes, if white ink is printed. White in your design counts as an ink. On dark shirts, an underbase is a layer of ink, usually white or another light color, printed first so the top colors look bright. It's often an extra color that customers don't plan for.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

For more on underbases, see [Does white count as a color? Underbase on dark shirts](/guides/screen-printing-underbase?src=how-many-colors-screen-printing).

If the white in your file is just background, and you want the shirt to show through, it isn't printed and doesn't count. Tell your shop which parts should be bare shirt.

How the checker handles it: in PNG and JPG files, a plain white background is removed and doesn't count, but white inside the art does. In vector files (SVG, PDF), white shapes count as an ink, because the checker can't tell whether you meant them as background.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

## What if my design is a photo or has gradients?

Then a color count doesn't really apply, because the design is printed with dots, not flat colors. Halftone printing fakes smooth tones with tiny dots that vary in size or spacing.<sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup> On T-shirts there are two common ways to do it:<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup>

- **CMYK process:** cyan, magenta, yellow and black dots. Best on light shirts.
- **Simulated process:** a set of spot inks (such as white, black, red, green, blue and gold) that build up a full-color look. Best on dark shirts.

For how those layers are made, see [Screen printing color separation explained](/guides/screen-printing-color-separation?src=how-many-colors-screen-printing).

For a short run of a full-color design, DTF can be another option. Ask your shop. The OKtoPress checker flags files that look like photos or gradients. It says they need halftones or DTF instead of giving you a misleading ink count.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

## How can I preview it with fewer inks?

Upload a PNG, JPG or SVG to the [free checker](/dpi-checker?src=how-many-colors-screen-printing), then pick 1 to 6 inks. You'll see a preview next to your original, and you can download it as a PNG. It's labelled "Preview only — the shop confirms final separations on proof." There's no PDF preview yet.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>

Ways to bring the count down:

1. **Merge near-identical shades.** Three slightly different navies can usually print as one navy. The checker already groups close shades for you.<sup class="cite"><a href="#source-7" aria-label="Source 7">7</a></sup>
2. **Replace a shadow or outline color** with one you already use, or drop it.
3. **Let the shirt be a color.** Leave areas unprinted where the shirt color works.
4. **Give your shop exact brand colors.** Spot color systems like Pantone let the same color be matched across print runs and printers.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>
