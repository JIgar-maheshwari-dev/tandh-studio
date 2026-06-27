Two ways to set your brand logo.

## Option 1 (recommended): Cloudinary / any URL

Set it in `src/content/brand.json`, under `media.logoUrl`:

```json
"media": {
  "logoUrl": "https://res.cloudinary.com/your-cloud/image/upload/logo.svg"
}
```
Used everywhere the <Logo /> component appears (header, mobile menu).

## Option 2 (local file, no URL needed)

Only used if `logoUrl` above is blank. Replace `logo.svg` in this
folder with your own mark (square, works well at small sizes — SVG or
PNG both fine).

## Favicon — separate from this

The browser tab icon at `src/app/favicon.ico` is generated separately
from whichever logo you're using above and needs to be regenerated on
its own from the same mark (ask for help regenerating it from a new
logo file if needed).
