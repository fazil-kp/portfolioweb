export interface PubPackageItem {
  name: string;
  version: string;
  shortSubtitle: string;
  description: string;
  likes: number;
  pubPoints: number;
  downloads: number;
  platforms: string[];
  stack: string[];
  url: string;
  showcaseImage: string;
  accent: string;
}

export const pubPackagesData: PubPackageItem[] = [
  {
    name: 'smart_popup',
    version: '3.0.4',
    shortSubtitle: 'Versatile Alert Dialogs',
    description:
      'A versatile Flutter alert dialog with lotties, images, animations, countdown timer, Loading and open duration state for buttons etc.',
    likes: 37,
    pubPoints: 140,
    downloads: 219,
    platforms: ['Android', 'iOS', 'Linux', 'macOS', 'Web', 'Windows'],
    stack: ['v3.0.4', '6 Platforms'],
    url: 'https://pub.dev/packages/smart_popup',
    showcaseImage: '/assets/images/pub_smart_popup.jpg',
    accent: '#0284C7',
  },
  {
    name: 'free_scroll',
    version: '2.0.5',
    shortSubtitle: '4D Scrolling & Zooming',
    description:
      'A unique Flutter package that enables 4-dimensional scrolling and zooming of widgets within a constrained area, with no similar package available in the Flutter ecosystem.',
    likes: 26,
    pubPoints: 150,
    downloads: 145,
    platforms: ['Android', 'iOS', 'Linux', 'macOS', 'Web', 'Windows'],
    stack: ['v2.0.5', '4D Canvas'],
    url: 'https://pub.dev/packages/free_scroll',
    showcaseImage: '/assets/images/pub_free_scroll.jpg',
    accent: '#059669',
  },
  {
    name: 'atlas_picker',
    version: '1.0.4',
    shortSubtitle: 'Country & State Pickers',
    description:
      'A Flutter package for easy selection of countries and states with customizable pickers.',
    likes: 5,
    pubPoints: 120,
    downloads: 84,
    platforms: ['Android', 'iOS', 'Linux', 'macOS', 'Web', 'Windows'],
    stack: ['v1.0.4', '6 Platforms'],
    url: 'https://pub.dev/packages/atlas_picker',
    showcaseImage: '/assets/images/pub_atlas_picker.jpg',
    accent: '#D97706',
  },
  {
    name: 'smart_accelerometer',
    version: '1.0.6',
    shortSubtitle: 'Motion Sensor Plugin',
    description:
      'A Flutter plugin to retrieve Accelerometer sensor data.',
    likes: 1,
    pubPoints: 150,
    downloads: 84,
    platforms: ['Android', 'iOS'],
    stack: ['v1.0.6', 'Sensors'],
    url: 'https://pub.dev/packages/smart_accelerometer',
    showcaseImage: '/assets/images/pub_smart_accelerometer.jpg',
    accent: '#DB2777',
  },
  {
    name: 'clever_dropdown',
    version: '1.0.1',
    shortSubtitle: 'Search & Multi Dropdown',
    description:
      'A customizable Flutter dropdown widget with search, single & multi selection, and add-new-item support.',
    likes: 1,
    pubPoints: 150,
    downloads: 65,
    platforms: ['Android', 'iOS', 'Linux', 'macOS', 'Web', 'Windows'],
    stack: ['v1.0.1', 'Multi-Select'],
    url: 'https://pub.dev/packages/clever_dropdown',
    showcaseImage: '/assets/images/pub_clever_dropdown.jpg',
    accent: '#0891B2',
  },
  {
    name: 'smart_trio_card',
    version: '1.0.1',
    shortSubtitle: 'Trio Card Carousel',
    description:
      'A customizable trio card carousel widget for Flutter with smooth animations, looping transitions, and interactive front card switching.',
    likes: 0,
    pubPoints: 140,
    downloads: 32,
    platforms: ['Android', 'iOS', 'Linux', 'macOS', 'Web', 'Windows'],
    stack: ['v1.0.1', 'Carousel UI'],
    url: 'https://pub.dev/packages/smart_trio_card',
    showcaseImage: '/assets/images/pub_smart_trio_card.jpg',
    accent: '#7C3AED',
  },
];
