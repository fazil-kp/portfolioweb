export const allPhotosModel = {
  iconAssets: [
    '/assets/icons/photo.png',
    '/assets/icons/linkedIn.png',
    '/assets/icons/dart.png',
    '/assets/icons/instagram.png',
  ],
  defaultImage: '/assets/icons/photo.png',
  carouselImages: {
    '/assets/icons/photo.png': [
      '/assets/images/fazilmain.jpeg',
      '/assets/images/fazil.jpg',
      '/assets/images/fazil3.jpg',
    ],
    '/assets/icons/linkedIn.png': [
      '/assets/images/linkedIn1.png',
      '/assets/images/linkedIn2.png',
      '/assets/images/linkedIn3.png',
      '/assets/images/linkedIn4.png',
      '/assets/images/linkedIn5.png',
    ],
    '/assets/icons/dart.png': [
      '/assets/images/linkedIn2.png',
      '/assets/images/linkedIn3.png',
      '/assets/images/linkedIn1.png',
      '/assets/images/linkedIn4.png',
      '/assets/images/linkedIn5.png',
    ],
    '/assets/icons/instagram.png': ['/assets/images/instagram1.jpg'],
  } as Record<string, string[]>,
};
