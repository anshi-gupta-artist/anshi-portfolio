const imagePath = (path, extension = 'jpg') => `/images/${path}.${extension}`

export const imageAssetManifest = {
  hero: {
    desktop: imagePath('hero/hero-main-desktop'),
    mobile: null,
  },
  about: imagePath('about/about-portrait'),
  wedding: {
    first: imagePath('wedding/Wedding-choreograpgy-1', 'jpeg'),
    second: imagePath('wedding/Wedding-choreograpgy-2', 'jpeg'),
    third: imagePath('wedding/Wedding-choreograpgy-3', 'jpeg'),
  },
  danceStyles: {
    bollywood: imagePath('dance-styles/bollywood', 'jpeg'),
    western: imagePath('dance-styles/western', 'jpeg'),
    semiClassical: imagePath('dance-styles/sami-classical', 'jpeg'),
    hipHop: imagePath('dance-styles/hiphop', 'jpeg'),
    waacking: imagePath('dance-styles/wracking', 'jpeg'),
  },
  gallery: {
    collegeEvent: imagePath('college-events/college-event', 'jpeg'),
    schoolStagePerformance: imagePath('services/service-school-group-rehearsal'),
    celebrities: [
      imagePath('celebrities/celebrity1', 'jpeg'),
      imagePath('celebrities/celebrity2', 'jpeg'),
      imagePath('celebrities/celebrity3', 'jpeg'),
      imagePath('celebrities/celebrity4', 'jpeg'),
      imagePath('celebrities/celebrity5', 'jpeg'),
      imagePath('celebrities/celebrity6', 'jpeg'),
    ],
  },
  videoThumbnails: {
    school: imagePath('video-thumbnails/school-01'),
    bollywood: imagePath('video-thumbnails/bollywood-dance-choreography'),
    liveShow: imagePath('video-thumbnails/live-show'),
    personalClass: imagePath('video-thumbnails/personal-class'),
    movieMusic: imagePath('video-thumbnails/movie-music'),
    zumba: imagePath('video-thumbnails/zumba'),
    reviews: {
      first: imagePath('video-thumbnails/review-01'),
      second: imagePath('video-thumbnails/review-02'),
    },
  },
}
