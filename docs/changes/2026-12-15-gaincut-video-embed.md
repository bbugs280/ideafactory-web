# 2026-12-15 — GainCut product page: the episode video, embedded natively

## Why

Vincent asked whether to add the YouTube and Instagram accounts to the product page.
**Measured before answering** (curl on `ideafactory.one/gaincut/`):

```
instagram.com links   0
youtube.com links     0
<video>/<iframe>/mp4  0
outbound links        App Store (x3, UTM'd) + the page's own /zh/
```

The page had zero social links and zero video. The recommendation was **not** to add
channel links:

| Link | Value flow |
|---|---|
| page -> IG profile (6 followers) | sends a decided visitor to a weaker destination |
| page -> YT channel (5 subs) | same |
| **video embedded on the page** | value stays where the buyer already is |

Vincent chose **A — embed natively**. A link-out would drain a visitor who is already
looking at GainCut; the embed plays for every visitor with no login, no algorithm and
no follower test.

## What changed

**New files**

```
assets/video/gaincut-ep1.mp4              1.97 MB  720x1280, h264 crf 26, +faststart
assets/images/gaincut/shots/ep1-poster.jpg  99 KB  frame @16.6s
```

The source deliverable was 9.88 MB at 1080x1920 — too heavy for a product page. The web
copy is **5x smaller**. The QR end card was re-verified AFTER the downscale: it still
decodes at 720p (`zbarimg` -> `https://ideafactory.one/gaincut` at 29.0 / 30.5 / 31.5s).

⚠️ **The poster frame matters.** The first cut used 16.2s, where the phone screen is
**blank black**. 16.6s shows the phone with the dish preview on screen — the actual
"snap" moment. Fixed before shipping.

**`gaincut/index.html`** — new `.video-block` inside the existing `#how` section
(after the three mechanism steps, before the target-math feature block):

```html
<video controls preload="none" playsinline width="720" height="1280"
       poster="../assets/images/gaincut/shots/ep1-poster.jpg">
  <source src="../assets/video/gaincut-ep1.mp4" type="video/mp4">
```

- **No autoplay.** The clip is narrated; a silent autoplay reads as broken.
- **`preload="none"`** — 1.97 MB must not compete with the hero image on first paint.
- `playsinline` so iOS does not hijack fullscreen.

**`assets/css/product-pages.css`** — `.video-block` / `.video-frame` / `.video-text`.

⚠️ `.video-frame` is sized by `aspect-ratio: 9 / 16` — the video's **own** aspect. It must
never go in `.phone` (aspect 0.46), which would letterbox it into a strip. That is the
same class of defect the page's existing aspect-ratio guard was written for.

## Regression tests — `tests/gaincut.spec.ts`, 4 new

1. the `video` element exists, has `controls`, has **no** `autoplay`, a `source` src and
   a `poster`
2. **the mp4 and the poster are actually served** — 200 + a real byte length (catches
   "committed the HTML, forgot the asset")
3. **the video decodes in a browser** — waits for `loadedmetadata` and asserts
   `readyState > 0`, `error === 0`, `duration > 20`. Presence alone is not proof: a path
   typo still renders a `<video>` box showing the poster.
4. the frame is **9:16** and is **not inside `.phone`**

Run: `npx playwright test tests/gaincut.spec.ts` -> **37 passed**.

⚠️ First run failed 37/37 with
`Executable doesn't exist at .../chromium_headless_shell-1234` — the Playwright browser
binary was simply not installed in this environment, not a code fault. Fixed with
`npx playwright install chromium`.

## UPDATED same day — swapped to a YouTube iframe

Vincent: **"embed the YT ones to max the traffic and save space on site."**
Both halves are right, and the native-mp4 version was the weaker choice:

- the iframe weighs ~0 (the native mp4 was 1.97 MB)
- **a visitor who presses play becomes a VIEW on the Short** — the thing a
  5-subscriber channel needs most. A native mp4 plays for them and gives
  YouTube no credit.
- one source of truth instead of a second copy of the clip

`gaincut/index.html` now carries:

```html
<iframe src="https://www.youtube-nocookie.com/embed/xzU5OX2Zc14"
        loading="lazy" ... allowfullscreen></iframe>
<noscript><a href="https://www.youtube.com/shorts/xzU5OX2Zc14">Watch on YouTube</a></noscript>
```

- `youtube-nocookie.com` — fewer cookies on a page asking for an install
- **no `autoplay`** in the src or the `allow` attribute: the clip is narrated
- `<noscript>` link for anyone with the embed blocked
- ⚠️ a Shorts id is NOT interchangeable with `watch?v=` — use `/embed/<id>`

`assets/video/gaincut-ep1.mp4` and `ep1-poster.jpg` **deleted** — unused after
the swap (that was the "save space" part).

Tests rewritten (5): iframe replaces `<video>`, no autoplay, **the embed URL is
reachable and does not say "video unavailable"** (a wrong id still renders a
working iframe — the page looks fine and the video is gone), the noscript
fallback, and the 9:16 frame rule.

⚠️ Measured: with JS enabled the browser does not parse `<noscript>` children
into the DOM, so `locator('noscript a')` resolves to **0 elements**. The
fallback must be asserted against the raw HTML.

Run: `npx playwright test tests/gaincut.spec.ts` -> **38 passed**.

## Not done

Nothing deployed, by design.
