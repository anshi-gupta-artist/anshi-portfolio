# Final image acquisition checklist

This checklist covers the current JPG/JPEG manifest and rendered sections. Upload approved JPEG files directly into the listed folders under `public/images/`; the website reads them at `/images/...jpg` or `/images/...jpeg`. Keep original camera files backed up separately.

See [media-inventory.md](./media-inventory.md) for measured dimensions, codecs, file sizes, current usage, and playback notes.

## Current supplied media

- Hero desktop and About portrait photographs are configured.
- All five Dance Styles photographs are supplied and configured. Superseded Semi-Classical and Waacking duplicates have been removed; the current images are `sami-classical.jpeg` and `wracking.jpeg`.
- The Bollywood Dance Styles card has its supplied portrait photo. No separate Portfolio project photo is currently configured.
- The college event photograph appears in the Gallery. The unused College Events video file was removed.
- All six supplied celebrity photographs appear in the Gallery under the Celebrities filter.
- Three wedding choreography photographs are in the Gallery.
- The School and Bollywood videos appear on their service cards; two client review videos appear in Client Reviews. The Video Showcase section is not currently rendered.
- The Bollywood video is HEVC (`hvc1`) and did not load in the Chromium browser used for validation. A broadly compatible H.264 (`avc1`) version is still needed for reliable playback in browsers without HEVC support.
- No Wedding choreography video is configured or present.

## Required photographs

“Unique photograph” counts a distinct camera capture, not a crop/export. The desktop and mobile Hero files are two JPG crops/exports from the same Hero photograph unless separate framing is explicitly desired.

| No. | Exact filename and destination | Website section | Priority | Recommended dimensions and ratio | Photograph, composition, and framing | Mobile crop / reuse |
|---:|---|---|---|---|---|---|
| 1 | `public/images/hero/hero-main-desktop.jpg` | Hero, desktop/tablet | **Essential** | 2400 × 1350 px, 16:9 landscape | A polished, expressive image of Anshi as the clear solo focal subject, captured in a strong, readable dance pose or movement. Position her on the **right half**, leaving generous clean, dark negative space on the **left** for the large title, introduction, and CTAs. Use a simple dark studio/stage background, controlled cinematic key light on the face/body, and subtle edge light to separate her from the background. Keep face, hands, and movement within the frame. Avoid bright clutter or other people behind the text. | Use the same approved capture for the mobile crop if it can be reframed without cutting the pose. Do not reuse the existing group image for this Hero. |
| 2 | `public/images/hero/hero-main-mobile.jpg` | Hero, screens ≤767 px | **Essential file/crop**; same essential photograph as No. 1 | 1600 × 2000 px, 4:5 portrait | A separately composed portrait crop/export from the approved Hero capture, prioritizing Anshi’s face and recognizable movement. Frame vertically with safe space around the body/arms; keep the subject near the center so the portrait `object-fit: cover` composition holds across phone sizes. | Separate mobile **crop/export required**; a separate photo shoot is not required if the source framing supports it. The responsive `<picture>` falls back to the desktop JPG if this file is absent or fails. |
| 3 | `public/images/about/about-portrait.jpg` | About | **Essential** | 1800 × 2400 px, 3:4 portrait | A warm, confident, professional portrait of Anshi, chest- or waist-up, with a calm natural expression. Keep her face clear and well lit; use an uncluttered, dark or neutral background and soft directional light consistent with the editorial design. Avoid props or styling that suggest unverified credentials. | No separate mobile file required. The section uses a portrait frame; place the face in the upper-middle safe area. |

## Supplied Dance Styles photographs and optional service photographs

The five supplied Dance Styles photos are configured. Service cards currently use their choreography videos; the optional stills below would be separate contextual photos, not replacements for the videos.

