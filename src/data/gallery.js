/**
 * Add approved photographs and verified details here when supplied.
 * Do not add placeholder records, unverified locations, years, or credits.
 *
 * Each entry supports: id, title, category, description, image, imageAlt,
 * displayOrder, and optional verified year and location.
 */
import { imageAssetManifest } from './imageAssetManifest'

export const gallery = [
  {
    id: 'school-stage-performance',
    title: 'School Stage Performance',
    category: 'Performances',
    description: 'Students perform together on a lit stage.',
    image: imageAssetManifest.gallery.schoolStagePerformance,
    imageAlt: 'Students in school uniforms performing on a lit stage',
    displayOrder: 1,
  },
  {
    id: 'college-event',
    title: 'College Event',
    category: 'College Events',
    description: 'Students and staff gathered at a college event.',
    image: imageAssetManifest.gallery.collegeEvent,
    imageAlt: 'Students and staff gathered for a college event',
    displayOrder: 2,
  },
  {
    id: 'wedding-choreography-01',
    title: 'Wedding Choreography 01',
    category: 'Weddings',
    description: 'Bride and groom dancing on a decorated stage.',
    image: imageAssetManifest.wedding.first,
    imageAlt: 'Bride and groom dancing on a decorated wedding stage',
    displayOrder: 3,
  },
  {
    id: 'wedding-choreography-02',
    title: 'Wedding Choreography 02',
    category: 'Weddings',
    description: 'A group performs wedding choreography on stage.',
    image: imageAssetManifest.wedding.second,
    imageAlt: 'A group of women performing wedding choreography on stage',
    displayOrder: 4,
  },
  {
    id: 'wedding-choreography-03',
    title: 'Wedding Choreography 03',
    category: 'Weddings',
    description: 'Bride and groom dance during a wedding performance.',
    image: imageAssetManifest.wedding.third,
    imageAlt: 'Bride and groom dancing during a wedding performance',
    displayOrder: 5,
  },
  {
    id: 'celebrity-photo-01',
    title: 'Celebrity Photograph 01',
    category: 'Celebrities',
    description: 'Four women pose together at an indoor venue.',
    image: imageAssetManifest.gallery.celebrities[0],
    imageAlt: 'Four women posing together at an indoor event.',
    displayOrder: 6,
  },
  {
    id: 'celebrity-photo-02',
    title: 'Celebrity Photograph 02',
    category: 'Celebrities',
    description: 'Performers and guests pose together on a decorated stage.',
    image: imageAssetManifest.gallery.celebrities[1],
    imageAlt: 'Performers and guests posing together on a decorated stage.',
    displayOrder: 7,
  },
  {
    id: 'celebrity-photo-03',
    title: 'Celebrity Photograph 03',
    category: 'Celebrities',
    description: 'Guests pose together at an outdoor evening event.',
    image: imageAssetManifest.gallery.celebrities[2],
    imageAlt: 'Guests posing together at an outdoor evening event.',
    displayOrder: 8,
  },
  {
    id: 'celebrity-photo-04',
    title: 'Celebrity Photograph 04',
    category: 'Celebrities',
    description: 'Two women pose together at an indoor venue.',
    image: imageAssetManifest.gallery.celebrities[3],
    imageAlt: 'Two women posing together at an indoor venue.',
    displayOrder: 9,
  },
  {
    id: 'celebrity-photo-05',
    title: 'Celebrity Photograph 05',
    category: 'Celebrities',
    description: 'A group of dancers pose together in a studio.',
    image: imageAssetManifest.gallery.celebrities[4],
    imageAlt: 'A group of dancers posing together in a studio.',
    displayOrder: 10,
  },
  {
    id: 'celebrity-photo-06',
    title: 'Celebrity Photograph 06',
    category: 'Celebrities',
    description: 'Performers take a selfie together at an outdoor event.',
    image: imageAssetManifest.gallery.celebrities[5],
    imageAlt: 'Performers taking a selfie together at an outdoor event.',
    displayOrder: 11,
  },
]

export const galleryCategories = [
  'Performances',
  'Choreography',
  'Portraits',
  'Behind the Scenes',
  'College Events',
  'Celebrities',
  'Weddings',
]

export const galleryContent = {
  eyebrow: 'Behind the Movement',
  heading: 'Moments in Motion',
  description:
    'A collection of expressions, performances and moments that capture the beauty of dance.',
  emptyHeading: 'The beauty is in the moments.',
  emptyDescription:
    'Performance photographs, creative portraits and behind-the-scenes moments will be featured here.',
}
