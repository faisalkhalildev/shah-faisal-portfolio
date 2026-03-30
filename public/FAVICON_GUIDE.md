# Favicon Generation Guide

## Required Favicon Files

For complete browser support, generate the following favicon files:

### 1. **favicon.ico** (Traditional)
- **Location:** `public/favicon.ico`
- **Sizes:** 16x16, 32x32 (multi-size .ico file)
- **Tool:** https://realfavicongenerator.net/

### 2. **Modern Icons**
- `public/icon-192x192.png` - Android Chrome, PWA
- `public/icon-512x512.png` - Android Chrome, PWA

### 3. **Apple Touch Icons**
- `public/apple-touch-icon.png` - 180x180px (iPhone/iPad)

### 4. **Social Sharing Images**
- `public/opengraph-image.png` - 1200x630px (Facebook, LinkedIn)
- `public/twitter-image.png` - 1200x630px (Twitter cards)

### 5. **Browserconfig** (Windows tiles)
- `public/browserconfig.xml`
- `public/mstile-150x150.png`

## Quick Generation

### Option 1: RealFaviconGenerator (Recommended)
1. Visit https://realfavicongenerator.net/
2. Upload your logo (512x512px minimum)
3. Configure for all platforms
4. Download package
5. Copy files to `public/` folder

### Option 2: Manual with Image Editor
1. Create 512x512px PNG logo
2. Resize to required dimensions
3. Save with proper names

### Option 3: Use Existing Icon
If you already have `icon.svg`, convert it:
```bash
# Using ImageMagick
convert -density 300 -background none public/icon.svg -define icon:auto-resize=256,128,96,64,48,32,16 public/favicon.ico
convert -resize 192x192 public/icon.svg public/icon-192x192.png
convert -resize 512x512 public/icon.svg public/icon-512x512.png
convert -resize 180x180 public/icon.svg public/apple-touch-icon.png
convert -resize 1200x630 public/icon.svg public/opengraph-image.png
```

## Current Status

✅ `public/apple-icon.png` - Apple touch icon (exists)
✅ `public/icon.svg` - SVG favicon
✅ `public/icon-light-32x32.png` - Light theme icon
✅ `public/icon-dark-32x32.png` - Dark theme icon

❌ `public/favicon.ico` - Traditional favicon (MISSING)
❌ `public/icon-192x192.png` - Android icon (MISSING)
❌ `public/icon-512x512.png` - Android icon (MISSING)
❌ `public/apple-touch-icon.png` - Apple touch icon 180x180 (MISSING)
❌ `public/opengraph-image.png` - Social sharing (MISSING)
❌ `public/twitter-image.png` - Twitter cards (MISSING)
❌ `public/browserconfig.xml` - Windows tiles (MISSING)

## After Generating

Update `app/layout.tsx` metadata.icons if you add new icons.
