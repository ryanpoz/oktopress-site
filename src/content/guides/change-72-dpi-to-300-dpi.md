---
type: article
tag: art-and-dpi
title: "Can You Change a 72 DPI Image to 300 DPI?"
summary: "You can change the DPI number saved in a 72 DPI image to 300, but that adds no pixels or detail. Only the pixel count decides how large it prints sharply."
pubDate: 2026-12-08
draft: false
cta: customer
relatedTools: ["dpi-checker", "pixels-to-inches"]
directAnswer: "<strong>You can change the DPI number saved in a 72 DPI image to 300, but that alone adds no pixels or detail. A sharp print needs about 300 pixels for each inch of print width. If your file has too few pixels, find a bigger original, print it smaller, or ask for a vector file.</strong><sup class=\"cite\"><a href=\"#source-1\" aria-label=\"Source 1\">1</a>, <a href=\"#source-2\" aria-label=\"Source 2\">2</a></sup>"
faqs:
  - q: "Can I change a 72 DPI image to 300 DPI?"
    a: "You can change the saved number, but that adds no pixels or detail. If you keep the same pixels, the print size gets smaller. To print larger at 300 DPI you need more pixels, from a bigger original or a vector file."
  - q: "Does changing the DPI add detail?"
    a: "No. The DPI setting only says how densely the pixels are packed when printed. Adding pixels by resampling estimates new ones, and Adobe says upsampling can't add detail that wasn't in the original image."
  - q: "Why does my image say 72 DPI?"
    a: "72 PPI has been the default display resolution on Macs since the 1980s, and Windows uses 96 PPI. A 72 DPI label often means the file was made for screens. It doesn't tell you how big it can print well."
  - q: "How do I know if my image is big enough to print?"
    a: "Divide the pixel width by the print width in inches. 300 or more is the target, and the OKtoPress checker shows green from 300 up, amber from 150 to 299 and red under 150."
  - q: "Does upscaling a photo make it printable?"
    a: "It makes the file bigger, but the new pixels are estimated. Adobe says upsampling can reduce sharpness and introduce artifacts, and can't add detail that wasn't in the original. Check the result at your print size, and ask your shop."
  - q: "Is there a way to print a small logo at any size?"
    a: "Yes, a vector file. It is made of shapes, not pixels, so it scales to any size with no loss of quality. Ask whoever made the logo for the original vector file."
  - q: "Can you change the DPI of an image for a shirt?"
    a: "You can change the setting, but the shirt print depends on the pixels across the print width. Check the file at your print size with the free DPI checker."
sources:
  - text: "Adobe, \"Image size, resolution, and resampling in Photoshop\", last updated September 28, 2026 (pixel dimensions are the actual data in the image; resolution \"doesn't change the image data but only determines how that data is translated to physical measurements\"; physical size = pixel dimensions ÷ resolution; resizing without resampling keeps the pixel dimensions locked; upsampling: Photoshop estimates what new pixels should look like, which can reduce sharpness and introduce artifacts, and \"upsampling can't add detail that wasn't in the original image\"; avoid resampling, especially upsampling, and do it only once; professional printing typically needs 300 ppi; screen images work well at 72–96 ppi) (read 2026-12-08)"
    url: "https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html"
  - text: "OKtoPress, \"What DPI Do You Need for a Shirt Print? (Pixel Chart)\" (300 DPI at print size; pixels = print width × 300; the DPI number saved in the file doesn't change how it prints; \"What if my image is too small?\": find a bigger original or a vector version, print smaller, ask your shop) (live; reopened 2026-12-08)"
    url: "https://www.oktopress.com/guides/dpi-for-shirt-printing"
  - text: "Wikipedia, \"Dots per inch\" (since the 1980s, Macs have set the default display DPI to 72 PPI, while Windows has used 96 PPI) (read 2026-12-08)"
    url: "https://en.wikipedia.org/wiki/Dots_per_inch"
  - text: "Wikipedia, \"Image scaling\" (scaling a raster image must generate a new image with a higher or lower number of pixels; interpolation methods such as nearest-neighbor, bilinear and bicubic) (read 2026-12-08)"
    url: "https://en.wikipedia.org/wiki/Image_scaling"
  - text: "OKtoPress, \"Free DPI Checker\" (green at 300 DPI or more, amber 150 to 299, red under 150; shows the largest size the file can print at 300 DPI; DPI = pixel width ÷ print width) (live; reopened 2026-12-08)"
    url: "https://www.oktopress.com/dpi-checker"
  - text: "Wikipedia, \"Vector graphics\" (vector art is ideal for printing, made from mathematical curves, and prints crisply even when resized) (read 2026-12-08)"
    url: "https://en.wikipedia.org/wiki/Vector_graphics"
  - text: "OKtoPress, \"Pixels to Inches Converter\" (pixels ÷ PPI = inches; 72 and 96 PPI are screen assumptions, and only 150 and 300 PPI are print settings) (live; reopened 2026-12-08)"
    url: "https://www.oktopress.com/pixels-to-inches"
  - text: "Arithmetic only: print width = pixel width ÷ DPI; pixels needed = print width × 300; 720 ÷ 72 = 10; 720 ÷ 300 = 2.4; 10 × 300 = 3,000; 1,200 ÷ 10 = 120; 1,200 ÷ 300 = 4."
---

**[Check my file at my print size →](/dpi-checker?src=change-72-dpi-to-300-dpi)** Free, no sign-up. It shows your DPI at the size you want to print. It is an estimate, and your shop confirms on the proof.

