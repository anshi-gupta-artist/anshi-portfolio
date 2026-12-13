import { imageAssetManifest } from './imageAssetManifest'

const videoPath = (path) => `/videos/${path}`

export const videoAssetManifest = {
  school: [
    {
      id: 'school-01',
      src: videoPath('school/school-01.mp4'),
      title: 'School Choreography',
      description: 'School choreography performance.',
      thumbnail: imageAssetManifest.videoThumbnails.school,
      thumbnailAlt: 'Frame from the school choreography video',
      displayOrder: 1,
    },
  ],
  bollywood: [
    {
      id: 'bollywood-01',
      src: videoPath('bollywood/bollywood-dance-choreography.mp4'),
      title: 'Bollywood Dance Choreography',
      description: 'Bollywood dance choreography performance.',
      thumbnail: imageAssetManifest.videoThumbnails.bollywood,
      thumbnailAlt: 'A group of dancers rehearsing in a studio',
      displayOrder: 2,
    },
  ],
  liveShow: [
    {
      id: 'live-show-01',
      src: videoPath('live-show/Live-show.mp4'),
      title: 'Live Show Choreography',
      description: 'Live show choreography performance.',
      thumbnail: imageAssetManifest.videoThumbnails.liveShow,
      thumbnailAlt: 'Frame from a live show choreography performance',
      displayOrder: 3,
    },
  ],
  personalClass: [
    {
      id: 'personal-class-01',
      src: videoPath('personal-class/personal-class-h264.mp4'),
      title: 'Personal Dance Class',
      description: 'Personal dance class choreography session.',
      thumbnail: imageAssetManifest.videoThumbnails.personalClass,
      thumbnailAlt: 'Frame from a personal dance class session',
      displayOrder: 4,
    },
  ],
  movieMusic: [
    {
      id: 'movie-music-01',
      src: videoPath('movie-choreography/album-movie-choreography-h264.mp4'),
      title: 'Movie/Music Choreography',
      description: 'Movie song and music album choreography performance.',
      thumbnail: imageAssetManifest.videoThumbnails.movieMusic,
      thumbnailAlt: 'Frame from a movie and music choreography video',
      displayOrder: 5,
    },
  ],
  zumba: [
    {
      id: 'zumba-01',
      src: videoPath('zumba/Zumba.mp4'),
      title: 'Zumba',
      description: 'Zumba dance-fitness session.',
      thumbnail: imageAssetManifest.videoThumbnails.zumba,
      thumbnailAlt: 'Frame from a Zumba dance-fitness session',
      displayOrder: 6,
    },
  ],
  reviews: [
    {
      id: 'review-01',
      src: videoPath('reviews/review-01.mp4'),
      title: 'Client Review 01',
      description: 'Client review video.',
      thumbnail: imageAssetManifest.videoThumbnails.reviews.first,
      thumbnailAlt: 'Frame from client review video 01',
      displayOrder: 1,
    },
    {
      id: 'review-02',
      src: videoPath('reviews/review-02.mp4'),
      title: 'Client Review 02',
      description: 'Client review video.',
      thumbnail: imageAssetManifest.videoThumbnails.reviews.second,
      thumbnailAlt: 'Frame from client review video 02',
      displayOrder: 2,
    },
  ],
}
