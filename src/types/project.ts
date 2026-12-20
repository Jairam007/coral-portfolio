

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  area: string;
  image: string;
  excerpt: string;
  status?: 'Concept';
  gallery?: { src: string; alt: string }[];
};

