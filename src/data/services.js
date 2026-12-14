import { videoAssetManifest } from './videoAssetManifest'

/**
 * Choreography services offered by Anshi Gupta.
 * Update image paths when real photographs are available.
 * Do NOT add event management, decoration or party planning services.
 */
export const services = [
  {
    id: 'school-choreography',
    number: '01',
    title: 'School Choreography',
    description:
      'Creative choreography for school performances, bringing students together through music, coordination and expressive movement.',
    details: [
      'Student group choreography',
      'School and college annual functions',
      'Theme-based dance sequences',
      'Individual and group routines',
      'Stage performance preparation',
    ],
    videoSrc: videoAssetManifest.school[0].src,
    videoPoster: videoAssetManifest.school[0].thumbnail,
    category: 'School',
    displayOrder: 1,
  },
  {
    id: 'bollywood-choreography',
    number: '02',
    title: 'Bollywood Dance Choreography',
    description:
      'Expressive and energetic Bollywood choreography designed around music, rhythm, personality and performance.',
    details: [
      'Bollywood dance routines',
      'Group choreography',
      'Individual performances',
      'Song-based choreography',
      'Stage-ready dance sequences',
    ],
    videoSrc: videoAssetManifest.bollywood[0].src,
    videoPoster: videoAssetManifest.bollywood[0].thumbnail,
    category: 'Bollywood',
    displayOrder: 2,
  },
  {
    id: 'live-show-choreography',
    number: '03',
    title: 'Live Show Choreography',
    description:
      'Dynamic choreography for live performances, stage productions and entertainment shows.',
    details: [
      'Stage choreography',
      'Group dance performances',
      'Performance sequences',
      'Music-based movement',
      'Stage presentation preparation',
    ],
    videoSrc: videoAssetManifest.liveShow[0].src,
    videoPoster: videoAssetManifest.liveShow[0].thumbnail,
    category: 'Live Show',
    displayOrder: 3,
  },
  {
    id: 'personal-dance-classes',
    number: '04',
    title: 'Regular & Private Dance Classes',
    description:
      'Regular dance classes and private one-to-one dance lessons for learning movement, expression and confidence in Bhopal.',
    details: [
      'Regular dance classes',
      'Private one-to-one lessons',
      'Personal learning goals',
      'Bollywood dance learning',
      'Song-based practice',
    ],
    videoSrc: videoAssetManifest.personalClass[0].src,
    videoPoster: videoAssetManifest.personalClass[0].thumbnail,
    category: 'Dance Classes',
    displayOrder: 4,
  },
  {
    id: 'movie-music-choreography',
    number: '05',
    title: 'Movie/Music Choreography',
    description:
      'Creative choreography for movie songs, music albums and videos, bringing visual rhythm and expression to every performance.',
    details: [
      'Music album choreography',
      'Movie song choreography',
      'Artist performance sequences',
      'Camera-aware movement',
      'Cinematic dance sequences',
    ],
    videoSrc: videoAssetManifest.movieMusic[0].src,
    videoPoster: videoAssetManifest.movieMusic[0].thumbnail,
    category: 'Movie / Music',
    displayOrder: 5,
  },
  {
    id: 'zumba',
    number: '06',
    title: 'Zumba',
    description:
      'Energetic Zumba sessions combining upbeat music, dance and fitness in a lively group setting.',
    details: [
      'Dance-fitness routines',
      'Music-led movement',
      'Group exercise sessions',
      'Energetic cardio choreography',
    ],
    videoSrc: videoAssetManifest.zumba[0].src,
    videoPoster: videoAssetManifest.zumba[0].thumbnail,
    category: 'Fitness',
    displayOrder: 6,
  },
]
