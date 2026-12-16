export const ImageCacheService = {
  fdeIconUrl: 'https://img.icons8.com/fluency/96/rocket.png',
  flutterIconUrl: 'https://img.icons8.com/fluency/96/flutter.png',
  mernIconUrl: 'https://img.icons8.com/fluency/96/node-js.png',
  dotNetIconUrl: 'https://img.icons8.com/color/96/net-framework.png',

  criticalAssets: [
    '/assets/experience/vijayajalakam.png',
    '/assets/images/fazilmain.jpeg',
    '/assets/images/fazil.jpg',
    '/assets/images/address_map.png',
    '/assets/images/iphone_moc.png',
    '/assets/icons/photo.png',
    '/assets/icons/linkedIn.png',
    '/assets/icons/dart.png',
    '/assets/icons/instagram.png',
    '/assets/icons/whatsApp.png',
    '/assets/icons/gitHub.png',
    '/assets/icons/flutter.png',
    '/assets/icons/wazbulk.png',
    '/assets/icons/medizintek.png',
    '/assets/icons/shazvajewels.png',
    '/assets/experience/screl.png',
    '/assets/experience/futura.png',
    '/assets/experience/connect.png',
    '/assets/experience/tinkerHub.png',
  ],

  criticalNetworkAssets: [
    'https://img.icons8.com/fluency/96/rocket.png',
    'https://img.icons8.com/fluency/96/flutter.png',
    'https://img.icons8.com/fluency/96/node-js.png',
    'https://img.icons8.com/color/96/net-framework.png',
  ],

  secondaryAssets: [
    '/assets/images/fazil3.jpg',
    '/assets/images/linkedIn1.png',
    '/assets/images/linkedIn2.png',
    '/assets/images/linkedIn3.png',
    '/assets/images/linkedIn4.png',
    '/assets/images/linkedIn5.png',
    '/assets/images/pub_smart_popup.jpg',
    '/assets/images/pub_free_scroll.jpg',
    '/assets/images/pub_atlas_picker.jpg',
    '/assets/images/pub_smart_accelerometer.jpg',
    '/assets/images/pub_clever_dropdown.jpg',
    '/assets/images/pub_smart_trio_card.jpg',
    '/assets/images/instagram1.jpg',
    '/assets/certificate/maitexa_flutter.jpg',
    '/assets/certificate/flutter.png',
    '/assets/certificate/python.png',
    '/assets/certificate/javascript.jpg',
    '/assets/testimony/arsha.jpg',
    '/assets/testimony/anas.jpg',
    '/assets/testimony/amal.jpg',
    '/assets/testimony/ajay.jpg',
    '/assets/testimony/rina.jpg',
    '/assets/testimony/sanoop.jpg',
  ],
};

const preloadedUrls = new Set<string>();

export function preloadImage(src: string): Promise<void> {
  if (preloadedUrls.has(src)) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      preloadedUrls.add(src);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function preloadBatch(urls: string[]): Promise<void[]> {
  return Promise.all(urls.map(preloadImage));
}
