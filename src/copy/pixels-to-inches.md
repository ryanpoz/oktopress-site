> **Run a print shop? Put this on your site.** Give your customers a free art checker on your own website. → [Put the checker on my site](/?src=pixels-to-inches)

## How do I convert pixels to inches?

Divide the number of pixels by the PPI. The number of pixels in an image is its size in inches times its pixels per inch, so it works both ways:<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

- **Pixels ÷ PPI = inches**
- **Inches × PPI = pixels**
- **Inches × 2.54 = centimetres**

> **Worked example** (example numbers)
> A customer of Example Print Co. has a photo that's 3,000 px wide.
> At 300 PPI: 3,000 ÷ 300 = **10 inches** wide.
> At 150 PPI: 3,000 ÷ 150 = **20 inches** wide, but each pixel is twice as big, so it looks softer up close.
> Example Print Co. would still check the real file and confirm the size on the proof.

## How many pixels do I need for a 12-inch print?

You need 3,600 pixels across for a sharp 12 inch print (12 × 300). At 150 PPI it's 1,800 pixels, which the OKtoPress checker rates amber: it may look a little soft.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

## Why do different sites give different answers?

Because they assume different pixels per inch. Many converters are built for screens, not print. Macs have long assumed 72 pixels per inch and Windows 96.<sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> Web pages also define one CSS inch as 96 pixels.<sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

So the same 3,000 px image is:

| Assumed PPI | 3,000 px is… | Good for |
|---:|---:|---|
| 72 (old Mac screen) | 41.67 in | Screens only |
| 96 (Windows / CSS) | 31.25 in | Screens only |
| 150 | 20 in | Bare minimum for print |
| 300 | 10 in | Sharp print |

<figure class="gfig"><img src="/images/guides/pixels-four-answers.svg" width="760" height="380" alt="A 3,000 pixel image is 41.7 inches at 72 PPI, 31.3 at 96, 20 at 150 and 10 at 300. Only 150 and 300 are print settings." loading="lazy" decoding="async"><figcaption>Same file, different assumptions. Only 150 and 300 PPI are print settings.</figcaption></figure>

For anything you'll print, ignore the 72 and 96 answers. They tell you how big an image looks on a screen, not how big it can print well.

## Pixels to inches at 300 and 150 PPI

Here's the quick table. Find your pixel width, then read across.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

| Pixels | Inches at 300 PPI (sharp) | Inches at 150 PPI (minimum) |
|---:|---:|---:|
| 600 | 2 | 4 |
| 900 | 3 | 6 |
| 1,050 | 3.5 | 7 |
| 1,200 | 4 | 8 |
| 1,500 | 5 | 10 |
| 1,800 | 6 | 12 |
| 2,400 | 8 | 16 |
| 3,000 | 10 | 20 |
| 3,600 | 12 | 24 |
| 4,200 | 14 | 28 |
| 4,500 | 15 | 30 |

Check the height the same way if your design is tall and narrow.

## Inches to pixels at 300 and 150 DPI

To go the other way, multiply the inches by the PPI. Find your print width in inches, then read across.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

| Inches | Pixels at 300 DPI (sharp) | Pixels at 150 DPI (minimum) |
|---:|---:|---:|
| 2 | 600 | 300 |
| 3 | 900 | 450 |
| 3.5 | 1,050 | 525 |
| 4 | 1,200 | 600 |
| 5 | 1,500 | 750 |
| 6 | 1,800 | 900 |
| 8 | 2,400 | 1,200 |
| 10 | 3,000 | 1,500 |
| 12 | 3,600 | 1,800 |
| 14 | 4,200 | 2,100 |
| 15 | 4,500 | 2,250 |

## Does a big banner need 300 PPI?

Not always, because big prints are usually seen from farther away. Things viewed from a distance, like posters, banners and billboards, can use a much lower PPI.<sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> Your sign shop will tell you what it needs for the size and viewing distance. For shirts, which people see up close, plan on 300.

## Is the calculator enough, or should I check my file?

Check the file too. The calculator only knows the number you type. The [free DPI checker](/dpi-checker?src=pixels-to-inches) reads the real pixel size from your file, works out the DPI at your print width, and also counts ink colors. Vector files like SVG have no fixed pixel size and scale to any size, so they don't need this math.<sup class="cite"><a href="#source-2" aria-label="Source 2">2</a>, <a href="#source-5" aria-label="Source 5">5</a></sup>
