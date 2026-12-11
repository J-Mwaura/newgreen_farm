export interface Produce {
  id: string;
  name: string;
  category: string;
  description: string;
  location: string;
  image: string | null;
  imageAlt: string;
  features: string[];
  interactiveModel: boolean;
}

export const produce: Produce[] = [
  {
    id: 'red-bulb-onion',

    name: 'Red Bulb Onions',

    category: 'Our Featured Crop',

    description:
      'Our red bulb onions are cultivated in Elementaita, ' +
      'Nakuru County, Kenya. From seed propagation and ' +
      'nursery management to field cultivation, harvesting ' +
      'and post-harvest curing, we care for our produce ' +
      'throughout its growing journey. After harvesting, ' +
      'our onions are placed on racks for curing and ' +
      'preparation for the market.',

    location: 'Elementaita, Nakuru, Kenya',

    image: '/images/red-bulb-onions.webp',

    imageAlt:
      'Recently harvested red bulb onions on curing racks at Newgreen Farm',

    features: [
      'Locally grown red bulb onions',
      'Careful crop management',
      'Post-harvest curing on racks',
      'Preparation for the market'
    ],

    interactiveModel: true
  }
];