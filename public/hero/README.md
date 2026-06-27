There are two ways to set the homepage hero background — pick whichever
fits how you're hosting images.

## Option 1 (recommended): Cloudinary / any URL

Set it in `src/content/brand.json`, under `media`:

```json
"media": {
  "heroVideoUrl": "https://res.cloudinary.com/your-cloud/video/upload/loom.mp4",
  "heroImageUrl": "https://res.cloudinary.com/your-cloud/image/upload/loom.jpg"
}
```

`heroVideoUrl` wins if both are set. Works with any image/video URL,
not just Cloudinary — but Cloudinary's free tier is a good fit if you
don't already have somewhere to host these.

## Option 2 (local file, no URL needed)

Only used if neither URL above is set. Drop a file in this folder:
```
hero-video.mp4   (or .webm)
hero-image.jpg   (or .jpeg/.png/.webp)
```
Video takes priority over image. Good for a quick local test before
you've uploaded anything anywhere.

## Neither set

Falls back to a generated woven-pattern background — nothing breaks
while you're still sourcing real photos/video.

Recommended footage: landscape orientation, photo at least 1600px
wide; video a short loop (5-15s), kept to a few MB so it loads fast.
A photo of your father weaving fits exactly what this section is for.
