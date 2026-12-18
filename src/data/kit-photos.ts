// Real phone photos of our own basic kits (water, first aid, flashlight, radio).
// Leave empty until real photos exist: the KitPhotos block renders nothing while this list is empty.
// To add: put files in public/images/kit/ (webp, ~1200 px wide) and list them here, e.g.
// { src: '/images/kit/water-jugs-closet.webp', alt: 'Two 7-gallon water jugs stored in a hall closet', caption: 'Our 14-day water: two 7-gal jugs', width: 1200, height: 900 },
export interface KitPhoto { src: string; alt: string; caption?: string; width: number; height: number }
export const KIT_PHOTOS: KitPhoto[] = [];
