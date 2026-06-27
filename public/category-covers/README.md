Two ways to set each category card's background photo on the homepage.

## Option 1 (recommended): Cloudinary / any URL

Set it in `src/content/brand.json`, under `media.categoryCovers`,
keyed by category slug (the same slug as the folder name under
`public/products/`):

```json
"media": {
  "categoryCovers": {
    "fabric": "https://res.cloudinary.com/your-cloud/image/upload/fabric-cover.jpg",
    "shirts": "https://res.cloudinary.com/your-cloud/image/upload/shirts-cover.jpg"
  }
}
```

## Option 2 (local file, no URL needed)

Only used for a category if no URL is set above. Drop a photo in this
folder named after the slug:
```
fabric.jpg   (or .jpeg/.png/.webp)
shirts.jpg
```

## Neither set for a given category

That card just keeps the woven-pattern background — nothing breaks
while you're still sourcing photos.

Recommended: landscape, roughly 16:10, at least 1200px wide.
