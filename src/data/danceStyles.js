import { imageAssetManifest } from './imageAssetManifest'

/**
 * Dance styles showcased in Anshi Gupta's portfolio.
 * Stable IDs are used for future portfolio section filtering.
 * Update image paths when real photographs are available.
 */
export const danceStyles = [
  {
    id: 'bollywood',
    number: '01',
    title: 'Bollywood',
    subtitle: 'Rhythm. Expression. Energy.',
    description:
      'Colourful, expressive choreography inspired by the energy of Bollywood music, storytelling and performance.',
    image: imageAssetManifest.danceStyles.bollywood,
    imageAlt: 'Dancer in a red-and-black costume performing a Bollywood dance pose',
    displayOrder: 1,
  },
  {
    id: 'western',
    number: '02',
    title: 'Western',
    subtitle: 'Freedom. Flow. Expression.',
    description:
      'Contemporary movement and modern dance expression shaped by rhythm, creativity and individual style.',
    image: imageAssetManifest.danceStyles.western,
    imageAlt: 'Dancer in a red outfit holding an extended contemporary dance pose',
    displayOrder: 2,
  },
  {
    id: 'semi-classical',
    number: '03',
    title: 'Semi-Classical',
    subtitle: 'Grace. Tradition. Expression.',
    description:
      'An expressive blend of classical-inspired movement and contemporary presentation, celebrating grace, rhythm and storytelling.',
    image: imageAssetManifest.danceStyles.semiClassical,
    imageAlt: 'Dancer in a black and red outfit holding a semi-classical-inspired pose',
    displayOrder: 3,
  },
  {
    id: 'hip-hop',
    number: '04',
    title: 'Hip-Hop',
    subtitle: 'Beat. Attitude. Power.',
    description:
      'High-energy movement shaped by rhythm, individuality, confidence and musical expression.',
    image: imageAssetManifest.danceStyles.hipHop,
    imageAlt: 'Dancer in black holding a strong Hip-Hop pose on stage',
    displayOrder: 4,
  },
  {
    id: 'waacking',
    number: '05',
    title: 'Waacking',
    subtitle: 'Arm Movements. Musicality. Expression.',
    description:
      'An expressive dance style centred around dynamic arm movements, musical interpretation, confidence and individuality.',
    image: imageAssetManifest.danceStyles.waacking,
    imageAlt: 'Dancer in black and white performing an expressive Waacking-style arm pose',
    displayOrder: 5,
  },
]