*Part of the OKtoPress guide [What DPI do you need for a shirt print?](/guides/dpi-for-shirt-printing?src=change-72-dpi-to-300-dpi)*

## What does the DPI number in a file mean?

DPI (dots per inch) or PPI (pixels per inch) in a file is a setting that says how densely the pixels are packed when the image is printed. Adobe's Photoshop help says resolution "doesn't change the image data but only determines how that data is translated to physical measurements." <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> The image data is the pixels themselves, and a file's pixel dimensions are the width and height in pixels. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

Three things are linked: the pixel dimensions, the resolution and the physical print size. Adobe gives the relationships as physical size = pixel dimensions ÷ resolution, and pixel dimensions = physical size × resolution. You can't set all three independently. When you change one, at least one other has to adjust. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

Why 72? Since the 1980s, Macs have set the default display resolution to 72 PPI, while Windows has used 96 PPI. So a file "at 72 DPI" often means a file made for screens. <sup class="cite"><a href="#source-3" aria-label="Source 3">3</a></sup> For anything you print, what matters is the pixels across the print width, not that saved number. <sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

## What happens if I change 72 DPI to 300 DPI without adding pixels?

The pixels stay the same, and the print size shrinks. Adobe calls this resizing without resampling: the pixel dimensions stay locked, no pixels are added or removed, and only the relationship between resolution and physical size changes. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup>

Take a logo that is 720 pixels wide (example numbers):

| Saved setting | Pixel width | Print width (pixels ÷ DPI) |
| --- | --- | --- |
| 72 DPI | 720 px | 10 in |
| 300 DPI | 720 px | 2.4 in |

Nothing in the picture changed. The 300 DPI label just says "print these 720 pixels in 2.4 inches." If you wanted it 10 inches wide at 300 DPI, you would need 3,000 pixels across (10 × 300), and this file has 720. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-2" aria-label="Source 2">2</a></sup>

That is why changing the number does not make a small image print sharp at a large size. The free [pixels to inches calculator](/pixels-to-inches?src=change-72-dpi-to-300-dpi) does this division for any pixel width, at 300 or 150 PPI.

## What happens if I add pixels to reach 300 DPI?

Software can create new pixels, but it estimates them. Adobe calls this resampling, and when it adds pixels it is upsampling. Photoshop "estimates what new pixels should look like, which can reduce sharpness and introduce artifacts." Adobe adds that modern algorithms give better results than older methods, but "upsampling can't add detail that wasn't in the original image." Adobe also advises avoiding resampling when possible, especially upsampling, and doing it only once, because repeated resampling compounds the quality loss. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a></sup> Wikipedia's image scaling article describes upscaling as generating a new image with more pixels, and lists methods that fill in the new pixels from the existing ones. <sup class="cite"><a href="#source-4" aria-label="Source 4">4</a></sup>

So if you enlarge a 720 pixel logo to 3,000 pixels, you have a bigger file, not a more detailed one. Whether the result looks acceptable depends on the image and the method, so check it at the size you will print, and ask your shop. <sup class="cite"><a href="#source-1" aria-label="Source 1">1</a>, <a href="#source-5" aria-label="Source 5">5</a></sup>


## How many pixels do I need for 300 DPI?

Multiply the print width in inches by 300. A 12 inch full-front print needs 3,600 pixels across, and a 3.5 inch left-chest logo needs 1,050. For the full chart by print width, see the parent guide, [What DPI do you need for a shirt print?](/guides/dpi-for-shirt-printing?src=change-72-dpi-to-300-dpi) <sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

To go the other way, divide the pixel width by 300 to find the largest width that prints at 300 DPI. The OKtoPress checker shows that largest size and rates the DPI at your print size: green at 300 or more, amber from 150 to 299, red under 150. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a></sup>

## What should I do if my image is too small?

Try these, in order: <sup class="cite"><a href="#source-2" aria-label="Source 2">2</a></sup>

1. **Find a bigger original.** Ask whoever made the logo for the original file, ideally a vector file such as SVG, PDF, AI or EPS. A vector file is made of shapes, not pixels, so it scales to any size with no loss of quality. <sup class="cite"><a href="#source-6" aria-label="Source 6">6</a></sup> If there is no original vector file, see [how to vectorize a logo](/guides/how-to-vectorize-a-logo?src=change-72-dpi-to-300-dpi).
2. **Print smaller.** Use the checker's largest-size figure, or divide your pixel width by 300.
3. **Ask your shop.** Some shops can redraw or clean up a small logo. Ask what it costs before you order.

> **Worked example (Example Print Co. (demo), example numbers)**
> A customer of Example Print Co. has a logo that is 1,200 pixels wide, and the file says 72 DPI. They want a 10 inch full-front print.
> 1,200 ÷ 10 = 120 DPI at 10 inches, which the checker shows as red. Changing the saved number to 300 does not change that: the file still has 1,200 pixels.
> 1,200 ÷ 300 = 4 inches, so the logo prints at 300 DPI up to 4 inches wide, which suits a left-chest logo.
> For the 10 inch print, Example Print Co. would ask for the original vector file or a larger image.

## How do I check my real DPI?

Upload the file to the free [DPI checker](/dpi-checker?src=change-72-dpi-to-300-dpi) and type the print width. It works out the DPI from the pixels and the width, so the number saved in the file does not mislead you. If you only know the pixel count, the [pixels to inches calculator](/pixels-to-inches?src=change-72-dpi-to-300-dpi) shows how wide it can print. <sup class="cite"><a href="#source-5" aria-label="Source 5">5</a>, <a href="#source-7" aria-label="Source 7">7</a></sup>
