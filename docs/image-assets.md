# Image asset workflow

See [media-inventory.md](./media-inventory.md) for measured dimensions, codecs, file sizes, current usage, and playback notes.

Upload approved JPEG photographs directly into the matching folders under `public/images/`. The manifest supports both `.jpg` and `.jpeg` paths under `/images/`. No build-time image tooling is required.

Keep original camera files backed up separately. Use lowercase, hyphen-separated filenames and the `.jpg` extension. Preserve faces, hands, and full movement inside the crop-safe area. Write alt text from what is verified in the photograph; do not imply unverified identity, client, school, credit, or event.

## Asset manifest

| Asset | Path under `public/images/` | Recommended size and crop | Priority |
|---|---|---|---|
| Hero desktop | `hero/hero-main-desktop.jpg` | 2400 × 1350, 16:9 landscape; Anshi on the right, dark negative space on the left | Essential |
| Hero mobile | `hero/hero-main-mobile.jpg` | 1600 × 2000, 4:5 portrait; crop of the approved Hero capture, subject centered | Essential |
| About portrait | `about/about-portrait.jpg` | 1800 × 2400, 3:4 portrait | Essential |
| Bollywood | `dance-styles/bollywood.jpeg` | 872 × 1052, portrait; supplied performance image | Supplied; Dance Styles image. The service video uses its own frame poster. |
| Western | `dance-styles/western.jpeg` | 788 × 1084, portrait; supplied performance image | Supplied |
| Semi-Classical | `dance-styles/sami-classical.jpeg` | 772 × 1332, portrait; supplied performance image | Supplied |
| Hip-Hop | `dance-styles/hiphop.jpeg` | 840 × 1060, portrait; supplied performance image | Supplied |
| Waacking | `dance-styles/wracking.jpeg` | 712 × 1312, portrait; supplied performance image | Supplied |
| Wedding / Sangeet | `services/service-wedding-sangeet.jpg` | 2400 × 1800, 4:3 landscape; genuine choreography, permissions confirmed | Optional future service card; not currently configured |
| School / group rehearsal | `services/service-school-group-rehearsal.jpg` | Current image 1028 × 592; a larger source can be supplied if available | Supplied; Gallery |
| College event | `college-events/college-event.jpeg` | 1600 × 1067, 3:2 landscape; group photo from the supplied college event | Supplied; Gallery |
| Celebrity event photos 01–06 | `celebrities/celebrity1.jpeg` through `celebrity6.jpeg` | Supplied originals; dimensions and sizes are listed in [media-inventory.md](./media-inventory.md) | Supplied; Gallery — Celebrities |
| Wedding choreography | `wedding/Wedding-choreograpgy-1.jpeg` | 1068 × 608, landscape; couple on a decorated stage | Supplied; Gallery |
| Wedding choreography | `wedding/Wedding-choreograpgy-2.jpeg` | 1076 × 608, landscape; group performance | Supplied; Gallery |
| Wedding choreography | `wedding/Wedding-choreograpgy-3.jpeg` | 1076 × 616, landscape; couple performance | Supplied; Gallery |
| Live show | `services/service-live-show-stage.jpg` | 2400 × 1600, 3:2 landscape; performer and real stage context visible | Optional still; the service video and poster are supplied. |
| Personal class | `services/service-personal-dance-class.jpg` | 2400 × 1800, 4:3 landscape; genuine teaching interaction, participant permission | Optional still; the service video and poster are supplied. |
| Movie / Music production | `services/service-music-video-set.jpg` | 2400 × 1600, 3:2 landscape; genuine production/rehearsal context | Optional still; the combined service video and poster are supplied. |
| Zumba class | `services/service-zumba-class.jpg` | 2400 × 1600, 3:2 landscape; genuine group fitness session | Optional still; the service video and poster are supplied. |
| Portfolio entry 01 | `portfolio/portfolio-01.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 02 | `portfolio/portfolio-02.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 03 | `portfolio/portfolio-03.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| Portfolio entry 04 | `portfolio/portfolio-04.jpg` | 2400 × 1800, 4:3; only verified work | Optional |
| School video poster | `video-thumbnails/school-01.jpg` | 720 × 413; frame from the actual video | Supplied; service card |
| Bollywood video poster | `video-thumbnails/bollywood-dance-choreography.jpg` | 848 × 480; frame from the actual video | Supplied; service card |
| Live show video poster | `video-thumbnails/live-show.jpg` | 1280 × 720, 16:9; frame from the actual video | Supplied; service card |
| Personal class video poster | `video-thumbnails/personal-class.jpg` | 848 × 480; frame from the actual video | Supplied; service card |
| Movie / Music video poster | `video-thumbnails/movie-music.jpg` | 1280 × 720, 16:9; frame from the actual video | Supplied; combined service card |
| Zumba video poster | `video-thumbnails/zumba.jpg` | 720 × 1280, 9:16; frame from the actual video | Supplied; service card |
| Semi-Classical video thumbnail | `video-thumbnails/video-semi-classical-thumbnail.jpg` | 1280 × 720, 16:9; frame from the actual video | Add with real video |

The manifest is maintained in `src/data/imageAssetManifest.js`. It supplies the public JPG/JPEG paths used by Hero, About, Services, Dance Styles, Gallery, and video thumbnails. Images use native lazy loading by default; only the above-the-fold Hero requests eager loading and high fetch priority. Video elements use `preload="none"` so footage is fetched when the viewer chooses to play it. A mobile Hero image can be configured at viewport widths up to 767 px; until one is supplied, the desktop image is used.

## Practical delivery guidance

- Supply normal `.jpg` files directly; no format conversion is required.
- Dimensions above are recommended source/export sizes, not strict validation limits.
- Prefer high-quality JPEG exports with restrained compression. As initial targets, aim for Hero desktop below about 700 KB, mobile Hero below about 500 KB, other photographs below about 450 KB, and thumbnails below about 250 KB. Check visual quality before reducing further.
- Hero, About, and all five Dance Styles photos are supplied. Optional service-context stills can make the experience richer; service cards currently use their supplied choreography videos.
- Portfolio and Gallery should only reference real, approved photographs. The Portfolio section is currently not rendered and has no project data; add verified images and details when it is restored.
- Service video posters are selected frames from their matching videos. The School poster is used in its service card. The unused College Events MP4 was removed. Use genuine, relevant images for future video thumbnails; do not create synthetic project imagery.
