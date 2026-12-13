# Portfolio media inventory

This report lists the media currently shipped by the site and which assets remain outstanding. Unreferenced media and unused source copies have been removed. Dimensions are the displayed pixel dimensions where browser metadata is available; sizes are MiB.

## Photographs

| File | Dimensions | Size | Public use / status |
|---|---:|---:|---|
| `public/images/hero/hero-main-desktop.jpg` | 2200 × 1467 | 0.49 | Hero background. No dedicated mobile crop is configured. |
| `public/images/about/about-portrait.jpg` | 853 × 1280 | 0.09 | About portrait. |
| `public/images/dance-styles/bollywood.jpeg` | 872 × 1052 | 0.56 | Bollywood Dance Styles image. |
| `public/images/dance-styles/western.jpeg` | 788 × 1084 | 0.43 | Western Dance Styles image. |
| `public/images/dance-styles/sami-classical.jpeg` | 772 × 1332 | 0.49 | Semi-Classical Dance Styles image. |
| `public/images/dance-styles/hiphop.jpeg` | 840 × 1060 | 0.37 | Hip-Hop Dance Styles image. |
| `public/images/dance-styles/wracking.jpeg` | 712 × 1312 | 0.56 | Waacking Dance Styles image. |
| `public/images/services/service-school-group-rehearsal.jpg` | 1028 × 592 | 0.07 | School Stage Performance Gallery item; retained but no longer used as the School service card image. |
| `public/images/college-events/college-event.jpeg` | 1600 × 1067 | 0.33 | College Event Gallery photo only. This is intentionally retained from the earlier Gallery request; it is not paired with the College Events video. |
| `public/images/celebrities/celebrity1.jpeg` | 3024 × 4032 | 1.34 | Moments in Motion — Celebrities category. |
| `public/images/celebrities/celebrity2.jpeg` | 4032 × 3024 | 2.36 | Moments in Motion — Celebrities category. |
| `public/images/celebrities/celebrity3.jpeg` | 4608 × 2080 | 4.28 | Moments in Motion — Celebrities category. |
| `public/images/celebrities/celebrity4.jpeg` | 2080 × 4608 | 2.53 | Moments in Motion — Celebrities category. |
| `public/images/celebrities/celebrity5.jpeg` | 1080 × 2404 | 1.59 | Moments in Motion — Celebrities category. |
| `public/images/celebrities/celebrity6.jpeg` | 1052 × 780 | 0.13 | Moments in Motion — Celebrities category. |
| `public/images/wedding/Wedding-choreograpgy-1.jpeg` | 1068 × 608 | 0.05 | Wedding Choreography Gallery photo. |
| `public/images/wedding/Wedding-choreograpgy-2.jpeg` | 1076 × 608 | 0.14 | Wedding Choreography Gallery photo. |
| `public/images/wedding/Wedding-choreograpgy-3.jpeg` | 1076 × 616 | 0.05 | Wedding Choreography Gallery photo. |
| `public/images/video-thumbnails/school-01.jpg` | 720 × 413 | 0.05 | School Choreography service-card poster. |
| `public/images/video-thumbnails/bollywood-dance-choreography.jpg` | 848 × 480 | 0.05 | Bollywood service video poster. |
| `public/images/video-thumbnails/live-show.jpg` | 1280 × 720 | 0.12 | Live Show service video poster. |
| `public/images/video-thumbnails/personal-class.jpg` | 848 × 480 | 0.04 | Personal Dance Classes service video poster. |
| `public/images/video-thumbnails/movie-music.jpg` | 1280 × 720 | 0.16 | Combined Movie/Music service video poster. |
| `public/images/video-thumbnails/zumba.jpg` | 720 × 1280 | 0.07 | Zumba service video poster. |
| `public/images/video-thumbnails/review-01.jpg` | 480 × 864 | 0.08 | Client Review 01 poster. |
| `public/images/video-thumbnails/review-02.jpg` | 720 × 1280 | 0.08 | Client Review 02 poster. |

