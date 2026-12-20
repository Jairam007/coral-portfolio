import { photo } from './photo'


export const images = {
  hero: photo("interior-a", 2200),
  studio: photo("interior-b"),
  portrait: photo("portrait", 900),
  materials: photo("interior-d"),
  feature: photo("interior-c", 2200),
  before: photo("interior-c"),
  after: photo("interior-a"),
  social: [
    photo("interior-b", 700),
    photo("interior-c", 700),
    photo("interior-a", 700),
    photo("interior-d", 700),
  ],
};
