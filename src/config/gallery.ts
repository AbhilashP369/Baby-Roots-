export const GALLERY_CATEGORIES = [
  'Trip',
  'Activity',
  'Programs',
  'Classroom',
] as const;

export const GALLERY_BRANCHES = ['Talap', 'Onden Paramp'] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
export type GalleryBranch = (typeof GALLERY_BRANCHES)[number];

export interface GalleryItem {
  id: string;
  src: string;
  thumb: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  branch: GalleryBranch;
  objectPosClass?: string;
}

/**
 * Set to false to hide the Gallery section and remove "Gallery" from navigation.
 */
export const showGallery = true;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '01',
    src: '/gallery/trip-outing.jpg',
    thumb: '/gallery/trip-outing-thumb.jpg',
    alt: 'Children and teachers smiling together during a weekly outing by the waterfront at Baby Roots',
    caption: 'Weekly outing with teachers and friends',
    category: 'Trip',
    branch: 'Talap',
    objectPosClass: 'object-center',
  },
  {
    id: '02',
    src: '/gallery/activity-seesaw.webp',
    thumb: '/gallery/activity-seesaw.webp',
    alt: 'Children enjoying the outdoor seesaw and slide under green trees at Baby Roots',
    caption: 'Outdoor play on the seesaw and slide',
    category: 'Activity',
    branch: 'Talap',
    objectPosClass: 'object-center',
  },
  {
    id: '03',
    src: '/gallery/activity-outdoor.webp',
    thumb: '/gallery/activity-outdoor.webp',
    alt: 'Children smiling together on green turf during outdoor activity time at Baby Roots',
    caption: 'Outdoor activities and fresh air together',
    category: 'Activity',
    branch: 'Onden Paramp',
    objectPosClass: 'object-[center_78%]',
  },
  {
    id: '04',
    src: '/gallery/program-newyear.webp',
    thumb: '/gallery/program-newyear.webp',
    alt: 'Children holding pink balloons during a cheerful New Year celebration at Baby Roots',
    caption: 'New Year celebration at Baby Roots',
    category: 'Programs',
    branch: 'Talap',
    objectPosClass: 'object-center',
  },
  {
    id: '05',
    src: '/gallery/program-traditional.webp',
    thumb: '/gallery/program-traditional.webp',
    alt: 'Children dressed in traditional Kerala attire celebrating together at Baby Roots',
    caption: 'Traditional celebration day together',
    category: 'Programs',
    branch: 'Onden Paramp',
    objectPosClass: 'object-center',
  },
  {
    id: '06',
    src: '/gallery/classroom-shapes.jpg',
    thumb: '/gallery/classroom-shapes-thumb.jpg',
    alt: 'Children learning shapes together around a green table inside a Baby Roots classroom',
    caption: 'Learning shapes together in the classroom',
    category: 'Classroom',
    branch: 'Talap',
    objectPosClass: 'object-[center_65%]',
  },
];
