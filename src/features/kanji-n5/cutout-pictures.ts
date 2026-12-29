/**
 * The pictures shown without a background, by unit: PNG files, as only PNG keeps the transparency.
 * Every other picture of a unit fills its frame and is a JPEG file. Portraits are all PNG.
 */
export const CUTOUT_PICTURES: Record<string, string[]> = {
  'unit-1': ['sun', 'moon', 'fire', 'water', 'tree', 'gold', 'soil'],
  'unit-6': [
    'expensive',
    'cheap',
    'big',
    'small',
    'shirt-blue',
    'shirt-white',
    'shirt-red',
    'shirt-black',
    'boxes-big',
    'boxes-small'
  ],
  'unit-7': ['table', 'father', 'mother', 'child', 'meat', 'fish', 'drinks'],
  'unit-8': ['dog-between', 'dog-right', 'dog-in', 'dog-behind', 'dog-left', 'dog-front'],
  'unit-13': ['many', 'few', 'long', 'short', 'heavy', 'light', 'good', 'bad'],
  'unit-19': [
    'father',
    'mother',
    'older-brother',
    'older-sister',
    'me',
    'younger-brother',
    'younger-sister'
  ],
  'unit-41': ['book', 'postcard', 'gloves', 'socks'],
  'unit-42': ['newspaper'],
  'unit-44': ['books', 'ropes', 'faces']
};
