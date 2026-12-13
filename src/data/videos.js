import { videoAssetManifest } from './videoAssetManifest'

/**
 * Use only supplied video files and verified details.
 * Do not add demo videos, speaker identities, quotes, or unverified credits.
 *
 * Choreography videos are served locally from the public/videos directory.
 */
export const videos = [
  ...videoAssetManifest.school.map((video) => ({
    ...video,
    category: 'School Choreography',
    localSrc: video.src,
    thumbnailAlt: video.thumbnailAlt,
    featured: video.displayOrder === 1,
  })),
]

export const testimonials = videoAssetManifest.reviews

export const videoCategories = [
  'School Choreography',
]

export const videoContent = {
  eyebrow: 'The Art of Movement',
  heading: 'Choreography in Motion',
  description: 'A school performance, shaped through movement and music.',
  emptyHeading: 'Choreography films will appear here.',
  emptyDescription: 'New choreography films will be featured here.',
}