Gallery images use a consistent 16:10 frame with `object-fit: cover`; the lightbox shows the photograph in its natural contained proportions.

## Videos

| File | Display dimensions / ratio | Codec | Size | Public use / status |
|---|---|---|---:|---|
| `public/videos/school/school-01.mp4` | 864 × 496, 1.742:1 landscape; 31 s | H.264 (`avc1`) | 5.45 | School Choreography service card; playback verified in Chromium. |
| `public/videos/bollywood/bollywood-dance-choreography.mp4` | 848 × 480, 1.767:1 landscape | HEVC (`hvc1`) | 7.35 | Bollywood service card. Playback did not start in Chromium; supply an H.264 MP4 export for reliable cross-browser playback. |
| `public/videos/live-show/Live-show.mp4` | 1280 × 720, 1.778:1 landscape; 36 s | H.264 (`avc1`) | 13.09 | Live Show service card; playback verified in Chromium. |
| `public/videos/personal-class/personal-class-h264.mp4` | 848 × 480, 1.767:1 landscape; 17 s | H.264 (`avc1`) | 2.36 | Personal Dance Classes service card; playback verified in Chromium. |
| `public/videos/movie-choreography/album-movie-choreography-h264.mp4` | 1280 × 720, 1.778:1 landscape; 6 s | H.264 (`avc1`) | 3.48 | Combined Movie/Music service card; playback verified in Chromium. |
| `public/videos/zumba/Zumba.mp4` | 720 × 1280, 0.563:1 portrait; 19 s | H.264 (`avc1`) | 5.78 | Zumba service card; playback verified in Chromium. |
| `public/videos/reviews/review-01.mp4` | 480 × 864, 0.556:1 portrait; 38 s | H.264 (`avc1`) | 5.90 | Client Review 01; playback verified in Chromium. |
| `public/videos/reviews/review-02.mp4` | 1080 × 1920, 0.563:1 portrait; 7 s displayed | H.264 (`avc1`); encoded 1920 × 1080 with rotation metadata | 15.96 | Client Review 02; playback verified in Chromium. Largest current video; consider an optimized web export. |

The site configures six choreography service videos: School, Bollywood, Live Show, Personal Dance Classes, Movie/Music, and Zumba. Two Client Review videos are also public. There is no Wedding choreography video. Videos use `preload="none"` so footage is fetched only after playback is requested.

## Remaining media

### Needed for reliable use

- **Bollywood video:** provide an H.264 (`avc1`) MP4 version of the existing choreography footage. The current HEVC file is kept unchanged, but it does not play in the Chromium validation browser.

### Photos to add when available

- A dedicated mobile Hero crop (the current desktop Hero is present).
- Portfolio: verified project photographs and details when that section is restored. No project image is currently configured.

All five Dance Styles now have their supplied photos configured. The School group photo, College Event photo, six celebrity photos, and three Wedding photos are also present and used. All six service cards currently use videos with their own posters. A Wedding service card is not currently configured; the supplied Wedding photos are used in Gallery.

### Optional optimization

- Reduce the 15.96 MiB Client Review 02 and 13.09 MiB Live Show exports while preserving their orientation and sound.
- Unused celebrity photos, superseded media copies, the unused Wedding thumbnail, the College Events video, and an unused source photograph were removed.

## Validation notes

- Image dimensions and file sizes were read from local media files.
- Video display dimensions, durations, and codecs were read from MP4 track metadata. Review 02's portrait display orientation comes from its rotation metadata.
- The production build and lint pass. Responsive checks at 320, 375, 768, and 1280 px found no horizontal overflow; active gallery images loaded, in-page navigation targets exist, and the mobile menu, gallery lightbox/filter, and empty-form validation were exercised.
- All seven H.264 videos started in Chromium. The Bollywood HEVC video did not start; provide a compatible H.264 export to resolve this remaining media issue.
- All eight video elements use `preload="none"` so footage is not fetched while the page is idle.
