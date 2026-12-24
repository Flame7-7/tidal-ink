# Tidal Ink

Type a phrase and watch a seascape take shape. Try changing one letter in *After the monsoon* to move the sun, scatter the birds and redraw the waves.

![After the monsoon in vermilion and indigo](preview.svg)

## Make a print

Download and open **index.html** in a browser. Everything runs offline in that one file.

- Enter a phrase or use the shuffle button.
- Adjust the swell, wave count and palette. Save the phrase and these three settings to reproduce the print.
- Choose **Save SVG print** for a scalable 5 × 4 image. The phrase itself stays out of the exported file.

## How it works

The normalized phrase seeds a repeatable stream of numbers that positions the sun, birds and ridges. Three overlapping sine and cosine waves shape each contour. The renderer paints filled paths from the horizon forward, so taller crests hide parts of the waves behind them.

## Check the generator

Run `node test.cjs` with Node.js 22 or later. The test uses a small stand-in for browser controls and checks the default print against the SVG above. Run `node test.cjs --preview` to refresh the sample after intentional artwork changes.
