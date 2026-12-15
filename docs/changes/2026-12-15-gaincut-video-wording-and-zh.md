# GainCut — video wording fix + video added to the ZH page

**Date:** 2026-12-15

## 1. The wording was wrong on the English page

Vincent: *"Four apps, or one photo. (should be Multiple Apps and Search. find a
better wording.. it's not exactly four app)"*

He is right, and the video's own narration says it: **"He can't find it on his
apps, or has to go to multiple sites."** The "4" is a graphic inside the skit
(`4 / apps tried / none of them had it`), not the general claim. The page was
quoting a number that belongs to one character's attempt.

| | Before | After |
|---|---|---|
| `<h3>` | Four apps, or one photo. | **Multiple apps and searching, or one photo.** |
| body | One takes four apps and ends in a shrug. | One sends you through **multiple apps and still comes up short**. |
| iframe `title` | GainCut teaser: Four apps, or one photo. | GainCut teaser: Any number of apps, or one photo. |

## 2. The ZH page had no video — added

Same Short (`xzU5OX2Zc14`), same layout as the English page: a new
`<section id="watch">` directly under the hero, before the stat row.

**Cantonese text** (not a translation of the English heading — written in 口語):

- `<h3>`: 開幾個 app 周圍搵，定係影一張相。
- body: 同一碟飯，兩種記法。一個要你喺幾個 app 之間搵來搵去，最後乜都搵唔到。另一個係影一張相 — 蛋白質、碳水、脂肪已經入咗。
- note: 記得開聲 — 有旁白。32 秒。字幕可以揀廣東話。

**The captions work because Vincent uploaded the `yue-HK` SRT to the Short.**
Measured on the live video: caption tracks are now `en | asr` **and**
`yue-HK` (廣東話（香港）). Before the upload there was only the English auto
track.

### ⚠️ The page cannot auto-select the Cantonese track

Vincent asked: *"can you also auto-trigger the translation captions in YouTube?"*

YouTube's embed API has **no caption-language parameter**:

| Parameter | What it does |
|---|---|
| `cc_load_policy=1` | forces captions **on**, but does not choose the language |
| `hl=zh-HK` | changes the **interface** language only |

So the page can show the video and the viewer taps CC → 廣東話. The note line
above tells them the track exists.

## Tests — 57 passed (EN 39 + ZH 18)

New on the ZH page (3):

1. the same Short is embedded, **under the hero (< 1800px) and before `#how`**
2. **the Short carries a `yue-HK` caption track** — asserted against the live
   watch page, because the track is what makes an English-narration video
   readable in Cantonese
3. the frame is 9:16 and not inside `.phone`

Position is the assertion that matters: the English block once sat **2,921px**
down the page and every presence check still passed. The video was invisible
and the suite was green.

## Files

- `gaincut/index.html` — heading, body, iframe title
- `gaincut/zh/index.html` — new `#watch` section (video block)
- `tests/gaincut-zh.spec.ts` — 3 new tests
- `tests/gaincut.spec.ts` — unchanged