| No. | Exact filename and destination | Website section | Priority | Recommended dimensions and ratio | Photograph, composition, and framing | Mobile crop / reuse |
|---:|---|---|---|---|---|---|
| 4 | `public/images/dance-styles/bollywood.jpeg` | Dance Styles — Bollywood | Supplied | 872 × 1052 px, portrait | The supplied photo shows a solo dancer in a red-and-black costume performing a Bollywood pose. | The card uses a portrait crop. A separate Portfolio photo can be added later if it represents verified work. |
| 5 | `public/images/dance-styles/western.jpeg` | Dance Styles — Western | Supplied | 788 × 1084 px, portrait | The supplied photo shows a dancer in red holding an extended pose. | No separate mobile crop is configured. |
| 6 | `public/images/dance-styles/sami-classical.jpeg` | Dance Styles — Semi-Classical | Supplied | 772 × 1332 px, portrait | The supplied photo shows a dancer in black and red holding a semi-classical-inspired pose. | No separate mobile crop is configured. |
| 7 | `public/images/dance-styles/hiphop.jpeg` | Dance Styles — Hip-Hop | Supplied | 840 × 1060 px, portrait | The supplied photo shows a dancer holding a grounded Hip-Hop pose on stage. | No separate mobile crop is configured. |
| 8 | `public/images/dance-styles/wracking.jpeg` | Dance Styles — Waacking | Supplied | 712 × 1312 px, portrait | The supplied photo shows a dancer in black and white performing an expressive arm pose. | No separate mobile crop is configured. |
| 9 | `public/images/services/service-wedding-sangeet.jpg` | Future Services — Wedding Choreography | Optional; no Wedding service card is configured | 2400 × 1800 px, 4:3 landscape | A genuine Sangeet/wedding choreography rehearsal or performance. Show a readable couple or group movement; photograph the dance rather than event décor. Identify Anshi’s role only if confirmed, and obtain permissions for identifiable participants. | No separate mobile file; keep the main people and movement centered for card crops. May also appear in Gallery if its context is verified. |
| 10 | `public/images/services/service-school-group-rehearsal.jpg` | Gallery — School Stage Performance | Supplied | 2400 × 1800 px recommended; current image is 1028 × 592 px | A genuine student-group performance in a school context. Show formation and coordinated movement; include Anshi only if she was actually present. Obtain organizer and participant permissions; if identifiable subjects are minors, obtain appropriate guardian permissions. | No separate mobile file; use a wide, centered formation. Used in Gallery with an accurate caption. |
| 11 | `public/images/services/service-live-show-stage.jpg` | Services — Live Show Choreography | Optional still; video supplied | 2400 × 1600 px, 3:2 landscape | A real stage performance with a clearly readable dancer or group and enough of the stage to establish performance context. Expose for faces and movement rather than lighting effects alone. Do not present generic stage imagery as Anshi’s work. | No separate mobile file; keep the principal subject near center for the card crop. |
| 12 | `public/images/services/service-personal-dance-class.jpg` | Services — Personal Dance Classes | Optional still; video supplied | 2400 × 1800 px, 4:3 landscape | A candid, genuine teaching moment: Anshi demonstrating or guiding movement with a consenting student/participant. Keep both instructor and learner visible in a real practice setting; do not imply a testimonial or client relationship beyond what is confirmed. | No separate mobile file; center both people. May be reused in Gallery as behind-the-scenes only if accurately captioned and permitted. |
| 13 | `public/images/services/service-music-video-set.jpg` | Services — Movie/Music Choreography | Optional still; video supplied | 2400 × 1600 px, 3:2 landscape | A genuine choreography rehearsal or production moment for music/video/film-song work. Show movement and a camera/set only if one was actually present. Do not add a title, production credit, or claim unless verified. | One image serves the combined service card. No separate mobile crop; keep the action central. |
| 14 | `public/images/services/service-zumba-class.jpg` | Services — Zumba | Optional still; video supplied | 2400 × 1600 px, 3:2 landscape | A genuine Zumba group session with energetic movement visible. Obtain appropriate participant permissions and avoid implying credentials or health outcomes not confirmed. | No separate mobile file; keep the group centered for the card crop. |

## Conditional portfolio and gallery photographs

The Gallery now contains the supplied school performance, college event, and three wedding photographs. Portfolio is not currently rendered and has no project data or image. Add a verified image and details when that section is restored.

| No. | Exact filename and destination | Section | Priority | Recommended dimensions and ratio | Use and reuse |
|---:|---|---|---|---|---|
| 14 | `public/images/portfolio/portfolio-01.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | First real project image; may reuse an existing service/style photograph if it genuinely depicts that same work and is not misleading. |
| 15 | `public/images/portfolio/portfolio-02.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Second real project image; same verification and reuse rules. |
| 16 | `public/images/portfolio/portfolio-03.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Third real project image; same verification and reuse rules. |
| 17 | `public/images/portfolio/portfolio-04.jpg` | Portfolio | Optional, only with verified work | 2400 × 1800 px, 4:3 | Fourth real project image; same verification and reuse rules. |
| 18 | `public/images/video-thumbnails/video-bollywood-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A sharp frame selected from the actual Bollywood video; no fabricated title/credit overlay. |
| 19 | `public/images/video-thumbnails/video-wedding-sangeet-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A frame from actual Sangeet footage with movement/group formation visible and permissions confirmed. |
| 20 | `public/images/video-thumbnails/video-semi-classical-thumbnail.jpg` | Video Showcase | Optional; only with a real video entry | 1280 × 720 px, 16:9 | A frame from actual semi-classical footage with hands and movement readable. |

Service-card videos and review videos use `preload="none"`; footage is not preloaded while the page is idle. Video Showcase is not currently rendered and can be restored later.

The Gallery has no fixed image-file manifest: it consumes approved image paths from its data entries. Reuse suitable images from the checklist rather than arranging a second set solely for Gallery. Add a dedicated Gallery photograph only if it contributes a distinct, real moment not already represented.

## Folder structure and upload order

```text
public/images/
  hero/
    hero-main-desktop.jpg
    hero-main-mobile.jpg
  about/
    about-portrait.jpg
  dance-styles/
    bollywood.jpeg
    western.jpeg
    sami-classical.jpeg
    hiphop.jpeg
    wracking.jpeg
  services/
    service-wedding-sangeet.jpg
    service-school-group-rehearsal.jpg
    service-live-show-stage.jpg
    service-personal-dance-class.jpg
    service-music-video-set.jpg
  portfolio/
    portfolio-01.jpg
    portfolio-02.jpg
    portfolio-03.jpg
    portfolio-04.jpg
  video-thumbnails/
    video-bollywood-thumbnail.jpg
    video-wedding-sangeet-thumbnail.jpg
    video-semi-classical-thumbnail.jpg
```

Upload in this order:

1. `hero-main-desktop.jpg`, then its `hero-main-mobile.jpg` crop.
2. `about-portrait.jpg`.
3. Optional service-context images: school group, live show, personal class, then music/film. The five Dance Styles images are already supplied.
4. Add a Wedding/Sangeet service photo only if a Wedding service card is configured.
5. Add Portfolio photos only with actual, approved work and verified details.
6. Add video thumbnail stills only alongside real video entries.

Deliver ordinary JPG/JPEG directly. The dimension guidance is a target, not a requirement to upscale. Use high-quality JPEG compression that preserves visible detail; check file sizes and visual quality together. Keep faces, hands, and movement inside the crop-safe area. Alt text must describe only verified content; confirm subject identity, event context, and permissions before naming Anshi, participants, clients, or venues.

## Totals and current status

- **Configured unique photographs:** 18 in currently rendered sections (Hero, About, five Dance Styles, school stage, college event, six celebrity photos, and three wedding photographs).
- **Thumbnail images:** 8 posters are used by videos (six service videos and two client reviews).
- **Publicly configured video files:** 8 (six service videos and two client reviews); no Wedding choreography video is present.
- **Missing Dance Styles photographs:** None.
- **Optional service photographs:** Separate stills for Live Show, Personal Dance Classes, Movie/Music, and Zumba; the configured service cards already use their supplied videos.
- **Optional:** A dedicated mobile Hero crop and future verified Portfolio photographs.

